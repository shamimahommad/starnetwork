import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import Package from "@/models/Package";
import { checkAdminAuth } from "@/lib/auth-simple";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const packages = await Package.find().sort({ sortOrder: 1, createdAt: -1 });
    return NextResponse.json(packages);
  } catch (error) {
    console.error("Error fetching packages:", error);
    return NextResponse.json(
      { error: "Failed to fetch packages" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const authError = checkAdminAuth(request);
    if (authError) return authError;

    await connectDB();
    const body = await request.json();
    const pkg = new Package(body);
    await pkg.save();

    return NextResponse.json(pkg, { status: 201 });
  } catch (error: any) {
    console.error("Error creating package:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create package" },
      { status: 500 }
    );
  }
}

