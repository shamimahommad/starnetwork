import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import FAQ from "@/models/FAQ";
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
    const faq = await FAQ.findByIdAndUpdate(params.id, body, {
      new: true,
      runValidators: true,
    });

    if (!faq) {
      return NextResponse.json({ error: "FAQ not found" }, { status: 404 });
    }

    return NextResponse.json(faq);
  } catch (error: any) {
    console.error("Error updating FAQ:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update FAQ" },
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
    const faq = await FAQ.findByIdAndDelete(params.id);

    if (!faq) {
      return NextResponse.json({ error: "FAQ not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting FAQ:", error);
    return NextResponse.json(
      { error: "Failed to delete FAQ" },
      { status: 500 }
    );
  }
}

