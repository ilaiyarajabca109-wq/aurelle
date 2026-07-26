import { NextResponse } from "next/server";
import { renewSession } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ success: false, error: "Missing authorization token" }, { status: 401 });
    }

    const oldToken = authHeader.split(" ")[1];
    const newToken = renewSession(oldToken, 86400);

    if (!newToken) {
      return NextResponse.json({ success: false, error: "Invalid or expired session token" }, { status: 401 });
    }

    return NextResponse.json({
      success: true,
      token: newToken,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
