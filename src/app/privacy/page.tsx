"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Shield, FileText } from "lucide-react";

export default function PrivacyPage() {
  const [content, setContent] = useState<string>("");
  const [title, setTitle] = useState<string>("Privacy Policy");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/cms?type=privacy_policy")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setTitle(data.data[0].title || "Privacy Policy");
          setContent(data.data[0].content);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors">
            <ArrowLeft size={16} /> Return to Aurelle Cabs
          </Link>
          <div className="flex items-center gap-2 text-white font-serif font-bold text-base">
            <Shield className="text-amber-400" size={18} /> Privacy Center
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-6 py-12 space-y-6">
        <div className="space-y-2 border-b border-slate-800 pb-6">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
            Official Legal Document
          </span>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-white">{title}</h1>
          <p className="text-xs text-slate-400">Last updated and effective for all Aurelle Cabs bookings.</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-4">
          {loading ? (
            <div className="py-12 text-center text-slate-500 text-xs animate-pulse">Loading latest privacy terms...</div>
          ) : (
            <div className="text-sm text-slate-300 leading-relaxed font-sans whitespace-pre-wrap">
              {content || "Our Privacy Policy ensures all rider information is handled with maximum security."}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
