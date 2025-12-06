import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import PaymentMethod from "@/models/PaymentMethod";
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
    const method = await PaymentMethod.findByIdAndUpdate(params.id, body, {
      new: true,
      runValidators: true,
    });

    if (!method) {
      return NextResponse.json(
        { error: "Payment method not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(method);
  } catch (error: any) {
    console.error("Error updating payment method:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update payment method" },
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
    const method = await PaymentMethod.findByIdAndDelete(params.id);

    if (!method) {
      return NextResponse.json(
        { error: "Payment method not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting payment method:", error);
    return NextResponse.json(
      { error: "Failed to delete payment method" },
      { status: 500 }
    );
  }
}

