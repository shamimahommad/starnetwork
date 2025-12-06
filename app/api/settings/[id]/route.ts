import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import Settings from "@/models/Settings";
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
    const key = decodeURIComponent(params.id);
    const setting = await Settings.findOneAndUpdate(
      { key },
      body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!setting) {
      return NextResponse.json({ error: "Setting not found" }, { status: 404 });
    }

    return NextResponse.json(setting);
  } catch (error: any) {
    console.error("Error updating setting:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update setting" },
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
    const key = decodeURIComponent(params.id);
    const setting = await Settings.findOneAndDelete({ key });

    if (!setting) {
      return NextResponse.json({ error: "Setting not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting setting:", error);
    return NextResponse.json(
      { error: "Failed to delete setting" },
      { status: 500 }
    );
  }
}

