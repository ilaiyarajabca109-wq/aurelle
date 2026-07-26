import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { BlogPostModel } from "@/lib/models";
import { SAMPLE_BLOGS } from "@/data/blogs";

export async function GET(req: Request) {
  try {
    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ success: true, data: SAMPLE_BLOGS, fallback: true });
    }

    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const includeDrafts = searchParams.get("all") === "true";
    const search = searchParams.get("search");

    let query: any = {};
    if (!includeDrafts) {
      query.isPublished = true;
    }
    if (category && category !== "All") {
      query.category = category;
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { excerpt: { $regex: search, $options: "i" } },
        { tags: { $in: [new RegExp(search, "i")] } },
      ];
    }

    let blogs = await BlogPostModel.find(query).sort({ createdAt: -1 }).lean();

    // Auto seed default blogs if empty in database
    if (blogs.length === 0 && !category && !search && !includeDrafts) {
      await BlogPostModel.insertMany(SAMPLE_BLOGS);
      blogs = await BlogPostModel.find(query).sort({ createdAt: -1 }).lean();
    }

    return NextResponse.json({ success: true, data: blogs });
  } catch (err: any) {
    console.error("Fetch blogs error:", err);
    return NextResponse.json({ success: true, data: SAMPLE_BLOGS, fallback: true });
  }
}

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();

    if (!body.title || !body.excerpt || !body.content) {
      return NextResponse.json({ success: false, error: "Missing required blog fields (title, excerpt, content)" }, { status: 400 });
    }

    // Auto generate slug if missing
    let slug = body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
    const existing = await BlogPostModel.findOne({ slug });
    if (existing) {
      slug = `${slug}-${Date.now()}`;
    }

    const id = body.id || `blog-${Date.now()}`;
    const newPost = await BlogPostModel.create({
      ...body,
      id,
      slug,
      tags: Array.isArray(body.tags) ? body.tags : (body.tags || "").split(",").map((t: string) => t.trim()).filter(Boolean),
      seoKeywords: Array.isArray(body.seoKeywords) ? body.seoKeywords : (body.seoKeywords || "").split(",").map((k: string) => k.trim()).filter(Boolean),
    });

    return NextResponse.json({ success: true, data: newPost }, { status: 201 });
  } catch (err: any) {
    console.error("Create blog error:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
