import { NextRequest, NextResponse } from "next/server";

export function checkAdminAuth(request: NextRequest): NextResponse | null {
  const auth = request.cookies.get("admin-auth")?.value;
  if (auth !== "logged-in") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

