import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { db } from "@/lib/db";
import { isUserVerified } from "@/lib/verification";

// GET verification status
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await db.user.findUnique({
      where: { id: session.user.id },
      include: {
        idVerification: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
      emailVerified: user.emailVerified,
      idVerified: user.idVerified,
      idVerification: user.idVerification,
    });
  } catch (error) {
    console.error("Error fetching verification status:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST upload ID
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check if email is verified first
    const user = await db.user.findUnique({
      where: { id: session.user.id },
      select: { emailVerified: true, idVerification: true },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (!user.emailVerified) {
      return NextResponse.json(
        { error: "Please verify your email first" },
        { status: 400 }
      );
    }

    // Check if ID already uploaded
    if (user.idVerification) {
      return NextResponse.json(
        { error: "ID already uploaded. Please wait for review." },
        { status: 400 }
      );
    }

    const body = await req.json();
    const { idImageUrl } = body;

    if (!idImageUrl) {
      return NextResponse.json(
        { error: "ID image URL is required" },
        { status: 400 }
      );
    }

    // Create ID verification record
    const idVerification = await db.iDVerification.create({
      data: {
        userId: session.user.id,
        idImageUrl,
        status: "pending",
      },
    });

    return NextResponse.json({
      message: "ID uploaded successfully. Please wait for admin review.",
      idVerification,
    });
  } catch (error) {
    console.error("Error uploading ID:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

