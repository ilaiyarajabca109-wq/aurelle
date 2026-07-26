import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { ServicePackageModel } from "@/lib/models";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectToDatabase();
    const service = await ServicePackageModel.findOne({
      $or: [{ id: params.id }, { _id: params.id }],
    });

    if (!service) {
      return NextResponse.json({ success: false, error: "Service package not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: service });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectToDatabase();
    const body = await req.json();

    const service = await ServicePackageModel.findOne({
      $or: [{ id: params.id }, { _id: params.id }],
    });

    if (!service) {
      return NextResponse.json({ success: false, error: "Service package not found" }, { status: 404 });
    }

    if (body.title) service.title = body.title;
    if (body.category) service.category = body.category;
    if (body.subtitle !== undefined) service.subtitle = body.subtitle;
    if (body.description) service.description = body.description;
    if (body.badge !== undefined) service.badge = body.badge;
    if (body.image) service.image = body.image;
    if (body.priceDisplay) service.priceDisplay = body.priceDisplay;
    if (body.baseFare !== undefined) service.baseFare = Number(body.baseFare);
    if (body.includedHours !== undefined) service.includedHours = Number(body.includedHours);
    if (body.includedKm !== undefined) service.includedKm = Number(body.includedKm);
    if (body.extraKmRate !== undefined) service.extraKmRate = Number(body.extraKmRate);
    if (body.extraHourRate !== undefined) service.extraHourRate = Number(body.extraHourRate);
    if (body.features) service.features = Array.isArray(body.features) ? body.features : body.features.split(",").map((f: string) => f.trim());
    if (body.isActive !== undefined) service.isActive = body.isActive;
    if (body.sortOrder !== undefined) service.sortOrder = Number(body.sortOrder);

    await service.save();

    return NextResponse.json({ success: true, data: service });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectToDatabase();
    const deleted = await ServicePackageModel.findOneAndDelete({
      $or: [{ id: params.id }, { _id: params.id }],
    });

    if (!deleted) {
      return NextResponse.json({ success: false, error: "Service package not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Service package deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
