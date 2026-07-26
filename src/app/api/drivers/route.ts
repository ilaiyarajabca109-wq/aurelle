import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { DriverModel } from "@/lib/models";
import { memoryStore } from "@/lib/memoryStore";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status") || "All";
    const category = searchParams.get("category") || "All";

    const db = await connectToDatabase();
    if (db) {
      const filter: any = {};
      if (status !== "All") filter.status = status;
      if (category !== "All") filter.vehicleCategory = category;
      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: "i" } },
          { phone: { $regex: search, $options: "i" } },
          { licenseNumber: { $regex: search, $options: "i" } },
          { assignedCabNumber: { $regex: search, $options: "i" } },
          { districtLocation: { $regex: search, $options: "i" } },
        ];
      }
      let drivers = await DriverModel.find(filter).sort({ createdAt: -1 }).lean();
      if (!drivers || drivers.length === 0) {
        try {
          const initialDrivers = memoryStore.drivers;
          await DriverModel.insertMany(initialDrivers);
          drivers = await DriverModel.find(filter).sort({ createdAt: -1 }).lean();
        } catch (e) {
          console.warn("Error seeding drivers to DB:", e);
        }
      }
      if (drivers && drivers.length > 0) {
        return NextResponse.json({ success: true, data: drivers });
      }
    }

    // MemoryStore Fallback
    const drivers = memoryStore.getDrivers({ search, status, category });
    return NextResponse.json({ success: true, data: drivers });
  } catch (err: any) {
    const drivers = memoryStore.getDrivers();
    return NextResponse.json({ success: true, data: drivers });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, licenseNumber } = body;

    if (!name || !phone || !licenseNumber) {
      return NextResponse.json(
        { success: false, error: "Driver Name, Phone, and License Number are required." },
        { status: 400 }
      );
    }

    const id = body.id || `drv_${Math.floor(100 + Math.random() * 900)}`;
    const driverData = {
      ...body,
      id,
      status: body.status || "Available",
    };

    const db = await connectToDatabase();
    if (db) {
      const created = await DriverModel.create(driverData);
      return NextResponse.json({ success: true, data: created, message: "Driver profile registered!" }, { status: 201 });
    } else {
      const saved = memoryStore.saveDriver(driverData);
      return NextResponse.json({ success: true, data: saved, message: "Driver profile registered!" }, { status: 201 });
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || "Failed to save driver profile." }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { id, _id, ...updates } = body;
    const driverId = id || _id;

    if (!driverId) {
      return NextResponse.json({ success: false, error: "Driver ID is required." }, { status: 400 });
    }

    const db = await connectToDatabase();
    if (db) {
      const updated = await DriverModel.findOneAndUpdate(
        { $or: [{ id: driverId }, { _id: driverId }] },
        updates,
        { new: true }
      );
      if (updated) {
        return NextResponse.json({ success: true, data: updated, message: "Driver updated successfully!" });
      }
    }

    // Fallback to MemoryStore
    const saved = memoryStore.saveDriver({ id: driverId, ...updates } as any);
    return NextResponse.json({ success: true, data: saved, message: "Driver updated successfully!" });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || "Failed to update driver profile." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "Driver ID is required." }, { status: 400 });
    }

    const db = await connectToDatabase();
    if (db) {
      await DriverModel.deleteOne({ $or: [{ id }, { _id: id }] });
    }
    memoryStore.deleteDriver(id);

    return NextResponse.json({ success: true, message: "Driver deleted successfully." });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || "Failed to delete driver." }, { status: 500 });
  }
}
