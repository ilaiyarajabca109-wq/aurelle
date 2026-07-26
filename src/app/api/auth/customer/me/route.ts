import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { UserModel, BookingModel } from "@/lib/models";
import { verifyJWT } from "@/lib/auth";
import { memoryStore } from "@/lib/memoryStore";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const db = await connectToDatabase();
    const authHeader = req.headers.get("authorization");
    const { searchParams } = new URL(req.url);
    const userIdQuery = searchParams.get("userId");

    let userId = userIdQuery;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];
      const payload = verifyJWT(token);
      if (payload && payload.userId) {
        userId = payload.userId;
      }
    }

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Authentication or User ID required." },
        { status: 401 }
      );
    }

    let userProfile: any = null;
    let bookings: any[] = [];

    if (db) {
      const user = await UserModel.findById(userId, "-passwordHash -salt");
      if (user) {
        userProfile = {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          phone: user.phone || "",
          address: user.address || "",
          profilePic: user.profilePic || user.profilePhoto || "",
          role: user.role || "customer",
        };

        const cleanEmail = user.email ? user.email.trim().toLowerCase() : "";
        const cleanPhone10 = user.phone ? user.phone.replace(/\D/g, "").slice(-10) : "";

        const bookingsFilter: any[] = [{ userId: user._id.toString() }];
        if (cleanEmail) bookingsFilter.push({ email: cleanEmail });
        if (user.phone) bookingsFilter.push({ phone: user.phone });
        if (cleanPhone10) bookingsFilter.push({ phone: { $regex: cleanPhone10 } });

        bookings = await BookingModel.find({ $or: bookingsFilter })
          .sort({ createdAt: -1 })
          .lean();

        if ((!bookings || bookings.length === 0)) {
          bookings = memoryStore.getUserBookings(user._id.toString(), user.email, user.phone);
        }
      }
    }

    if (!userProfile) {
      // Memory Store Fallback
      const memUser = memoryStore.findUserById(userId);
      if (memUser) {
        userProfile = {
          id: memUser.id,
          name: memUser.name,
          email: memUser.email,
          phone: memUser.phone || "",
          address: memUser.address || "",
          profilePic: memUser.profilePic || memUser.profilePhoto || "",
          role: memUser.role || "customer",
        };
        bookings = memoryStore.getUserBookings(memUser.id, memUser.email, memUser.phone);
      }
    }

    if (!userProfile) {
      return NextResponse.json(
        { success: false, error: "User profile not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      user: userProfile,
      bookings: bookings || [],
    });
  } catch (err: any) {
    console.error("Customer Me Profile Error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to fetch user data." },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  try {
    const db = await connectToDatabase();
    const body = await req.json();
    const { userId, name, phone, email, address, profilePic } = body;

    if (!userId) {
      return NextResponse.json({ success: false, error: "User ID is required." }, { status: 400 });
    }

    let updatedProfile: any = null;

    if (db) {
      const user = await UserModel.findById(userId);
      if (user) {
        if (name) user.name = name.trim();
        if (phone) user.phone = phone.trim();
        if (email) user.email = email.trim().toLowerCase();
        if (address !== undefined) user.address = address.trim();
        if (profilePic !== undefined) {
          user.profilePic = profilePic;
          user.profilePhoto = profilePic;
        }
        await user.save();

        updatedProfile = {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          phone: user.phone || "",
          address: user.address || "",
          profilePic: user.profilePic || user.profilePhoto || "",
          role: user.role || "customer",
        };
      }
    }

    if (!updatedProfile) {
      const memUser = memoryStore.updateUser(userId, {
        name,
        phone,
        email,
        address,
        profilePic,
        profilePhoto: profilePic,
      });
      if (memUser) {
        updatedProfile = {
          id: memUser.id,
          name: memUser.name,
          email: memUser.email,
          phone: memUser.phone || "",
          address: memUser.address || "",
          profilePic: memUser.profilePic || memUser.profilePhoto || "",
          role: memUser.role || "customer",
        };
      }
    }

    return NextResponse.json({
      success: true,
      message: "Profile updated successfully!",
      user: updatedProfile,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Failed to update profile." },
      { status: 500 }
    );
  }
}
