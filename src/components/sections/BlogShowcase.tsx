"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Calendar, Clock, ArrowRight, User, Eye, BookOpen, Tag } from "lucide-react";
import { BlogPostItem } from "@/data/blogs";

export const BlogShowcase: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogPostItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/blogs")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          setBlogs(data.data.slice(0, 3));
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (!loading && blogs.length === 0) return null;

  return (
    <section id="blogs-section" className="relative w-full py-24 bg-[#FAFAF8] text-[#111827] overflow-hidden border-t border-b border-[#E5D5B5]/40">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#B8860B]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF3E0] border border-[#D4AF37]/40 shadow-sm">
              <Sparkles size={14} className="text-[#B8860B]" />
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#856404]">
                SEO & Travel Insights • Tamil Nadu Highways
              </span>
            </div>

            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-[#111827]">
              Latest Travel <span className="text-[#B8860B] italic">&amp; Outstation Guides</span>
            </h2>

            <p className="font-sans text-xs md:text-sm text-[#4B5563] leading-relaxed">
              Explore expert tips on outstation cab pricing, temple pilgrimage routes, hill station driver guides, and highway safety across Tamil Nadu.
            </p>
          </div>

          <div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-[#D4AF37]/40 text-[#B8860B] hover:bg-[#B8860B] hover:text-white font-sans text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-sm group"
            >
              <span>Explore All Articles</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {loading
            ? [1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 p-4 space-y-4 animate-pulse">
                  <div className="w-full h-48 bg-gray-200 rounded-xl" />
                  <div className="h-4 bg-gray-200 rounded w-1/3" />
                  <div className="h-6 bg-gray-200 rounded w-3/4" />
                  <div className="h-12 bg-gray-100 rounded w-full" />
                </div>
              ))
            : blogs.map((blog) => (
                <article
                  key={blog.id}
                  className="group bg-white rounded-2xl border border-[#E5D5B5]/60 hover:border-[#D4AF37] shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col overflow-hidden"
                >
                  {/* Image Container */}
                  <div className="relative w-full aspect-[16/10] overflow-hidden bg-gray-100">
                    <Image
                      src={blog.coverImage || "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop"}
                      alt={blog.title}
                      fill
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-[#856404] uppercase tracking-wider shadow-sm border border-[#D4AF37]/30 flex items-center gap-1">
                      <Tag size={10} className="text-[#B8860B]" />
                      <span>{blog.category}</span>
                    </div>

                    <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-md text-white px-2.5 py-1 rounded-full text-[10px] font-medium flex items-center gap-1">
                      <Clock size={11} className="text-amber-400" />
                      <span>{blog.readTime}</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-[11px] text-[#6B7280]">
                        <span className="flex items-center gap-1">
                          <User size={12} className="text-[#B8860B]" />
                          {blog.author.split(" ")[0]}
                        </span>
                        <span>&bull;</span>
                        <span className="flex items-center gap-1">
                          <Eye size={12} className="text-gray-400" />
                          {blog.views || 100}+ views
                        </span>
                      </div>

                      <h3 className="font-serif text-lg font-bold text-[#111827] group-hover:text-[#B8860B] transition-colors line-clamp-2 leading-snug">
                        <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                      </h3>

                      <p className="font-sans text-xs text-[#4B5563] leading-relaxed line-clamp-3">
                        {blog.excerpt}
                      </p>
                    </div>

                    {/* Read Article Link */}
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                      <Link
                        href={`/blog/${blog.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B8860B] hover:text-[#9A7B31] uppercase tracking-wider group/link"
                      >
                        <span>Read Full Guide</span>
                        <ArrowRight size={13} className="group-hover/link:translate-x-1 transition-transform" />
                      </Link>

                      <div className="flex items-center gap-1 text-[10px] text-gray-400 font-mono">
                        <BookOpen size={12} />
                        <span>SEO Guide</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
        </div>
      </div>
    </section>
  );
};
