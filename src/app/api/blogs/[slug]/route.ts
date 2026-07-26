import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { BlogPostModel } from "@/lib/models";
import { SAMPLE_BLOGS } from "@/data/blogs";

export async function GET(req: Request, { params }: { params: { slug: string } }) {
  try {
    await connectToDatabase();
    const { slug } = params;

    let blog = await BlogPostModel.findOneAndUpdate(
      { $or: [{ slug }, { id: slug }] },
      { $inc: { views: 1 } },
      { new: true }
    ).lean();

    if (!blog) {
      const fallback = SAMPLE_BLOGS.find((b) => b.slug === slug || b.id === slug);
      if (fallback) {
        return NextResponse.json({ success: true, data: fallback, fallback: true });
      }
      return NextResponse.json({ success: false, error: "Blog post not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: blog });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: { slug: string } }) {
  try {
    await connectToDatabase();
    const { slug } = params;
    const body = await req.json();

    const tagsArray = Array.isArray(body.tags)
      ? body.tags
      : typeof body.tags === "string"
      ? body.tags.split(",").map((t: string) => t.trim()).filter(Boolean)
      : undefined;

    const keywordsArray = Array.isArray(body.seoKeywords)
      ? body.seoKeywords
      : typeof body.seoKeywords === "string"
      ? body.seoKeywords.split(",").map((k: string) => k.trim()).filter(Boolean)
      : undefined;

    const updateData: any = { ...body };
    if (tagsArray !== undefined) updateData.tags = tagsArray;
    if (keywordsArray !== undefined) updateData.seoKeywords = keywordsArray;

    const updated = await BlogPostModel.findOneAndUpdate(
      { $or: [{ slug }, { id: slug }] },
      updateData,
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ success: false, error: "Blog post not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { slug: string } }) {
  try {
    await connectToDatabase();
    const { slug } = params;

    const deleted = await BlogPostModel.findOneAndDelete({ $or: [{ slug }, { id: slug }] });
    if (!deleted) {
      return NextResponse.json({ success: false, error: "Blog post not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Blog post deleted successfully" });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
