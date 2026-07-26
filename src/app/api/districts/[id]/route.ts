import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db";
import { DistrictModel } from "@/lib/models";
import { TN_DISTRICTS_DATA } from "@/data/districts";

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

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const districtId = params.id.toLowerCase();
    await connectToDatabase();

    const isMongoId = mongoose.Types.ObjectId.isValid(districtId);
    const filter = isMongoId
      ? { $or: [{ id: districtId }, { _id: districtId }] }
      : { id: districtId };

    let district = await DistrictModel.findOne(filter).lean();

    if (!district) {
      // Fallback search in static TN_DISTRICTS_DATA
      const staticMatch = TN_DISTRICTS_DATA.find(
        (d) => d.id.toLowerCase() === districtId || d.name.toLowerCase() === districtId
      );
      if (staticMatch) {
        return NextResponse.json({ success: true, data: normalizeDistrict(staticMatch) });
      }
      return NextResponse.json({ success: false, error: "District not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: normalizeDistrict(district) });
  } catch (err: any) {
    const staticMatch = TN_DISTRICTS_DATA.find(
      (d) => d.id.toLowerCase() === params.id.toLowerCase()
    );
    if (staticMatch) {
      return NextResponse.json({ success: true, data: normalizeDistrict(staticMatch), fallback: true });
    }
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
