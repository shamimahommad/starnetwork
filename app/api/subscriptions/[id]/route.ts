import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import SubscriptionRequest from "@/models/SubscriptionRequest";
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
    const subscription = await SubscriptionRequest.findByIdAndUpdate(
      params.id,
      body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!subscription) {
      return NextResponse.json(
        { error: "Subscription request not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(subscription);
  } catch (error: any) {
    console.error("Error updating subscription request:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update subscription request" },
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
    const subscription = await SubscriptionRequest.findByIdAndDelete(params.id);

    if (!subscription) {
      return NextResponse.json(
        { error: "Subscription request not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting subscription request:", error);
    return NextResponse.json(
      { error: "Failed to delete subscription request" },
      { status: 500 }
    );
  }
}
