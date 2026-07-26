import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { UserModel, RoleModel } from "@/lib/models";
import { verifyJWT } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    await connectToDatabase();
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const payload = verifyJWT(token);
    if (!payload) {
      return NextResponse.json({ success: false, error: "Token expired or invalid" }, { status: 401 });
    }

    const user = await UserModel.findById(payload.userId);
    if (!user || !user.isActive) {
      return NextResponse.json({ success: false, error: "User account inactive or not found" }, { status: 401 });
    }

    let permissions: string[] = [];
    if (user.role === "super_admin") {
      permissions = ["analytics", "bookings", "fleet", "districts", "routes", "roles"];
    } else if (Array.isArray(user.customPermissions) && user.customPermissions.length > 0) {
      permissions = user.customPermissions;
    } else {
      const roleObj = await RoleModel.findOne({ key: user.role });
      permissions = roleObj ? roleObj.permissions : ["analytics"];
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        dob: user.dob || "",
        phone: user.phone || "",
        profilePhoto: user.profilePhoto || "",
        permissions,
      },
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
