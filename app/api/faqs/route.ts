import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import FAQ from "@/models/FAQ";
import { checkAdminAuth } from "@/lib/auth-simple";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const faqs = await FAQ.find({ active: true })
      .sort({ order: 1, createdAt: -1 });
    return NextResponse.json(faqs);
  } catch (error) {
    console.error("Error fetching FAQs:", error);
    return NextResponse.json(
      { error: "Failed to fetch FAQs" },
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
    const faq = new FAQ(body);
    await faq.save();

    return NextResponse.json(faq, { status: 201 });
  } catch (error: any) {
    console.error("Error creating FAQ:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create FAQ" },
      { status: 500 }
    );
  }
}
