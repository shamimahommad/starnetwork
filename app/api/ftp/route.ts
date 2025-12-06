import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import FTP from "@/models/FTP";
import { checkAdminAuth } from "@/lib/auth-simple";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const ftps = await FTP.find({ active: true }).sort({ order: 1, name: 1 });
    return NextResponse.json(ftps);
  } catch (error) {
    console.error("Error fetching FTPs:", error);
    return NextResponse.json(
      { error: "Failed to fetch FTPs" },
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
    const ftp = new FTP(body);
    await ftp.save();

    return NextResponse.json(ftp, { status: 201 });
  } catch (error: any) {
    console.error("Error creating FTP:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create FTP" },
      { status: 500 }
    );
  }
}

