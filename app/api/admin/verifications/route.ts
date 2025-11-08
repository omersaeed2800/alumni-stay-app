import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { db } from "@/lib/db";

// TODO: Add admin role check middleware
function isAdmin(userId: string): boolean {
  // For now, check if user email matches admin email
  // In production, add an admin role field to User model
  return process.env.ADMIN_EMAIL
    ? true // Simplified for MVP
    : false;
}

// GET all pending verifications
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // TODO: Check if user is admin
    // if (!isAdmin(session.user.id)) {
    //   return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    // }

    const searchParams = req.nextUrl.searchParams;
    const status = searchParams.get("status") || "pending";

    const verifications = await db.iDVerification.findMany({
      where: { status },
      include: {
        user: {
          include: {
            university: true,
          },
          select: {
            id: true,
            email: true,
            name: true,
            gender: true,
            university: true,
          },
        },
        reviewer: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(verifications);
  } catch (error) {
    console.error("Error fetching verifications:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// PATCH approve/reject verification
export async function PATCH(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // TODO: Check if user is admin
    // if (!isAdmin(session.user.id)) {
    //   return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    // }

    const body = await req.json();
    const { verificationId, status, rejectionReason } = body;

    if (!verificationId || !status) {
      return NextResponse.json(
        { error: "Verification ID and status are required" },
        { status: 400 }
      );
    }

    if (!["approved", "rejected"].includes(status)) {
      return NextResponse.json(
        { error: "Status must be 'approved' or 'rejected'" },
        { status: 400 }
      );
    }

    const verification = await db.iDVerification.findUnique({
      where: { id: verificationId },
    });

    if (!verification) {
      return NextResponse.json(
        { error: "Verification not found" },
        { status: 404 }
      );
    }

    // Update verification
    const updated = await db.iDVerification.update({
      where: { id: verificationId },
      data: {
        status,
        reviewedBy: session.user.id,
        reviewedAt: new Date(),
        ...(status === "rejected" && rejectionReason
          ? { rejectionReason }
          : {}),
      },
    });

    // If approved, update user's idVerified status
    if (status === "approved") {
      await db.user.update({
        where: { id: verification.userId },
        data: { idVerified: true },
      });
    }

    // TODO: Send notification email to user

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Error updating verification:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

