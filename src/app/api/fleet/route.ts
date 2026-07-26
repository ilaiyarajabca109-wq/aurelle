import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db";
import { VehicleModel } from "@/lib/models";
import { FLEET } from "@/data/fleet";

export async function GET() {
  try {
    const db = await connectToDatabase();
    if (db) {
      let vehicles = await VehicleModel.find().lean();
      if (vehicles.length === 0) {
        await VehicleModel.insertMany(FLEET);
        vehicles = await VehicleModel.find().lean();
      }
      return NextResponse.json({ success: true, data: vehicles });
    }
    return NextResponse.json({ success: true, data: FLEET, fallback: true });
  } catch (err: any) {
    return NextResponse.json({ success: true, data: FLEET, fallback: true });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.id) {
      body.id = `vehicle-${Date.now()}`;
    }
    const db = await connectToDatabase();
    if (db) {
      const newVehicle = await VehicleModel.create(body);
      return NextResponse.json({ success: true, data: newVehicle }, { status: 201 });
    }
    return NextResponse.json({ success: true, data: body, fallback: true }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { id, _id, ...updateData } = body;
    const vehicleId = id || _id;

    if (!vehicleId) {
      return NextResponse.json({ success: false, error: "Missing vehicle ID" }, { status: 400 });
    }

    const db = await connectToDatabase();
    if (db) {
      const isMongoId = mongoose.Types.ObjectId.isValid(vehicleId);
      const filter = isMongoId ? { $or: [{ id: vehicleId }, { _id: vehicleId }] } : { id: vehicleId };

      const updated = await VehicleModel.findOneAndUpdate(filter, updateData, { new: true });
      return NextResponse.json({ success: true, data: updated });
    }
    return NextResponse.json({ success: true, data: { id: vehicleId, ...updateData }, fallback: true });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ success: false, error: "Missing vehicle id" }, { status: 400 });
    }
    const db = await connectToDatabase();
    if (db) {
      const isMongoId = mongoose.Types.ObjectId.isValid(id);
      const filter = isMongoId ? { $or: [{ id: id }, { _id: id }] } : { id: id };
      await VehicleModel.deleteOne(filter);
    }
    return NextResponse.json({ success: true, message: "Vehicle deleted" });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
