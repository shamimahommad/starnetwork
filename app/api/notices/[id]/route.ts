import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import Notice from "@/models/Notice";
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
    const notice = await Notice.findByIdAndUpdate(params.id, body, {
      new: true,
      runValidators: true,
    });

    if (!notice) {
      return NextResponse.json({ error: "Notice not found" }, { status: 404 });
    }

    return NextResponse.json(notice);
  } catch (error: any) {
    console.error("Error updating notice:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update notice" },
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
    const notice = await Notice.findByIdAndDelete(params.id);

    if (!notice) {
      return NextResponse.json({ error: "Notice not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting notice:", error);
    return NextResponse.json(
      { error: "Failed to delete notice" },
      { status: 500 }
    );
  }
}

