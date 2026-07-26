import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { RouteModel } from "@/lib/models";
import { POPULAR_ROUTES } from "@/data/fleet";

export async function GET() {
  try {
    const db = await connectToDatabase();
    if (db) {
      let routes = await RouteModel.find().lean();
      if (routes.length === 0) {
        await RouteModel.insertMany(POPULAR_ROUTES);
        routes = await RouteModel.find().lean();
      }
      return NextResponse.json({ success: true, data: routes });
    }
    return NextResponse.json({ success: true, data: POPULAR_ROUTES, fallback: true });
  } catch (err: any) {
    return NextResponse.json({ success: true, data: POPULAR_ROUTES, fallback: true });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.id) {
      body.id = `route-${Date.now()}`;
    }
    const db = await connectToDatabase();
    if (db) {
      const newRoute = await RouteModel.create(body);
      return NextResponse.json({ success: true, data: newRoute }, { status: 201 });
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
    const routeId = id || _id;

    const db = await connectToDatabase();
    if (db) {
      const updated = await RouteModel.findOneAndUpdate(
        { $or: [{ id: routeId }, { _id: routeId }] },
        updateData,
        { new: true }
      );
      return NextResponse.json({ success: true, data: updated });
    }
    return NextResponse.json({ success: true, data: { id: routeId, ...updateData }, fallback: true });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ success: false, error: "Missing route id" }, { status: 400 });
    }
    const db = await connectToDatabase();
    if (db) {
      await RouteModel.deleteOne({ $or: [{ id: id }, { _id: id }] });
    }
    return NextResponse.json({ success: true, message: "Route deleted" });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
