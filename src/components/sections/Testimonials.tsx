"use client";

import React from "react";
import { Star } from "lucide-react";
import { useSilkReveal } from "@/hooks/useSilkReveal";

interface ReviewCardProps {
  quote: string;
  author: string;
  location: string;
  offset?: boolean;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ quote, author, location, offset }) => {
  return (
    <div
      className={`silk-item bg-white border border-[#E5D5B5] rounded-3xl p-8 relative flex flex-col justify-between shadow-md shadow-amber-900/5 hover:border-[#B8860B] transition-all duration-300 ${
        offset ? "md:translate-y-8" : ""
      }`}
    >
      {/* Big decorative quotation mark */}
      <span className="absolute right-6 top-3 font-serif text-[90px] leading-none text-[#D4AF37]/15 select-none pointer-events-none">
        &ldquo;
      </span>

      <div className="space-y-4">
        {/* Rating */}
        <div className="flex gap-1 text-[#B8860B]">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} className="fill-[#B8860B]" />
          ))}
        </div>

        {/* Quote */}
        <p className="font-serif text-base text-[#374151] leading-relaxed italic font-medium">
          &ldquo;{quote}&rdquo;
        </p>
      </div>

      {/* Author details */}
      <div className="mt-8 border-t border-[#E5D5B5] pt-4">
        <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-[#111827]">
          {author}
        </h4>
        <p className="font-sans text-[10px] text-[#856404] uppercase tracking-widest mt-0.5 font-bold">
          {location}
        </p>
      </div>
    </div>
  );
};

export const Testimonials: React.FC = () => {
  const revealRef = useSilkReveal<HTMLDivElement>();

  const reviews = [
    {
      quote: "Booked a one-way drop taxi from Chennai to Madurai. Local travel agents demanded return charges for 920 km, but Aurelle charged strictly for 460 km. Saved over ₹5,200! The driver was extremely courteous and the sedan was spotless.",
      author: "Karthik Subramanian",
      location: "Chennai, Tamil Nadu",
    },
    {
      quote: "We reserved an Innova Crysta for our family getaway from Coimbatore to Ooty. Superior hill climb performance, patient driver, and zero hidden toll surcharges. Best outstation taxi service in Tamil Nadu!",
      author: "Dr. Ananya Sundaram",
      location: "Coimbatore, Tamil Nadu",
      offset: true,
    },
    {
      quote: "Regularly travel between Trichy, Salem, and Thanjavur for industrial visits. Aurelle Cabs has been a game-changer. Instant SMS invoices, verified chauffeurs, and excellent 24/7 support.",
      author: "S. Rajesh Kumar",
      location: "Tiruchirappalli, Tamil Nadu",
    },
  ];

  return (
    <section
      ref={revealRef}
      id="testimonials"
      className="relative w-full py-24 md:py-36 bg-[#FFFDF9] text-[#111827] overflow-hidden border-t border-[#D4AF37]/20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 text-center max-w-xl mx-auto space-y-4">
          <span className="silk-item inline-block text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-[#856404] bg-[#FAF3E0] px-3.5 py-1 rounded-full border border-[#D4AF37]/30">
            Tamil Nadu Rider Reviews
          </span>
          <h2 className="silk-item font-serif text-4xl md:text-5xl tracking-tight font-semibold text-[#111827]">
            Trusted Across All 38 Districts
          </h2>

          {/* Social Proof */}
          <div className="silk-item flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            {/* Avatar Stack */}
            <div className="flex -space-x-3">
              <span className="w-8 h-8 rounded-full border-2 border-white bg-[#FAF3E0] flex items-center justify-center text-[10px] text-[#B8860B] font-bold uppercase shadow-sm">
                KS
              </span>
              <span className="w-8 h-8 rounded-full border-2 border-white bg-[#B8860B] flex items-center justify-center text-[10px] text-white font-bold uppercase shadow-sm">
                AS
              </span>
              <span className="w-8 h-8 rounded-full border-2 border-white bg-[#FAF3E0] flex items-center justify-center text-[10px] text-[#856404] font-bold uppercase shadow-sm">
                RK
              </span>
            </div>
            <div className="text-center sm:text-left font-sans text-xs text-[#4B5563] tracking-wider font-semibold">
              <span className="font-bold text-[#111827]">4.9 / 5</span> Rating &bull;{" "}
              <span className="font-bold text-[#B8860B]">25,000+</span> Verified TN Journeys
            </div>
          </div>
        </div>

        {/* 3-Column Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10">
          {reviews.map((rev, idx) => (
            <ReviewCard
              key={`rev-${idx}`}
              quote={rev.quote}
              author={rev.author}
              location={rev.location}
              offset={rev.offset}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
