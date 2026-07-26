import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { UserModel } from "@/lib/models";
import { memoryStore } from "@/lib/memoryStore";

// GET all customer users (super_admin only)
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const userId = searchParams.get("userId") || "";

    const db = await connectToDatabase();

    if (!db) {
      // ── memoryStore fallback ──
      let users = memoryStore.users.filter((u) => u.role === "customer" || !u.role || u.role === "");
      if (userId) users = users.filter((u) => u.id === userId);
      if (search) {
        const q = search.toLowerCase();
        users = users.filter(
          (u) =>
            u.name.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q) ||
            (u.phone || "").includes(q)
        );
      }
      // Strip password hashes for safety
      const safeUsers = users.map(({ passwordHash, salt, ...rest }) => rest);
      return NextResponse.json({ success: true, data: safeUsers });
    }

    // ── MongoDB path ──
    let query: any = { role: { $in: ["customer", "", null] } };
    if (userId) query._id = userId;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
      ];
    }

    const users = await UserModel.find(query)
      .select("-passwordHash -salt")
      .sort({ createdAt: -1 });

    return NextResponse.json({ success: true, data: users });
  } catch (err: any) {
    // MongoDB failed — fallback
    try {
      const { searchParams } = new URL(req.url);
      const search = searchParams.get("search") || "";
      let users = memoryStore.users;
      if (search) {
        const q = search.toLowerCase();
        users = users.filter(
          (u) =>
            u.name.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q) ||
            (u.phone || "").includes(q)
        );
      }
      const safeUsers = users.map(({ passwordHash, salt, ...rest }) => rest);
      return NextResponse.json({ success: true, data: safeUsers });
    } catch {
      return NextResponse.json({ success: false, error: err.message }, { status: 500 });
    }
  }
}

// PUT update customer user (name, address, isActive — admin can deactivate/activate)
export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { userId, name, address, profilePic, isActive } = body;
    if (!userId) {
      return NextResponse.json({ success: false, error: "userId is required." }, { status: 400 });
    }

    const db = await connectToDatabase();

    if (!db) {
      const updated = memoryStore.updateUser(userId, {
        ...(name !== undefined && { name }),
        ...(address !== undefined && { address }),
        ...(profilePic !== undefined && { profilePic }),
        ...(isActive !== undefined && { isActive }),
      });
      if (!updated) return NextResponse.json({ success: false, error: "User not found." }, { status: 404 });
      const { passwordHash, salt, ...safeUser } = updated;
      return NextResponse.json({ success: true, data: safeUser, message: "User updated successfully." });
    }

    // MongoDB path
    const updates: any = {};
    if (name !== undefined) updates.name = name;
    if (address !== undefined) updates.address = address;
    if (profilePic !== undefined) updates.profilePhoto = profilePic;
    if (isActive !== undefined) updates.isActive = isActive;

    const user = await UserModel.findByIdAndUpdate(userId, updates, { new: true }).select("-passwordHash -salt");
    if (!user) return NextResponse.json({ success: false, error: "User not found." }, { status: 404 });
    return NextResponse.json({ success: true, data: user, message: "User updated successfully." });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// DELETE customer user (super_admin only)
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");
    if (!userId) {
      return NextResponse.json({ success: false, error: "userId is required." }, { status: 400 });
    }

    const db = await connectToDatabase();

    if (!db) {
      const initLen = memoryStore.users.length;
      memoryStore.users = memoryStore.users.filter((u) => u.id !== userId);
      if (memoryStore.users.length === initLen) {
        return NextResponse.json({ success: false, error: "User not found." }, { status: 404 });
      }
      return NextResponse.json({ success: true, message: "Customer user deleted successfully." });
    }

    const user = await UserModel.findByIdAndDelete(userId);
    if (!user) return NextResponse.json({ success: false, error: "User not found." }, { status: 404 });
    return NextResponse.json({ success: true, message: "Customer user deleted successfully." });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
