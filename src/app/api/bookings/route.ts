import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db";
import { BookingModel } from "@/lib/models";
import { memoryStore } from "@/lib/memoryStore";

export const dynamic = "force-dynamic";

const DEFAULT_BOOKINGS = [
  {
    bookingId: "BK-8901",
    customerName: "Ramesh Kumar",
    phone: "+91 98401 22334",
    email: "ramesh.k@gmail.com",
    address: "Anna Nagar, Chennai",
    tripType: "one-way",
    pickupCity: "Chennai",
    dropCity: "Madurai",
    pickupDate: new Date().toISOString().split("T")[0],
    pickupTime: "10:30",
    vehicleId: "sedan",
    vehicleName: "Executive Sedan (Dzire / Etios)",
    estimatedDistanceKm: 460,
    totalFare: 6840,
    status: "Confirmed",
    driverName: "S. Murugan",
    driverPhone: "+91 94431 55667",
    cabNumber: "TN 01 AB 1234",
    adminNotes: "Customer requested GST bill",
    createdAt: new Date(Date.now() - 3600000 * 2),
  },
  {
    bookingId: "BK-8902",
    customerName: "Priya Sundaram",
    phone: "+91 97910 88776",
    email: "priya.s@gmail.com",
    address: "RS Puram, Coimbatore",
    tripType: "one-way",
    pickupCity: "Coimbatore",
    dropCity: "Ooty",
    pickupDate: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    pickupTime: "07:00",
    vehicleId: "suv",
    vehicleName: "Premium SUV (Ertiga / Carens)",
    estimatedDistanceKm: 90,
    totalFare: 2020,
    status: "Pending",
    adminNotes: "Awaiting driver assignment",
    createdAt: new Date(Date.now() - 3600000 * 1),
  },
  {
    bookingId: "BK-8903",
    customerName: "Karthik Raja",
    phone: "+91 98412 33445",
    email: "karthik.r@yahoo.com",
    address: "KK Nagar, Trichy",
    tripType: "round-trip",
    pickupCity: "Tiruchirappalli",
    dropCity: "Thanjavur",
    pickupDate: new Date().toISOString().split("T")[0],
    pickupTime: "14:00",
    vehicleId: "innova",
    vehicleName: "Luxury Innova Crysta",
    estimatedDistanceKm: 120,
    totalFare: 3280,
    status: "Completed",
    driverName: "V. Vijay",
    driverPhone: "+91 94862 11223",
    cabNumber: "TN 45 CZ 9988",
    adminNotes: "Completed safely",
    createdAt: new Date(Date.now() - 3600000 * 24),
  },
];

export async function GET() {
  try {
    const db = await connectToDatabase();
    if (db) {
      let bookings = await BookingModel.find().sort({ createdAt: -1 }).lean();
      if (Array.isArray(bookings) && bookings.length > 0) {
        return NextResponse.json({ success: true, data: bookings });
      }

      try {
        await BookingModel.create(DEFAULT_BOOKINGS);
        bookings = await BookingModel.find().sort({ createdAt: -1 }).lean();
        if (Array.isArray(bookings) && bookings.length > 0) {
          return NextResponse.json({ success: true, data: bookings });
        }
      } catch (e) {
        console.warn("Booking seed error:", e);
      }
    }

    return NextResponse.json({ success: true, data: DEFAULT_BOOKINGS });
  } catch (err: any) {
    return NextResponse.json({ success: true, data: DEFAULT_BOOKINGS });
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
