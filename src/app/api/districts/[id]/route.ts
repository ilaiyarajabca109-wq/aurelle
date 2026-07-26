import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db";
import { DistrictModel } from "@/lib/models";
import { TN_DISTRICTS_DATA } from "@/data/districts";

declare global {
  // eslint-disable-next-line no-var
  var inMemoryDistricts: any[] | undefined;
}

function normalizeDistrict(d: any) {
  if (!d) return null;
  return {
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
  };
}

function getInMemoryDistricts() {
  if (!global.inMemoryDistricts || global.inMemoryDistricts.length === 0) {
    global.inMemoryDistricts = (TN_DISTRICTS_DATA as any[]).map((d) => normalizeDistrict(d));
  }
  return global.inMemoryDistricts;
}

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const districtId = params.id.toLowerCase();
    const db = await connectToDatabase();

    if (db) {
      const isMongoId = mongoose.Types.ObjectId.isValid(districtId);
      const filter = isMongoId
        ? { $or: [{ id: districtId }, { _id: districtId }] }
        : { id: districtId };

      let district = await DistrictModel.findOne(filter).lean();
      if (district) {
        return NextResponse.json({ success: true, data: normalizeDistrict(district) });
      }
    }

    // Fallback search in shared inMemoryDistricts (holds live edits made in Admin Panel)
    const inMemoryList = getInMemoryDistricts();
    const staticMatch = inMemoryList.find(
      (d: any) => d.id?.toLowerCase() === districtId || d.name?.toLowerCase() === districtId
    );

    if (staticMatch) {
      return NextResponse.json({ success: true, data: normalizeDistrict(staticMatch) });
    }
    return NextResponse.json({ success: false, error: "District not found" }, { status: 404 });
  } catch (err: any) {
    const inMemoryList = getInMemoryDistricts();
    const staticMatch = inMemoryList.find(
      (d: any) => d.id?.toLowerCase() === params.id.toLowerCase() || d.name?.toLowerCase() === params.id.toLowerCase()
    );
    if (staticMatch) {
      return NextResponse.json({ success: true, data: normalizeDistrict(staticMatch), fallback: true });
    }
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
