import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { RoleModel } from "@/lib/models";
import { verifyJWT } from "@/lib/auth";

// Helper to check Super Admin permission
function isSuperAdmin(req: Request) {
  const authHeader = req.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) return false;
  const token = authHeader.split(" ")[1];
  const payload = verifyJWT(token);
  return payload && payload.role === "super_admin";
}

// GET all roles
export async function GET() {
  try {
    await connectToDatabase();
    const roles = await RoleModel.find().sort({ createdAt: 1 });
    return NextResponse.json({ success: true, data: roles });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// POST create/update role (Super Admin only)
export async function POST(req: Request) {
  try {
    if (!isSuperAdmin(req)) {
      return NextResponse.json({ success: false, error: "Super Admin privileges required." }, { status: 403 });
    }

    await connectToDatabase();
    const body = await req.json();
    const { name, key, description, permissions, _id } = body;

    if (!name || !key) {
      return NextResponse.json({ success: false, error: "Role name and key are required." }, { status: 400 });
    }

    const cleanKey = String(key).trim().toLowerCase().replace(/[^a-z0-9_]/g, "_");

    if (_id) {
      const existing = await RoleModel.findById(_id);
      if (existing && existing.isSystem && existing.key !== cleanKey) {
        return NextResponse.json({ success: false, error: "System role keys cannot be changed." }, { status: 400 });
      }

      const updated = await RoleModel.findByIdAndUpdate(
        _id,
        {
          name,
          key: cleanKey,
          description: description || "",
          permissions: Array.isArray(permissions) ? permissions : [],
        },
        { new: true }
      );
      return NextResponse.json({ success: true, data: updated, message: "Role updated successfully." });
    } else {
      const created = await RoleModel.create({
        name,
        key: cleanKey,
        description: description || "",
        permissions: Array.isArray(permissions) ? permissions : [],
        isSystem: false,
      });
      return NextResponse.json({ success: true, data: created, message: "Role created successfully." });
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// DELETE role (Super Admin only)
export async function DELETE(req: Request) {
  try {
    if (!isSuperAdmin(req)) {
      return NextResponse.json({ success: false, error: "Super Admin privileges required." }, { status: 403 });
    }

    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const roleId = searchParams.get("id");

    if (!roleId) {
      return NextResponse.json({ success: false, error: "Role ID required." }, { status: 400 });
    }

    const role = await RoleModel.findById(roleId);
    if (!role) {
      return NextResponse.json({ success: false, error: "Role not found." }, { status: 404 });
    }

    if (role.isSystem || role.key === "super_admin") {
      return NextResponse.json({ success: false, error: "System roles cannot be deleted." }, { status: 400 });
    }

    await RoleModel.findByIdAndDelete(roleId);
    return NextResponse.json({ success: true, message: "Role deleted successfully." });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
