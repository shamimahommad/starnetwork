import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import CoverageArea from "@/models/CoverageArea";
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
    const area = await CoverageArea.findByIdAndUpdate(params.id, body, {
      new: true,
      runValidators: true,
    });

    if (!area) {
      return NextResponse.json(
        { error: "Coverage area not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(area);
  } catch (error: any) {
    console.error("Error updating coverage area:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update coverage area" },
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
    const area = await CoverageArea.findByIdAndDelete(params.id);

    if (!area) {
      return NextResponse.json(
        { error: "Coverage area not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting coverage area:", error);
    return NextResponse.json(
      { error: "Failed to delete coverage area" },
      { status: 500 }
    );
  }
}

