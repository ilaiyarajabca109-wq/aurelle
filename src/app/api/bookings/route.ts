import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db";
import { BookingModel } from "@/lib/models";
import { memoryStore } from "@/lib/memoryStore";

export async function GET() {
  try {
    const db = await connectToDatabase();
    if (db) {
      const bookings = await BookingModel.find().sort({ createdAt: -1 }).lean();
      return NextResponse.json({ success: true, data: bookings });
    } else {
      return NextResponse.json({ success: true, data: memoryStore.bookings });
    }
  } catch (err: any) {
    return NextResponse.json({ success: true, data: memoryStore.bookings });
  }
}

export async function POST(req: Request) {
  try {
    const db = await connectToDatabase();
    const body = await req.json();
    const bookingId = body.bookingId || `AUR-${Math.floor(100000 + Math.random() * 900000)}`;

    if (db) {
      const newBooking = await BookingModel.create({
        ...body,
        bookingId,
        status: body.status || "Pending",
      });
      return NextResponse.json({ success: true, data: newBooking }, { status: 201 });
    } else {
      const memBooking = memoryStore.addBooking({
        bookingId,
        userId: body.userId || "",
        customerName: body.customerName || "Guest Rider",
        phone: body.phone || "9876543210",
        email: body.email || "",
        address: body.address || "",
        tripType: body.tripType || "one-way",
        pickupCity: body.pickupCity || "Chennai",
        dropCity: body.dropCity || "Madurai",
        pickupDate: body.pickupDate || "",
        pickupTime: body.pickupTime || "",
        vehicleId: body.vehicleId || "",
        vehicleName: body.vehicleName || "",
        estimatedDistanceKm: body.estimatedDistanceKm || 300,
        totalFare: body.totalFare || 0,
        status: body.status || "Pending",
        driverName: body.driverName || "",
        driverPhone: body.driverPhone || "",
        cabNumber: body.cabNumber || "",
        adminNotes: body.adminNotes || "",
      });
      return NextResponse.json({ success: true, data: memBooking }, { status: 201 });
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const db = await connectToDatabase();
    const body = await req.json();
    const { bookingId, _id, ...updateFields } = body;
    const targetId = bookingId || _id;

    if (!targetId) {
      return NextResponse.json({ success: false, error: "Missing booking ID" }, { status: 400 });
    }

    if (db) {
      const isMongoId = mongoose.Types.ObjectId.isValid(targetId);
      const filter = isMongoId
        ? { $or: [{ bookingId: targetId }, { _id: targetId }] }
        : { bookingId: targetId };

      const updated = await BookingModel.findOneAndUpdate(filter, updateFields, { new: true });
      return NextResponse.json({ success: true, data: updated });
    } else {
      const memBooking = memoryStore.bookings.find(
        (b: any) => b.bookingId === targetId || b._id === targetId
      );
      if (memBooking) {
        Object.assign(memBooking, updateFields);
      }
      return NextResponse.json({ success: true, data: memBooking });
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const db = await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ success: false, error: "Missing booking id" }, { status: 400 });
    }

    if (db) {
      const isMongoId = mongoose.Types.ObjectId.isValid(id);
      const filter = isMongoId
        ? { $or: [{ bookingId: id }, { _id: id }] }
        : { bookingId: id };

      await BookingModel.deleteOne(filter);
    } else {
      memoryStore.bookings = memoryStore.bookings.filter(
        (b: any) => b.bookingId !== id && b._id !== id
      );
    }
    return NextResponse.json({ success: true, message: "Booking deleted" });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
