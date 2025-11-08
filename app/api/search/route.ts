import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { db } from "@/lib/db";
import { isUserVerified } from "@/lib/verification";

// GET search hosts
export async function GET(req: NextRequest) {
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

    // Get current user's gender for matching
    const currentUser = await db.user.findUnique({
      where: { id: session.user.id },
      select: { gender: true },
    });

    if (!currentUser?.gender) {
      return NextResponse.json(
        { error: "Please complete your profile first" },
        { status: 400 }
      );
    }

    const searchParams = req.nextUrl.searchParams;
    const city = searchParams.get("city");
    const state = searchParams.get("state");
    const universityId = searchParams.get("universityId");
    const role = searchParams.get("role");
    const isAvailable = searchParams.get("isAvailable") !== "false";

    // Build where clause
    const where: any = {
      user: {
        idVerified: true,
        emailVerified: true,
        gender: currentUser.gender, // Enforce gender matching
        id: { not: session.user.id }, // Exclude current user
      },
      isAvailable: isAvailable,
    };

    if (city) {
      where.city = { contains: city, mode: "insensitive" };
    }

    if (state) {
      where.state = { contains: state, mode: "insensitive" };
    }

    if (universityId) {
      where.user.universityId = universityId;
    }

    if (role) {
      where.user.role = role;
    }

    const profiles = await db.profile.findMany({
      where,
      include: {
        user: {
          include: {
            university: true,
          },
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            university: true,
          },
        },
      },
      take: 50,
    });

    return NextResponse.json(profiles);
  } catch (error) {
    console.error("Error searching hosts:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

