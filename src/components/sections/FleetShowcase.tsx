"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useBooking } from "@/context/BookingContext";
import { Vehicle } from "@/data/fleet";
import { Users, Briefcase, CheckCircle2, ChevronLeft, ChevronRight, ShieldCheck, Car, Sparkles, Award, ArrowRight, Zap, Star } from "lucide-react";

export const FleetShowcase: React.FC = () => {
  const { setSelectedVehicleId, setBookingDrawerOpen, calculateTariff, pickupCity, dropCity, fleetList } = useBooking();
  const [activeIndex, setActiveIndex] = useState(Math.min(1, fleetList.length - 1));

  const activeVehicle: Vehicle = fleetList[activeIndex] || fleetList[0];

  const goNext = () => setActiveIndex((prev) => (prev + 1) % fleetList.length);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + fleetList.length) % fleetList.length);

  if (!fleetList.length) return null;

  const handleSelectVehicle = () => {
    setSelectedVehicleId(activeVehicle.id);
    if (pickupCity && dropCity && pickupCity !== dropCity) {
      calculateTariff();
      setBookingDrawerOpen(true);
    } else {
      const element = document.getElementById("booking-widget");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const tierColors: Record<string, { accent: string; bg: string; glow: string }> = {
    "hatchback-tier": { accent: "#7C8B6F", bg: "#F4F6F2", glow: "rgba(124, 139, 111, 0.08)" },
    "sedan-tier": { accent: "#B8860B", bg: "#FBF8F1", glow: "rgba(184, 134, 11, 0.08)" },
    "suv-tier": { accent: "#4A6FA5", bg: "#F2F5FA", glow: "rgba(74, 111, 165, 0.08)" },
    "premium-tier": { accent: "#1A1A2E", bg: "#F5F4F7", glow: "rgba(26, 26, 46, 0.06)" },
  };

  const currentTier = tierColors[activeVehicle.id] || tierColors["sedan-tier"];

  return (
    <section id="fleet-showcase" className="relative w-full overflow-hidden" style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #F8F7F4 50%, #FFFFFF 100%)" }}>
      {/* Subtle decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px" style={{ background: "linear-gradient(90deg, transparent 10%, #E5D5B5 50%, transparent 90%)" }} />
      <div className="absolute bottom-0 left-0 w-full h-px" style={{ background: "linear-gradient(90deg, transparent 10%, #E5D5B5 50%, transparent 90%)" }} />
      <div className="absolute top-20 right-0 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, ${currentTier.glow} 0%, transparent 70%)`, transition: "all 0.8s ease" }} />
      <div className="absolute bottom-20 left-0 w-[300px] h-[300px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(184, 134, 11, 0.03) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-5 md:px-10 py-24 md:py-32 relative z-10">

        {/* ─── Section Header ─── */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-[#E5D5B5] bg-white/80 backdrop-blur-sm mb-6" style={{ boxShadow: "0 1px 8px rgba(184, 134, 11, 0.06)" }}>
            <div className="w-1.5 h-1.5 rounded-full bg-[#B8860B] animate-pulse" />
            <span className="text-[10px] uppercase font-semibold tracking-[0.25em] text-[#8B7355]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
              Curated White Fleet
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-[#B8860B] animate-pulse" />
          </div>

          <h2 className="font-serif text-3xl md:text-[2.75rem] leading-[1.15] font-bold text-[#1A1A2E] tracking-tight mb-4">
            Choose Your
            <br />
            <span style={{ color: currentTier.accent, transition: "color 0.5s ease" }}>White Cab Class</span>
          </h2>

          <p className="text-sm md:text-[15px] text-[#6B7280] leading-relaxed max-w-lg mx-auto" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
            Every vehicle is pristine white, meticulously sanitized, and paired with a verified chauffeur.
          </p>
        </div>



        {/* ─── Main Vehicle Display ─── */}
        <div
          className="rounded-[24px] overflow-hidden"
          style={{
            background: "white",
            border: "1px solid #EDE8E0",
            boxShadow: "0 4px 40px rgba(0,0,0,0.04), 0 1px 3px rgba(0,0,0,0.02)",
            transition: "all 0.5s ease",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* ─── Left: Image Panel ─── */}
            <div className="relative" style={{ background: currentTier.bg, transition: "background 0.5s ease" }}>
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px] lg:min-h-[560px] overflow-hidden">
                <Image
                  src={activeVehicle.images[0]}
                  alt={activeVehicle.name}
                  fill
                  priority
                  unoptimized
                  className="object-cover transition-transform duration-[1.2s] ease-out hover:scale-105"
                />

                {/* Soft gradient overlay at bottom */}
                <div className="absolute inset-x-0 bottom-0 h-32" style={{ background: `linear-gradient(to top, ${currentTier.bg}, transparent)` }} />

                {/* Top left: Category pill */}
                <div
                  className="absolute top-5 left-5 flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-xl"
                  style={{ background: "rgba(255,255,255,0.88)", border: "1px solid rgba(255,255,255,0.5)", boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }}
                >
                  <Car size={13} style={{ color: currentTier.accent }} />
                  <span className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: currentTier.accent, fontFamily: "'Inter', system-ui, sans-serif" }}>
                    {activeVehicle.color}
                  </span>
                </div>

                {/* ─── Left / Right Arrow Navigation ─── */}
                <button
                  onClick={goPrev}
                  aria-label="Previous vehicle"
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-xl cursor-pointer transition-all duration-300 hover:scale-110 group"
                  style={{ background: "rgba(255,255,255,0.85)", border: "1px solid rgba(255,255,255,0.6)", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                >
                  <ChevronLeft size={18} className="text-[#374151] group-hover:text-[#111] transition-colors" />
                </button>
                <button
                  onClick={goNext}
                  aria-label="Next vehicle"
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-xl cursor-pointer transition-all duration-300 hover:scale-110 group"
                  style={{ background: "rgba(255,255,255,0.85)", border: "1px solid rgba(255,255,255,0.6)", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
                >
                  <ChevronRight size={18} className="text-[#374151] group-hover:text-[#111] transition-colors" />
                </button>

                {/* Bottom left: Quick stats row */}
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div className="flex gap-2">
                    {[
                      { icon: <Users size={13} />, label: `${activeVehicle.seatingCapacity} Seats` },
                      { icon: <Briefcase size={13} />, label: `${activeVehicle.baggageCapacity} Bags` },
                      { icon: <ShieldCheck size={13} />, label: "Verified" },
                    ].map((stat, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg backdrop-blur-xl"
                        style={{ background: "rgba(255,255,255,0.85)", border: "1px solid rgba(255,255,255,0.5)", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
                      >
                        <span style={{ color: currentTier.accent }}>{stat.icon}</span>
                        <span className="text-[10px] font-semibold text-[#374151]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
                          {stat.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Dot indicators */}
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-xl" style={{ background: "rgba(255,255,255,0.85)", border: "1px solid rgba(255,255,255,0.5)" }}>
                    {fleetList.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveIndex(i)}
                        aria-label={`Select ${fleetList[i].category}`}
                        className="cursor-pointer transition-all duration-300"
                        style={{
                          width: i === activeIndex ? 18 : 6,
                          height: 6,
                          borderRadius: 99,
                          background: i === activeIndex ? currentTier.accent : "#CBD5E1",
                          transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ─── Right: Details Panel ─── */}
            <div className="p-8 md:p-10 lg:p-12 flex flex-col justify-center space-y-7">

              {/* Title Block */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span
                    className="text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-md"
                    style={{ color: currentTier.accent, background: currentTier.bg, border: `1px solid ${currentTier.accent}22`, fontFamily: "'Inter', system-ui, sans-serif" }}
                  >
                    {activeVehicle.category} Class
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
                    <Star size={10} className="fill-amber-400 text-amber-400" /> Top Rated
                  </span>
                </div>

                <h3 className="font-serif text-2xl md:text-[2rem] font-bold text-[#1A1A2E] tracking-tight leading-tight">
                  {activeVehicle.name}
                </h3>

                <p className="font-serif italic text-sm" style={{ color: currentTier.accent }}>
                  &ldquo;{activeVehicle.tagline}&rdquo;
                </p>
              </div>

              {/* Description */}
              <p className="text-[13px] text-[#6B7280] leading-[1.75]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
                {activeVehicle.description}
              </p>

              {/* ─── Pricing Grid ─── */}
              <div
                className="grid grid-cols-3 gap-0 rounded-2xl overflow-hidden"
                style={{ border: "1px solid #EDE8E0" }}
              >
                {[
                  { label: "Per Kilometer", value: `₹${activeVehicle.ratePerKm}`, unit: "/km", highlight: true },
                  { label: "Driver Batta", value: `₹${activeVehicle.driverBattaPerDay}`, unit: "/day", highlight: false },
                  { label: "Min Distance", value: `${activeVehicle.minKmPerDay}`, unit: "km/day", highlight: false },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="text-center py-5 px-3"
                    style={{
                      background: item.highlight ? currentTier.bg : "#FAFAF9",
                      borderRight: i < 2 ? "1px solid #EDE8E0" : "none",
                    }}
                  >
                    <span className="block text-[9px] uppercase tracking-[0.2em] font-semibold text-[#9CA3AF] mb-2" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
                      {item.label}
                    </span>
                    <span className="font-serif text-xl md:text-2xl font-bold" style={{ color: item.highlight ? currentTier.accent : "#1A1A2E" }}>
                      {item.value}
                    </span>
                    <span className="text-[10px] text-[#9CA3AF] font-medium ml-0.5" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
                      {item.unit}
                    </span>
                  </div>
                ))}
              </div>

              {/* ─── Features ─── */}
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#9CA3AF] block" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
                  Included Amenities
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeVehicle.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium text-[#4B5563]"
                      style={{
                        background: "#F9F8F5",
                        border: "1px solid #EDE8E0",
                        fontFamily: "'Inter', system-ui, sans-serif",
                      }}
                    >
                      <CheckCircle2 size={12} style={{ color: currentTier.accent }} className="shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ─── CTA Button ─── */}
              <button
                onClick={() => handleSelectVehicle()}
                className="group w-full flex items-center justify-center gap-3 py-4 rounded-xl text-white text-xs uppercase tracking-[0.2em] font-bold cursor-pointer transition-all duration-300"
                style={{
                  background: currentTier.accent,
                  boxShadow: `0 8px 24px ${currentTier.accent}30`,
                  fontFamily: "'Inter', system-ui, sans-serif",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 12px 32px ${currentTier.accent}40`; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = `0 8px 24px ${currentTier.accent}30`; }}
              >
                <span>Select {activeVehicle.category} &amp; Book</span>
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              {/* Trust note */}
              <div className="flex items-center justify-center gap-4 pt-1">
                {["No hidden fees", "Free cancellation", "24/7 support"].map((text, i) => (
                  <span key={i} className="flex items-center gap-1 text-[10px] text-[#9CA3AF] font-medium" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
                    <Zap size={9} style={{ color: currentTier.accent }} />
                    {text}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
};
