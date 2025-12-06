import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import Settings from "@/models/Settings";
import { checkAdminAuth } from "@/lib/auth-simple";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const settings = await Settings.find();
    const settingsObj: Record<string, any> = {};
    settings.forEach((s) => {
      settingsObj[s.key] = {
        value: s.value,
        type: s.type,
      };
    });
    return NextResponse.json(settingsObj);
  } catch (error) {
    console.error("Error fetching settings:", error);
    return NextResponse.json(
      { error: "Failed to fetch settings" },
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
    const { key, value, type = "text" } = body;

    if (!key || value === undefined) {
      return NextResponse.json(
        { error: "Key and value are required" },
        { status: 400 }
      );
    }

    const setting = await Settings.findOneAndUpdate(
      { key },
      { key, value, type },
      { upsert: true, new: true }
    );

    return NextResponse.json(setting, { status: 201 });
  } catch (error: any) {
    console.error("Error creating/updating setting:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create/update setting" },
      { status: 500 }
    );
  }
}

