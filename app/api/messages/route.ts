import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { db } from "@/lib/db";
import { messageSchema } from "@/lib/validation";

// GET messages for a request
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const searchParams = req.nextUrl.searchParams;
    const requestId = searchParams.get("requestId");

    if (!requestId) {
      return NextResponse.json(
        { error: "Request ID is required" },
        { status: 400 }
      );
    }

    // Verify user is part of this request
    const stayRequest = await db.stayRequest.findUnique({
      where: { id: requestId },
      select: { guestId: true, hostId: true },
    });

    if (!stayRequest) {
      return NextResponse.json(
        { error: "Stay request not found" },
        { status: 404 }
      );
    }

    if (
      stayRequest.guestId !== session.user.id &&
      stayRequest.hostId !== session.user.id
    ) {
      return NextResponse.json(
        { error: "Unauthorized to view these messages" },
        { status: 403 }
      );
    }

    const messages = await db.message.findMany({
      where: { requestId },
      include: {
        sender: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST create message
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validated = messageSchema.parse(body);

    // Verify user is part of this request
    const stayRequest = await db.stayRequest.findUnique({
      where: { id: validated.requestId },
      select: { guestId: true, hostId: true, status: true },
    });

    if (!stayRequest) {
      return NextResponse.json(
        { error: "Stay request not found" },
        { status: 404 }
      );
    }

    if (
      stayRequest.guestId !== session.user.id &&
      stayRequest.hostId !== session.user.id
    ) {
      return NextResponse.json(
        { error: "Unauthorized to send messages for this request" },
        { status: 403 }
      );
    }

    // Only allow messaging if request is accepted (payment completed)
    if (stayRequest.status !== "accepted") {
      return NextResponse.json(
        { error: "Request must be accepted before messaging" },
        { status: 400 }
      );
    }

    // Create message
    const message = await db.message.create({
      data: {
        requestId: validated.requestId,
        senderId: session.user.id,
        content: validated.content,
      },
      include: {
        sender: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    // TODO: Send notification email to other party

    return NextResponse.json(message, { status: 201 });
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error creating message:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

