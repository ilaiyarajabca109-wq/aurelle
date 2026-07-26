import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { UserModel } from "@/lib/models";
import { verifyJWT, hashPassword } from "@/lib/auth";

// Helper to check Super Admin permission
function isSuperAdmin(req: Request) {
  const authHeader = req.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) return false;
  const token = authHeader.split(" ")[1];
  const payload = verifyJWT(token);
  return payload && payload.role === "super_admin";
}

// GET all admin users
export async function GET() {
  try {
    await connectToDatabase();
    const users = await UserModel.find({}, "-passwordHash -salt").sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: users });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// POST create/update admin user (Super Admin only)
export async function POST(req: Request) {
  try {
    if (!isSuperAdmin(req)) {
      return NextResponse.json({ success: false, error: "Super Admin privileges required." }, { status: 403 });
    }

    await connectToDatabase();
    const body = await req.json();
    const { name, email, password, role, customPermissions, isActive, _id } = body;

    if (!name || !email) {
      return NextResponse.json({ success: false, error: "Name and Email are required." }, { status: 400 });
    }

    const cleanEmail = String(email).trim().toLowerCase();

    if (_id) {
      const user = await UserModel.findById(_id);
      if (!user) {
        return NextResponse.json({ success: false, error: "User not found." }, { status: 404 });
      }

      user.name = name;
      user.email = cleanEmail;
      user.role = role || user.role;
      if (Array.isArray(customPermissions)) user.customPermissions = customPermissions;
      if (typeof isActive === "boolean") user.isActive = isActive;

      if (password && String(password).trim() !== "") {
        const { hash, salt } = hashPassword(password);
        user.passwordHash = hash;
        user.salt = salt;
      }

      await user.save();
      return NextResponse.json({
        success: true,
        message: "User updated successfully.",
        data: { id: user._id, name: user.name, email: user.email, role: user.role, customPermissions: user.customPermissions, isActive: user.isActive },
      });
    } else {
      if (!password || String(password).trim() === "") {
        return NextResponse.json({ success: false, error: "Password is required for new users." }, { status: 400 });
      }

      const existing = await UserModel.findOne({ email: cleanEmail });
      if (existing) {
        return NextResponse.json({ success: false, error: "User with this email already exists." }, { status: 400 });
      }

      const { hash, salt } = hashPassword(password);
      const newUser = await UserModel.create({
        name,
        email: cleanEmail,
        passwordHash: hash,
        salt,
        role: role || "staff",
        customPermissions: Array.isArray(customPermissions) ? customPermissions : [],
        isActive: isActive !== false,
      });

      return NextResponse.json({
        success: true,
        message: "User created successfully.",
        data: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role, customPermissions: newUser.customPermissions, isActive: newUser.isActive },
      });
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// DELETE admin user (Super Admin only)
export async function DELETE(req: Request) {
  try {
    if (!isSuperAdmin(req)) {
      return NextResponse.json({ success: false, error: "Super Admin privileges required." }, { status: 403 });
    }

    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("id");

    if (!userId) {
      return NextResponse.json({ success: false, error: "User ID required." }, { status: 400 });
    }

    const user = await UserModel.findById(userId);
    if (!user) {
      return NextResponse.json({ success: false, error: "User not found." }, { status: 404 });
    }

    if (user.email === "ilaiyaraja.dt@gmail.com") {
      return NextResponse.json({ success: false, error: "Primary Super Admin account cannot be deleted." }, { status: 400 });
    }

    await UserModel.findByIdAndDelete(userId);
    return NextResponse.json({ success: true, message: "User deleted successfully." });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
