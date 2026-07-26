import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { RoleModel } from "@/lib/models";
import { verifyJWT } from "@/lib/auth";

const DEFAULT_ROLES = [
  { _id: "role_super_admin", name: "Super Admin", key: "super_admin", description: "Full system access & role delegation controls", permissions: ["analytics", "bookings", "fleet", "districts", "routes", "roles", "cms"], isSystem: true },
  { _id: "role_dispatch_admin", name: "Dispatch Desk Manager", key: "dispatch_admin", description: "Access to live booking desk, customer communications & trips", permissions: ["analytics", "bookings"], isSystem: true },
  { _id: "role_fleet_admin", name: "Fleet & Route Manager", key: "fleet_admin", description: "Access to cab fleet pricing, districts & travel routes", permissions: ["analytics", "fleet", "districts", "routes"], isSystem: true },
];

function isSuperAdmin(req: Request) {
  const authHeader = req.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) return false;
  const token = authHeader.split(" ")[1];
  const payload = verifyJWT(token);
  return payload && payload.role === "super_admin";
}

export async function GET() {
  try {
    const db = await connectToDatabase();
    if (db) {
      const roles = await RoleModel.find().sort({ createdAt: 1 });
      return NextResponse.json({ success: true, data: roles });
    }
    return NextResponse.json({ success: true, data: DEFAULT_ROLES });
  } catch (err: any) {
    return NextResponse.json({ success: true, data: DEFAULT_ROLES });
  }
}

export async function POST(req: Request) {
  try {
    if (!isSuperAdmin(req)) {
      return NextResponse.json({ success: false, error: "Super Admin privileges required." }, { status: 403 });
    }

    const db = await connectToDatabase();
    const body = await req.json();
    const { name, key, description, permissions, _id } = body;

    if (!name || !key) {
      return NextResponse.json({ success: false, error: "Role name and key are required." }, { status: 400 });
    }

    const cleanKey = String(key).trim().toLowerCase().replace(/[^a-z0-9_]/g, "_");

    if (db) {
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
    }

    return NextResponse.json({ success: true, data: { _id: _id || `role_${Date.now()}`, name, key: cleanKey, description, permissions, isSystem: false }, message: "Role saved (Local mode)" });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    if (!isSuperAdmin(req)) {
      return NextResponse.json({ success: false, error: "Super Admin privileges required." }, { status: 403 });
    }

    const db = await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const roleId = searchParams.get("id");

    if (!roleId) {
      return NextResponse.json({ success: false, error: "Role ID required." }, { status: 400 });
    }

    if (db) {
      const role = await RoleModel.findById(roleId);
      if (role && (role.isSystem || role.key === "super_admin")) {
        return NextResponse.json({ success: false, error: "System roles cannot be deleted." }, { status: 400 });
      }
      await RoleModel.findByIdAndDelete(roleId);
    }
    return NextResponse.json({ success: true, message: "Role deleted successfully." });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
