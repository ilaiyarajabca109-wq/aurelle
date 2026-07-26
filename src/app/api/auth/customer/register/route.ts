import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { UserModel } from "@/lib/models";
import { hashPassword, signJWT } from "@/lib/auth";
import { memoryStore } from "@/lib/memoryStore";

export async function POST(req: Request) {
  try {
    const db = await connectToDatabase();
    const body = await req.json();
    const { name, email, phone, password, address, profilePic } = body;

    if (!name || !name.trim()) {
      return NextResponse.json({ success: false, error: "Full Name is required." }, { status: 400 });
    }
    if (!phone || !phone.trim()) {
      return NextResponse.json({ success: false, error: "Phone number is required." }, { status: 400 });
    }
    if (!email || !email.trim()) {
      return NextResponse.json({ success: false, error: "Email address is required." }, { status: 400 });
    }
    if (!password || String(password).trim().length < 4) {
      return NextResponse.json({ success: false, error: "Password must be at least 4 characters." }, { status: 400 });
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const cleanPhone = String(phone).trim();
    const { hash, salt } = hashPassword(password);

    let newUserObj: any = null;

    if (db) {
      const existingUser = await UserModel.findOne({
        $or: [{ email: cleanEmail }, { phone: cleanPhone }],
      });

      if (existingUser) {
        return NextResponse.json(
          { success: false, error: "An account with this email or phone number already exists." },
          { status: 400 }
        );
      }

      const created = await UserModel.create({
        name: name.trim(),
        email: cleanEmail,
        phone: cleanPhone,
        address: address ? address.trim() : "",
        profilePic: profilePic || "",
        profilePhoto: profilePic || "",
        passwordHash: hash,
        salt,
        role: "customer",
        isActive: true,
      });

      newUserObj = {
        id: created._id.toString(),
        name: created.name,
        email: created.email,
        phone: created.phone,
        address: created.address,
        profilePic: created.profilePic || created.profilePhoto || "",
        role: "customer",
      };
    } else {
      // Memory Store Fallback
      const existing = memoryStore.findUserByEmailOrPhone(cleanEmail, cleanPhone);
      if (existing) {
        return NextResponse.json(
          { success: false, error: "An account with this email or phone number already exists." },
          { status: 400 }
        );
      }

      const created = memoryStore.addUser({
        name: name.trim(),
        email: cleanEmail,
        phone: cleanPhone,
        passwordHash: hash,
        salt,
        role: "customer",
        address: address ? address.trim() : "",
        profilePic: profilePic || "",
        profilePhoto: profilePic || "",
        isActive: true,
      });

      newUserObj = {
        id: created.id,
        name: created.name,
        email: created.email,
        phone: created.phone,
        address: created.address,
        profilePic: created.profilePic || "",
        role: "customer",
      };
    }

    const tokenPayload = {
      userId: newUserObj.id,
      email: newUserObj.email,
      name: newUserObj.name,
      role: "customer",
    };

    const token = signJWT(tokenPayload, 86400 * 30);

    return NextResponse.json(
      {
        success: true,
        message: "Account created successfully!",
        token,
        user: newUserObj,
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("Customer Registration Error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to register account." },
      { status: 500 }
    );
  }
}
