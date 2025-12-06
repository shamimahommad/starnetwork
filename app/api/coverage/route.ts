import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import CoverageArea from "@/models/CoverageArea";
import { checkAdminAuth } from "@/lib/auth-simple";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const areas = await CoverageArea.find().sort({ name: 1 });
    return NextResponse.json(areas);
  } catch (error) {
    console.error("Error fetching coverage areas:", error);
    return NextResponse.json(
      { error: "Failed to fetch coverage areas" },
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
    const area = new CoverageArea(body);
    await area.save();

    return NextResponse.json(area, { status: 201 });
  } catch (error: any) {
    console.error("Error creating coverage area:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create coverage area" },
      { status: 500 }
    );
  }
}

