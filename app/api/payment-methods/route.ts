import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import PaymentMethod from "@/models/PaymentMethod";
import { checkAdminAuth } from "@/lib/auth-simple";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const methods = await PaymentMethod.find().sort({ name: 1 });
    return NextResponse.json(methods);
  } catch (error) {
    console.error("Error fetching payment methods:", error);
    return NextResponse.json(
      { error: "Failed to fetch payment methods" },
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
    const method = new PaymentMethod(body);
    await method.save();

    return NextResponse.json(method, { status: 201 });
  } catch (error: any) {
    console.error("Error creating payment method:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create payment method" },
      { status: 500 }
    );
  }
}

