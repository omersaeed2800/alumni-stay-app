import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { db } from "@/lib/db";
import { validateUniversityEmail } from "@/lib/verification";
import { signUpSchema } from "@/lib/validation";
import bcrypt from "bcryptjs";
import crypto from "crypto";

// GET current user
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await db.user.findUnique({
      where: { id: session.user.id },
      include: {
        university: true,
        profile: true,
        idVerification: true,
      },
      select: {
        id: true,
        email: true,
        name: true,
        gender: true,
        role: true,
        emailVerified: true,
        idVerified: true,
        university: true,
        profile: true,
        idVerification: {
          select: {
            status: true,
            rejectionReason: true,
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST signup
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validated = signUpSchema.parse(body);

    // Validate university email
    const emailValidation = await validateUniversityEmail(validated.email);
    if (!emailValidation.valid) {
      return NextResponse.json(
        { error: "Email must be from a registered university domain" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email: validated.email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 400 }
      );
    }

    // Hash password
    const passwordHash = await bcrypt.hash(validated.password, 10);

    // Generate email verification token
    const emailVerificationToken = crypto.randomBytes(32).toString("hex");

    // Create user
    const user = await db.user.create({
      data: {
        email: validated.email,
        name: validated.name,
        passwordHash,
        universityId: emailValidation.universityId,
        emailVerificationToken,
        emailVerified: false,
        idVerified: false,
      },
      include: {
        university: true,
      },
    });

    // TODO: Send verification email
    // await sendVerificationEmail(user.email, emailVerificationToken);

    return NextResponse.json(
      {
        message: "User created successfully. Please verify your email.",
        user: {
          id: user.id,
          email: user.email,
          emailVerified: user.emailVerified,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error creating user:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// PUT update user
export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { name, gender, role } = body;

    const user = await db.user.update({
      where: { id: session.user.id },
      data: {
        ...(name && { name }),
        ...(gender && { gender }),
        ...(role && { role }),
      },
    });

    return NextResponse.json(user);
  } catch (error) {
    console.error("Error updating user:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

