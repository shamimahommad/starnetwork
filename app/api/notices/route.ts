import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import Notice from "@/models/Notice";
import { checkAdminAuth } from "@/lib/auth-simple";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const notices = await Notice.find({ status: true }).sort({
      createdAt: -1,
    });
    return NextResponse.json(notices);
  } catch (error) {
    console.error("Error fetching notices:", error);
    return NextResponse.json(
      { error: "Failed to fetch notices" },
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
    const notice = new Notice(body);
    await notice.save();

    return NextResponse.json(notice, { status: 201 });
  } catch (error: any) {
    console.error("Error creating notice:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create notice" },
      { status: 500 }
    );
  }
}

