"use client";

import React from "react";
import { Search, Sparkles, CheckSquare } from "lucide-react";
import { useSilkReveal } from "@/hooks/useSilkReveal";

export const BookingWorkflow: React.FC = () => {
  const containerRef = useSilkReveal<HTMLDivElement>();

  const steps = [
    {
      number: "01",
      icon: <Search size={22} className="text-[#B8860B]" />,
      title: "Select TN Districts & Fleet",
      description: "Select your pickup district, drop destination anywhere in Tamil Nadu, travel date, and preferred cab category."
    },
    {
      number: "02",
      icon: <CheckSquare size={22} className="text-[#B8860B]" />,
      title: "Review Transparent Fare",
      description: "Review detailed per-km calculations including driver allowances and FASTag highway tolls with zero hidden costs."
    },
    {
      number: "03",
      icon: <Sparkles size={22} className="text-[#B8860B]" />,
      title: "Chauffeur Dispatched",
      description: "Driver details and cab live tracking link are sent 2 hours before pickup. Board your ride and pay driver directly."
    }
  ];

  return (
    <section
      ref={containerRef}
      id="booking-workflow"
      className="relative py-24 md:py-32 bg-[#FAFAF9] text-[#111827] overflow-hidden border-t border-[#D4AF37]/20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="silk-item inline-block text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-[#856404] bg-[#FAF3E0] px-3.5 py-1 rounded-full border border-[#D4AF37]/30 mb-3">
            Simple 3-Step Booking
          </span>
          <h2 className="silk-item font-serif text-3xl md:text-5xl tracking-tight leading-none text-[#111827] font-semibold">
            How Aurelle Works
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-[52px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-transparent via-[#B8860B]/40 to-transparent z-0 pointer-events-none" />

          {steps.map((step, idx) => (
            <div
              key={idx}
              className="silk-item relative flex flex-col items-center text-center z-10 group"
            >
              {/* Step indicator circle */}
              <div className="w-16 h-16 rounded-full bg-white border-2 border-[#B8860B] flex items-center justify-center text-[#B8860B] mb-6 relative transition-all duration-500 group-hover:scale-110 shadow-lg shadow-amber-900/10">
                <span className="absolute -top-3 -right-3 text-[9px] font-mono tracking-wider text-[#856404] bg-[#FAF3E0] px-2 py-0.5 rounded border border-[#D4AF37]/30 font-bold">
                  {step.number}
                </span>
                {step.icon}
              </div>

              {/* Step Title & description */}
              <div className="space-y-3 max-w-sm">
                <h3 className="font-serif text-xl font-bold text-[#111827]">
                  {step.title}
                </h3>
                <p className="font-sans text-xs text-[#4B5563] leading-relaxed font-medium">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
