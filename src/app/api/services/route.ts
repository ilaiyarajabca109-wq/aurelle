import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { ServicePackageModel } from "@/lib/models";
import { SAMPLE_SERVICES } from "@/data/services";

export async function GET(req: NextRequest) {
  try {
    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ success: true, count: SAMPLE_SERVICES.length, data: SAMPLE_SERVICES, fallback: true });
    }

    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const activeOnly = searchParams.get("activeOnly") !== "false";

    let filter: any = {};
    if (activeOnly) {
      filter.isActive = true;
    }
    if (category && category !== "All") {
      filter.category = category;
    }

    let services = await ServicePackageModel.find(filter).sort({ sortOrder: 1, createdAt: -1 });

    // Seed default sample services if DB is empty
    if (services.length === 0 && (!category || category === "All")) {
      console.log("Seeding default Service Packages into MongoDB...");
      await ServicePackageModel.insertMany(SAMPLE_SERVICES);
      services = await ServicePackageModel.find(filter).sort({ sortOrder: 1, createdAt: -1 });
    }

    return NextResponse.json({ success: true, count: services.length, data: services });
  } catch (error: any) {
    console.error("GET /api/services error:", error);
    return NextResponse.json({ success: true, count: SAMPLE_SERVICES.length, data: SAMPLE_SERVICES, fallback: true });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();
    const body = await req.json();

    if (!body.title || !body.category || !body.description || !body.priceDisplay) {
      return NextResponse.json({ success: false, error: "Missing required fields (title, category, description, priceDisplay)" }, { status: 400 });
    }

    const id = body.id || `pkg-${Date.now()}`;
    const newService = await ServicePackageModel.create({
      id,
      title: body.title,
      category: body.category,
      subtitle: body.subtitle || "",
      description: body.description,
      badge: body.badge || "Popular",
      image: body.image || "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop",
      priceDisplay: body.priceDisplay,
      baseFare: Number(body.baseFare || 0),
      includedHours: Number(body.includedHours || 0),
      includedKm: Number(body.includedKm || 0),
      extraKmRate: Number(body.extraKmRate || 0),
      extraHourRate: Number(body.extraHourRate || 0),
      features: Array.isArray(body.features) ? body.features : (body.features ? body.features.split(",").map((f: string) => f.trim()) : []),
      isActive: body.isActive !== false,
      sortOrder: Number(body.sortOrder || 0),
    });

    return NextResponse.json({ success: true, data: newService }, { status: 201 });
  } catch (error: any) {
    console.error("POST /api/services error:", error);
    return NextResponse.json({ success: false, error: error.message || "Failed to create service package" }, { status: 500 });
  }
}
