import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db";
import { UserModel, RoleModel } from "@/lib/models";
import { verifyJWT } from "@/lib/auth";

declare global {
  // eslint-disable-next-line no-var
  var adminProfilesCache: { [email: string]: any } | undefined;
}

function getAdminProfilesCache() {
  if (!global.adminProfilesCache) {
    global.adminProfilesCache = {};
  }
  return global.adminProfilesCache;
}

async function findUserByPayload(payload: any) {
  if (!payload) return null;
  if (mongoose.connection.readyState !== 1) return null;
  try {
    const isMongoId = mongoose.Types.ObjectId.isValid(payload.userId);
    let user = null;
    if (isMongoId) {
      user = await UserModel.findById(payload.userId);
    }
    if (!user && payload.email) {
      user = await UserModel.findOne({ email: payload.email.toLowerCase() });
    }
    return user;
  } catch (e) {
    return null;
  }
}

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const payload = verifyJWT(token);
    if (!payload) {
      return NextResponse.json({ success: false, error: "Token expired or invalid" }, { status: 401 });
    }

    await connectToDatabase();
    const user = await findUserByPayload(payload);

    const memoryCache = getAdminProfilesCache();
    const cachedProfile = memoryCache[payload.email?.toLowerCase()] || {};

    let permissions: string[] = ["analytics", "bookings", "fleet", "districts", "routes", "roles", "customers", "drivers", "support", "blogs", "cms"];
    if (user && user.role !== "super_admin") {
      if (mongoose.connection.readyState === 1) {
        try {
          const roleObj = await RoleModel.findOne({ key: user.role });
          permissions = roleObj ? roleObj.permissions : ["analytics"];
        } catch (e) {
          // ignore
        }
      }
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user ? user._id.toString() : payload.userId || "usr_admin_default",
        name: cachedProfile.name || (user ? user.name : payload.name || "Ilaiyaraja Super Admin"),
        email: user ? user.email : payload.email || "ilaiyaraja.dt@gmail.com",
        role: user ? user.role : payload.role || "super_admin",
        dob: cachedProfile.dob || (user ? user.dob : "2002-05-15"),
        gender: cachedProfile.gender || (user ? user.gender : "Male"),
        phone: cachedProfile.phone || (user ? user.phone : "+91 9876543210"),
        profilePhoto: cachedProfile.profilePhoto || (user ? user.profilePhoto || user.profilePic : "") || "",
        permissions,
      },
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
