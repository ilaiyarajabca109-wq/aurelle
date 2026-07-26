import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db";
import { DistrictModel } from "@/lib/models";
import { TN_DISTRICTS_DATA } from "@/data/districts";

declare global {
  // eslint-disable-next-line no-var
  var inMemoryDistricts: any[] | undefined;
}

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

function getInMemoryDistricts() {
  if (!global.inMemoryDistricts || global.inMemoryDistricts.length === 0) {
    global.inMemoryDistricts = normalizePopularPlaces(JSON.parse(JSON.stringify(TN_DISTRICTS_DATA)));
  }
  return global.inMemoryDistricts;
}

function updateInMemoryDistrict(districtId: string, updateData: any) {
  const list = getInMemoryDistricts();
  const idx = list.findIndex(
    (d) =>
      d.id?.toLowerCase() === districtId.toLowerCase() ||
      (d._id && String(d._id) === String(districtId)) ||
      d.name?.toLowerCase() === districtId.toLowerCase()
  );
  if (idx !== -1) {
    list[idx] = { ...list[idx], ...updateData, id: list[idx].id || districtId };
    return list[idx];
  } else {
    const newItem = { id: districtId, ...updateData };
    list.push(newItem);
    return newItem;
  }
}

export async function GET() {
  try {
    const db = await connectToDatabase();
    if (db) {
      let districts = await DistrictModel.find().lean();
      if (districts.length === 0) {
        await DistrictModel.insertMany(getInMemoryDistricts());
        districts = await DistrictModel.find().lean();
      }
      return NextResponse.json({ success: true, data: normalizePopularPlaces(districts) });
    }
    return NextResponse.json({ success: true, data: getInMemoryDistricts(), fallback: true });
  } catch (err: any) {
    return NextResponse.json({ success: true, data: getInMemoryDistricts(), fallback: true });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.id) {
      body.id = body.name.toLowerCase().replace(/[^a-z0-9]/g, "-");
    }
    const inMemUpdated = updateInMemoryDistrict(body.id, body);

    const db = await connectToDatabase();
    if (db) {
      const newDistrict = await DistrictModel.create(body);
      return NextResponse.json({ success: true, data: newDistrict }, { status: 201 });
    }
    return NextResponse.json({ success: true, data: inMemUpdated, fallback: true }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { id, _id, ...updateData } = body;
    const districtId = id || _id;

    if (!districtId) {
      return NextResponse.json({ success: false, error: "Missing district ID" }, { status: 400 });
    }

    if (updateData.popularPlaces !== undefined) {
      updateData.popularPlaces = normalizePopularPlaces([{ popularPlaces: updateData.popularPlaces }])[0].popularPlaces;
    }

    // Always sync to shared in-memory store so fallback reads have immediate live edits
    const inMemUpdated = updateInMemoryDistrict(districtId, updateData);

    const db = await connectToDatabase();
    if (db) {
      const isMongoId = mongoose.Types.ObjectId.isValid(districtId);
      const filter = isMongoId ? { $or: [{ id: districtId }, { _id: districtId }] } : { id: districtId };

      const updated = await DistrictModel.findOneAndUpdate(filter, updateData, { new: true, upsert: true });
      return NextResponse.json({ success: true, data: updated || inMemUpdated });
    }
    return NextResponse.json({ success: true, data: inMemUpdated, fallback: true });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ success: false, error: "Missing district id" }, { status: 400 });
    }

    if (global.inMemoryDistricts) {
      global.inMemoryDistricts = global.inMemoryDistricts.filter(
        (d) => d.id?.toLowerCase() !== id.toLowerCase() && String(d._id) !== String(id)
      );
    }

    const db = await connectToDatabase();
    if (db) {
      const isMongoId = mongoose.Types.ObjectId.isValid(id);
      const filter = isMongoId ? { $or: [{ id: id }, { _id: id }] } : { id: id };
      await DistrictModel.deleteOne(filter);
    }
    return NextResponse.json({ success: true, message: "District deleted" });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
