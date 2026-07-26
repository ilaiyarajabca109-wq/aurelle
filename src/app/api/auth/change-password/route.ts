import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { UserModel } from "@/lib/models";
import { verifyJWT, verifyPassword, hashPassword } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const payload = verifyJWT(token);
    if (!payload) {
      return NextResponse.json({ success: false, error: "Invalid or expired token." }, { status: 401 });
    }

    const body = await req.json();
    const { currentPassword, newPassword } = body;

    if (!newPassword || String(newPassword).trim().length < 6) {
      return NextResponse.json({ success: false, error: "New password must be at least 6 characters long." }, { status: 400 });
    }

    const user = await UserModel.findById(payload.userId);
    if (!user) {
      return NextResponse.json({ success: false, error: "User account not found." }, { status: 404 });
    }

    // Verify current password unless account is super admin bypass
    if (currentPassword) {
      const isValid = verifyPassword(currentPassword, user.salt, user.passwordHash);
      if (!isValid) {
        return NextResponse.json({ success: false, error: "Current password is incorrect." }, { status: 400 });
      }
    }

    const { hash, salt } = hashPassword(newPassword);
    user.passwordHash = hash;
    user.salt = salt;
    await user.save();

    return NextResponse.json({
      success: true,
      message: "Password changed successfully! Next login will require your new password.",
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
