import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import OfferBanner from "@/models/OfferBanner";
import { checkAdminAuth } from "@/lib/auth-simple";

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const authError = checkAdminAuth(request);
    if (authError) return authError;

    await connectDB();
    const body = await request.json();
    const banner = await OfferBanner.findByIdAndUpdate(params.id, body, {
      new: true,
      runValidators: true,
    });

    if (!banner) {
      return NextResponse.json(
        { error: "Offer banner not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(banner);
  } catch (error: any) {
    console.error("Error updating offer banner:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update offer banner" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const authError = checkAdminAuth(request);
    if (authError) return authError;

    await connectDB();
    const banner = await OfferBanner.findByIdAndDelete(params.id);

    if (!banner) {
      return NextResponse.json(
        { error: "Offer banner not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting offer banner:", error);
    return NextResponse.json(
      { error: "Failed to delete offer banner" },
      { status: 500 }
    );
  }
}

