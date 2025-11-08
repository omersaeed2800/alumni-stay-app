import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { db } from "@/lib/db";
import { profileSchema } from "@/lib/validation";
import { isUserVerified } from "@/lib/verification";

// GET profile
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const profile = await db.profile.findUnique({
      where: { userId: session.user.id },
      include: {
        user: {
          include: {
            university: true,
          },
        },
      },
    });

    if (!profile) {
      return NextResponse.json({ error: "Profile not found" }, { status: 404 });
    }

    return NextResponse.json(profile);
  } catch (error) {
    console.error("Error fetching profile:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST create profile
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
    const validated = profileSchema.parse(body);

    // Get user to check gender matches
    const user = await db.user.findUnique({
      where: { id: session.user.id },
      select: { gender: true },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Ensure gender matches
    if (user.gender !== validated.gender) {
      return NextResponse.json(
        { error: "Gender must match your account gender" },
        { status: 400 }
      );
    }

    // Update user role if provided
    if (validated.role) {
      await db.user.update({
        where: { id: session.user.id },
        data: { role: validated.role },
      });
    }

    // Create or update profile
    const profile = await db.profile.upsert({
      where: { userId: session.user.id },
      update: {
        bio: validated.bio,
        city: validated.city,
        state: validated.state,
        maxGuests: validated.maxGuests,
        isAvailable: validated.isAvailable,
      },
      create: {
        userId: session.user.id,
        bio: validated.bio,
        city: validated.city,
        state: validated.state,
        maxGuests: validated.maxGuests,
        isAvailable: validated.isAvailable,
      },
    });

    return NextResponse.json(profile, { status: 201 });
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error creating profile:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// PUT update profile
export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validated = profileSchema.partial().parse(body);

    const profile = await db.profile.update({
      where: { userId: session.user.id },
      data: validated,
    });

    return NextResponse.json(profile);
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error updating profile:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

