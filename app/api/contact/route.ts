import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import ContactInfo from "@/models/ContactInfo";
import { checkAdminAuth } from "@/lib/auth-simple";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const contact = await ContactInfo.findOne().sort({ createdAt: -1 });
    return NextResponse.json(contact || {});
  } catch (error) {
    console.error("Error fetching contact info:", error);
    return NextResponse.json(
      { error: "Failed to fetch contact info" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const authError = checkAdminAuth(request);
    if (authError) return authError;

    await connectDB();
    const body = await request.json();

    let contact = await ContactInfo.findOne().sort({ createdAt: -1 });

    if (contact) {
      Object.assign(contact, body);
      await contact.save();
    } else {
      contact = new ContactInfo(body);
      await contact.save();
    }

    return NextResponse.json(contact);
  } catch (error: any) {
    console.error("Error updating contact info:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update contact info" },
      { status: 500 }
    );
  }
}

