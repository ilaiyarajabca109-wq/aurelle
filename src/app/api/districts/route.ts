import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db";
import { DistrictModel } from "@/lib/models";
import { TN_DISTRICTS_DATA } from "@/data/districts";

// Normalise legacy string[] popularPlaces → rich PopularPlace objects
function normalizePopularPlaces(districts: any[]) {
  return districts.map((d) => ({
    ...d,
    seoKeywords: Array.isArray(d.seoKeywords)
      ? d.seoKeywords
      : typeof d.seoKeywords === "string"
      ? d.seoKeywords.split(",").map((s: string) => s.trim()).filter(Boolean)
      : [],
    popularPlaces: (d.popularPlaces || []).map((p: any) =>
      typeof p === "string"
        ? { name: p, description: "", images: [], keywords: [] }
        : {
            ...p,
            keywords: Array.isArray(p.keywords)
              ? p.keywords
              : typeof p.keywords === "string"
              ? p.keywords.split(",").map((s: string) => s.trim()).filter(Boolean)
              : [],
          }
    ),
  }));
}


export async function GET() {
  try {
    await connectToDatabase();
    let districts = await DistrictModel.find().lean();
    if (districts.length === 0) {
      await DistrictModel.insertMany(TN_DISTRICTS_DATA);
      districts = await DistrictModel.find().lean();
    }
    return NextResponse.json({ success: true, data: normalizePopularPlaces(districts) });
  } catch (err: any) {
    return NextResponse.json({ success: true, data: normalizePopularPlaces(TN_DISTRICTS_DATA as any[]), fallback: true });
  }
}


export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    if (!body.id) {
      body.id = body.name.toLowerCase().replace(/[^a-z0-9]/g, "-");
    }
    const newDistrict = await DistrictModel.create(body);
    return NextResponse.json({ success: true, data: newDistrict }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const { id, _id, ...updateData } = body;
    const districtId = id || _id;

    if (!districtId) {
      return NextResponse.json({ success: false, error: "Missing district ID" }, { status: 400 });
    }

    // Ensure popularPlaces is always an array of rich objects (never raw string)
    if (updateData.popularPlaces !== undefined) {
      updateData.popularPlaces = normalizePopularPlaces([{ popularPlaces: updateData.popularPlaces }])[0].popularPlaces;
    }

    const isMongoId = mongoose.Types.ObjectId.isValid(districtId);
    const filter = isMongoId ? { $or: [{ id: districtId }, { _id: districtId }] } : { id: districtId };

    const updated = await DistrictModel.findOneAndUpdate(filter, updateData, { new: true });
    return NextResponse.json({ success: true, data: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}


export async function DELETE(req: Request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ success: false, error: "Missing district id" }, { status: 400 });
    }
    const isMongoId = mongoose.Types.ObjectId.isValid(id);
    const filter = isMongoId ? { $or: [{ id: id }, { _id: id }] } : { id: id };
    await DistrictModel.deleteOne(filter);
    return NextResponse.json({ success: true, message: "District deleted" });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
