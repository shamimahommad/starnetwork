import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import OfferBanner from "@/models/OfferBanner";
import { checkAdminAuth } from "@/lib/auth-simple";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const banners = await OfferBanner.find({ active: true })
      .sort({ order: 1, createdAt: -1 });
    return NextResponse.json(banners);
  } catch (error) {
    console.error("Error fetching offer banners:", error);
    return NextResponse.json(
      { error: "Failed to fetch offer banners" },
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
    const banner = new OfferBanner(body);
    await banner.save();

    return NextResponse.json(banner, { status: 201 });
  } catch (error: any) {
    console.error("Error creating offer banner:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create offer banner" },
      { status: 500 }
    );
  }
}

