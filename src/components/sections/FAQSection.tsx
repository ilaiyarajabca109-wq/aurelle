"use client";

import React, { useState, useEffect } from "react";
import { ChevronDown, HelpCircle, Search, Sparkles, MessageCircle } from "lucide-react";

interface FAQItem {
  _id: string;
  type: string;
  title: string;
  content: string;
  category?: string;
  sortOrder?: number;
}

export const FAQSection: React.FC = () => {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    fetch("/api/cms?type=faq")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          setFaqs(data.data);
        }
      })
      .catch((err) => console.error("Error loading FAQs:", err))
      .finally(() => setLoading(false));
  }, []);

  const categories = ["All", ...Array.from(new Set(faqs.map((f) => f.category || "General")))];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      faq.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || (faq.category || "General") === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="faq-section" className="relative py-24 bg-[#FAF9F6] text-[#111827] overflow-hidden border-t border-[#D4AF37]/30">
      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF3E0] border border-[#D4AF37]/40 shadow-sm">
            <HelpCircle size={14} className="text-[#B8860B]" />
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#856404]">
              Frequently Asked Questions &amp; Support
            </span>
          </div>

          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-[#111827]">
            Got Questions? <span className="text-[#B8860B] italic">We Have Answers.</span>
          </h2>

          <p className="font-sans text-xs md:text-sm text-[#4B5563] leading-relaxed">
            Everything you need to know about our pristine white cabs, toll policies, driver allowances, and intra-state district travel across Tamil Nadu.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {/* Category Tabs */}
          {categories.length > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                    activeCategory === cat
                      ? "bg-[#B8860B] text-white border-[#B8860B] shadow-sm"
                      : "bg-white text-[#4B5563] border-[#E5D5B5] hover:border-[#B8860B]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {/* Search Input */}
          <div className="relative max-w-md mx-auto">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#856404]" />
            <input
              type="text"
              placeholder="Search FAQ questions (e.g. Tolls, Cancellation, Driver)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#D4AF37]/40 rounded-full pl-10 pr-4 py-2.5 text-xs text-[#111827] outline-none focus:border-[#B8860B] shadow-sm font-medium"
            />
          </div>
        </div>

        {/* Accordion FAQ Items List */}
        <div className="max-w-3xl mx-auto space-y-3">
          {loading ? (
            <div className="text-center py-10 text-xs text-gray-500 font-medium">
              Loading FAQs...
            </div>
          ) : filteredFaqs.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-[#E5D5B5] p-6 space-y-2">
              <HelpCircle size={32} className="mx-auto text-[#B8860B]/50" />
              <p className="text-xs font-bold text-[#111827]">No questions found matching your search.</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="text-xs text-[#B8860B] underline font-bold cursor-pointer"
              >
                Clear Search &amp; Filters
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq._id || index}
                  className="bg-white border-2 border-[#E5D5B5] hover:border-[#B8860B] rounded-2xl overflow-hidden transition-all duration-300 shadow-sm"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[9px] uppercase font-bold bg-[#FAF3E0] text-[#856404] px-2.5 py-1 rounded-full border border-[#D4AF37]/30 shrink-0">
                        {faq.category || "General"}
                      </span>
                      <h3 className="font-serif text-sm md:text-base font-bold text-[#111827] leading-snug">
                        {faq.title}
                      </h3>
                    </div>
                    <ChevronDown
                      size={18}
                      className={`text-[#B8860B] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs md:text-sm text-[#4B5563] leading-relaxed border-t border-[#E5D5B5]/60 bg-[#FAF9F6]">
                      <p className="whitespace-pre-line">{faq.content}</p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* WhatsApp Helpline Card */}
        <div className="max-w-xl mx-auto bg-white border border-[#D4AF37]/40 p-6 rounded-3xl text-center space-y-3 shadow-md">
          <h4 className="font-serif font-bold text-base text-[#111827]">Have more questions?</h4>
          <p className="text-xs text-[#6B7280]">
            Our 24/7 Tamil Nadu trip support desk is online on WhatsApp to answer your custom route queries.
          </p>
          <a
            href="https://wa.me/918610201546?text=Hi%20Aurelle%20Cabs%2C%20I%20have%20a%20question%20about%20booking"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-xs uppercase tracking-wider font-bold px-6 py-3 rounded-full transition-all shadow-sm cursor-pointer"
          >
            <MessageCircle size={16} /> Chat on WhatsApp (+91 8610201546)
          </a>
        </div>

      </div>
    </section>
  );
};
