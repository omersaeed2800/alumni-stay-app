import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../auth/[...nextauth]/route";
import { db } from "@/lib/db";
import { createPaymentIntent, PLATFORM_FEE_AMOUNT } from "@/lib/stripe";

// POST accept stay request (triggers payment)
export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const requestId = params.id;

    // Get the stay request
    const stayRequest = await db.stayRequest.findUnique({
      where: { id: requestId },
      include: {
        guest: true,
        transaction: true,
      },
    });

    if (!stayRequest) {
      return NextResponse.json(
        { error: "Stay request not found" },
        { status: 404 }
      );
    }

    // Verify host owns this request
    if (stayRequest.hostId !== session.user.id) {
      return NextResponse.json(
        { error: "Unauthorized to accept this request" },
        { status: 403 }
      );
    }

    // Check if already accepted
    if (stayRequest.status === "accepted") {
      return NextResponse.json(
        { error: "Request already accepted" },
        { status: 400 }
      );
    }

    // Check if already has transaction
    if (stayRequest.transaction) {
      return NextResponse.json(
        { error: "Payment already initiated" },
        { status: 400 }
      );
    }

    // Update request status to accepted
    await db.stayRequest.update({
      where: { id: requestId },
      data: { status: "accepted" },
    });

    // Create payment intent
    const paymentIntent = await createPaymentIntent(
      PLATFORM_FEE_AMOUNT,
      stayRequest.guestId,
      requestId,
      {
        hostId: stayRequest.hostId,
        guestName: stayRequest.guest.name || "Guest",
      }
    );

    // Create transaction record
    const transaction = await db.transaction.create({
      data: {
        userId: stayRequest.guestId,
        stayRequestId: requestId,
        amount: PLATFORM_FEE_AMOUNT,
        stripePaymentId: paymentIntent.id,
        status: "pending",
      },
    });

    // TODO: Send notification email to guest with payment link

    // Store client secret in response (in production, you might want to store it in the database)
    return NextResponse.json({
      message: "Request accepted. Payment required.",
      paymentIntent: {
        clientSecret: paymentIntent.client_secret,
        id: paymentIntent.id,
      },
      transaction,
      redirectUrl: `/dashboard/payment?requestId=${requestId}&clientSecret=${paymentIntent.client_secret}&paymentIntentId=${paymentIntent.id}`,
    });
  } catch (error) {
    console.error("Error accepting request:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST decline stay request
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const requestId = params.id;

    const stayRequest = await db.stayRequest.findUnique({
      where: { id: requestId },
    });

    if (!stayRequest) {
      return NextResponse.json(
        { error: "Stay request not found" },
        { status: 404 }
      );
    }

    // Verify host owns this request
    if (stayRequest.hostId !== session.user.id) {
      return NextResponse.json(
        { error: "Unauthorized to decline this request" },
        { status: 403 }
      );
    }

    // Update request status
    await db.stayRequest.update({
      where: { id: requestId },
      data: { status: "declined" },
    });

    // TODO: Send notification email to guest

    return NextResponse.json({ message: "Request declined" });
  } catch (error) {
    console.error("Error declining request:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

