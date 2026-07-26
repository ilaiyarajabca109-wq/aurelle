import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { UserModel } from "@/lib/models";
import { verifyPassword, signJWT } from "@/lib/auth";
import { memoryStore } from "@/lib/memoryStore";

export async function POST(req: Request) {
  try {
    const db = await connectToDatabase();
    const body = await req.json();
    const { identifier, password } = body;

    if (!identifier || !password) {
      return NextResponse.json(
        { success: false, error: "Email/Phone and Password are required." },
        { status: 400 }
      );
    }

    const cleanIdentifier = String(identifier).trim().toLowerCase();
    let userObj: any = null;

    if (db) {
      const user = await UserModel.findOne({
        $or: [
          { email: cleanIdentifier },
          { phone: cleanIdentifier },
          { phone: identifier }
        ],
      });

      if (!user) {
        return NextResponse.json(
          { success: false, error: "Invalid Email/Phone or password." },
          { status: 401 }
        );
      }

      if (!user.isActive) {
        return NextResponse.json(
          { success: false, error: "Account disabled. Please contact support desk." },
          { status: 403 }
        );
      }

      const isValid = verifyPassword(password, user.salt, user.passwordHash);
      if (!isValid) {
        return NextResponse.json(
          { success: false, error: "Invalid Email/Phone or password." },
          { status: 401 }
        );
      }

      user.lastLogin = new Date();
      await user.save();

      userObj = {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        address: user.address || "",
        profilePic: user.profilePic || user.profilePhoto || "",
        role: user.role || "customer",
      };
    } else {
      // Memory Store Fallback
      const user = memoryStore.findUserByEmailOrPhone(cleanIdentifier, cleanIdentifier);
      if (!user) {
        return NextResponse.json(
          { success: false, error: "Invalid Email/Phone or password." },
          { status: 401 }
        );
      }

      const isValid = verifyPassword(password, user.salt, user.passwordHash);
      if (!isValid) {
        return NextResponse.json(
          { success: false, error: "Invalid Email/Phone or password." },
          { status: 401 }
        );
      }

      userObj = {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        address: user.address || "",
        profilePic: user.profilePic || user.profilePhoto || "",
        role: user.role || "customer",
      };
    }

    const tokenPayload = {
      userId: userObj.id,
      email: userObj.email,
      name: userObj.name,
      role: userObj.role || "customer",
    };

    const token = signJWT(tokenPayload, 86400 * 30);

    return NextResponse.json({
      success: true,
      message: "Logged in successfully!",
      token,
      user: userObj,
    });
  } catch (err: any) {
    console.error("Customer Login Error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Login failed." },
      { status: 500 }
    );
  }
}
