import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { db } from "@/lib/db";
import { stayRequestSchema } from "@/lib/validation";
import { isUserVerified, validateGenderMatch } from "@/lib/verification";

// GET stay requests (sent or received)
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const searchParams = req.nextUrl.searchParams;
    const type = searchParams.get("type") || "all"; // "sent", "received", "all"

    let requests;

    if (type === "sent") {
      requests = await db.stayRequest.findMany({
        where: { guestId: session.user.id },
        include: {
          host: {
            include: {
              profile: true,
              university: true,
            },
          },
          transaction: true,
        },
        orderBy: { createdAt: "desc" },
      });
    } else if (type === "received") {
      requests = await db.stayRequest.findMany({
        where: { hostId: session.user.id },
        include: {
          guest: {
            include: {
              profile: true,
              university: true,
            },
          },
          transaction: true,
        },
        orderBy: { createdAt: "desc" },
      });
    } else {
      // Get both
      const sent = await db.stayRequest.findMany({
        where: { guestId: session.user.id },
        include: {
          host: {
            include: {
              profile: true,
              university: true,
            },
          },
          transaction: true,
        },
      });

      const received = await db.stayRequest.findMany({
        where: { hostId: session.user.id },
        include: {
          guest: {
            include: {
              profile: true,
              university: true,
            },
          },
          transaction: true,
        },
      });

      requests = [...sent, ...received].sort(
        (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
      );
    }

    return NextResponse.json(requests);
  } catch (error) {
    console.error("Error fetching requests:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST create stay request
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check if user is verified
    const verified = await isUserVerified(session.user.id);
    if (!verified) {
      return NextResponse.json(
        { error: "Please verify your email and ID first" },
        { status: 400 }
      );
    }

    const body = await req.json();
    const validated = stayRequestSchema.parse(body);

    // Get guest and host
    const [guest, host] = await Promise.all([
      db.user.findUnique({
        where: { id: session.user.id },
        select: { gender: true, idVerified: true },
      }),
      db.user.findUnique({
        where: { id: validated.hostId },
        include: { profile: true },
        select: {
          id: true,
          gender: true,
          idVerified: true,
          emailVerified: true,
          profile: true,
        },
      }),
    ]);

    if (!guest || !host) {
      return NextResponse.json(
        { error: "Guest or host not found" },
        { status: 404 }
      );
    }

    // Verify host is verified
    if (!host.idVerified || !host.emailVerified) {
      return NextResponse.json(
        { error: "Host is not verified" },
        { status: 400 }
      );
    }

    // Verify host is available
    if (!host.profile?.isAvailable) {
      return NextResponse.json(
        { error: "Host is not available" },
        { status: 400 }
      );
    }

    // Enforce gender matching
    if (!validateGenderMatch(guest.gender || "", host.gender || "")) {
      return NextResponse.json(
        { error: "Gender mismatch" },
        { status: 400 }
      );
    }

    // Check if request already exists
    const existingRequest = await db.stayRequest.findFirst({
      where: {
        guestId: session.user.id,
        hostId: validated.hostId,
        status: { in: ["pending", "accepted"] },
      },
    });

    if (existingRequest) {
      return NextResponse.json(
        { error: "Request already exists" },
        { status: 400 }
      );
    }

    // Create stay request
    const stayRequest = await db.stayRequest.create({
      data: {
        guestId: session.user.id,
        hostId: validated.hostId,
        message: validated.message,
        numberOfGuests: validated.numberOfGuests,
        requestedDates: validated.requestedDates,
        status: "pending",
      },
      include: {
        host: {
          include: {
            profile: true,
            university: true,
          },
        },
      },
    });

    // TODO: Send notification email to host

    return NextResponse.json(stayRequest, { status: 201 });
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error creating request:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

