import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import FTP from "@/models/FTP";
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
    const ftp = await FTP.findByIdAndUpdate(params.id, body, {
      new: true,
      runValidators: true,
    });

    if (!ftp) {
      return NextResponse.json({ error: "FTP not found" }, { status: 404 });
    }

    return NextResponse.json(ftp);
  } catch (error: any) {
    console.error("Error updating FTP:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update FTP" },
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
    const ftp = await FTP.findByIdAndDelete(params.id);

    if (!ftp) {
      return NextResponse.json({ error: "FTP not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting FTP:", error);
    return NextResponse.json(
      { error: "Failed to delete FTP" },
      { status: 500 }
    );
  }
}

