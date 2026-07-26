import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { UserModel, RoleModel } from "@/lib/models";
import { verifyJWT } from "@/lib/auth";

// GET user profile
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
      return NextResponse.json({ success: false, error: "Invalid token" }, { status: 401 });
    }

    const user = await UserModel.findById(payload.userId);
    if (!user) {
      return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
    }

    let permissions: string[] = [];
    if (user.role === "super_admin") {
      permissions = ["analytics", "bookings", "fleet", "districts", "routes", "roles"];
    } else {
      const roleObj = await RoleModel.findOne({ key: user.role });
      permissions = roleObj ? roleObj.permissions : ["analytics"];
    }

    return NextResponse.json({
      success: true,
      data: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        dob: user.dob || "",
        phone: user.phone || "",
        profilePhoto: user.profilePhoto || "",
        permissions,
        lastLogin: user.lastLogin,
      },
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// PUT update user profile (Name, Email, DOB, Phone, Profile Photo)
export async function PUT(req: Request) {
  try {
    await connectToDatabase();
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const payload = verifyJWT(token);
    if (!payload) {
      return NextResponse.json({ success: false, error: "Invalid token" }, { status: 401 });
    }

    const user = await UserModel.findById(payload.userId);
    if (!user) {
      return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
    }

    const body = await req.json();
    const { name, email, dob, phone, profilePhoto } = body;

    if (name) user.name = String(name).trim();
    if (email) user.email = String(email).trim().toLowerCase();
    if (typeof dob === "string") user.dob = dob.trim();
    if (typeof phone === "string") user.phone = phone.trim();
    if (typeof profilePhoto === "string") user.profilePhoto = profilePhoto;

    await user.save();

    let permissions: string[] = [];
    if (user.role === "super_admin") {
      permissions = ["analytics", "bookings", "fleet", "districts", "routes", "roles"];
    } else {
      const roleObj = await RoleModel.findOne({ key: user.role });
      permissions = roleObj ? roleObj.permissions : ["analytics"];
    }

    return NextResponse.json({
      success: true,
      message: "Profile details updated successfully!",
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
