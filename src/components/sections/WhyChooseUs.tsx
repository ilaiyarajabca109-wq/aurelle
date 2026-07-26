"use client";

import React, { useState } from "react";
import { Coins, Flame, ChevronRight, Check } from "lucide-react";
import { useSilkReveal } from "@/hooks/useSilkReveal";

const RATES = {
  Hatchback: { perKm: 13, batta: 300 },
  Sedan: { perKm: 14, batta: 400 },
  SUV: { perKm: 18, batta: 400 },
  Premium: { perKm: 24, batta: 500 },
};

export const WhyChooseUs: React.FC = () => {
  const containerRef = useSilkReveal<HTMLDivElement>();
  const [distance, setDistance] = useState<number>(300);
  const [vehicleClass, setVehicleClass] = useState<keyof typeof RATES>("Sedan");

  const activeRates = RATES[vehicleClass];

  // Aurelle Calculations (One-Way)
  const oneWayDistance = distance;
  const aurelleBase = oneWayDistance * activeRates.perKm;
  const aurelleBatta = activeRates.batta;
  const aurelleToll = Math.floor(oneWayDistance * 1.5);
  const aurelleTotal = aurelleBase + aurelleBatta + aurelleToll;

  // Traditional Calculations (Round-Trip charged even for one-way drop)
  const roundTripDistance = distance * 2;
  const traditionalBase = roundTripDistance * activeRates.perKm;
  const traditionalBatta = activeRates.batta * 2;
  const traditionalToll = Math.floor(oneWayDistance * 1.5) * 2;
  const traditionalTotal = traditionalBase + traditionalBatta + traditionalToll;

  const savings = traditionalTotal - aurelleTotal;
  const savingsPct = Math.round((savings / traditionalTotal) * 100);

  return (
    <section
      ref={containerRef}
      id="why-choose-us"
      className="relative py-24 md:py-32 bg-[#FFFDF9] text-[#111827] overflow-hidden border-t border-[#D4AF37]/20"
    >
      {/* Subtle Gold Radial Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#D4AF37]/10 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="silk-item inline-block text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-[#856404] bg-[#FAF3E0] px-3.5 py-1.5 rounded-full border border-[#D4AF37]/30 mb-4">
            Intra-Tamil Nadu One-Way Value
          </span>
          <h2 className="silk-item font-serif text-3xl md:text-5xl lg:text-6xl tracking-tight leading-none mb-6 text-[#111827] font-semibold">
            Why Pay Double for Empty District Returns?
          </h2>
          <p className="silk-item font-sans text-xs md:text-sm text-[#4B5563] leading-relaxed max-w-xl mx-auto font-medium">
            Local travel agencies in Tamil Nadu charge 2x distance fees when you drop off at another district. Aurelle Cabs eliminates return tariffs so you pay strictly for your route.
          </p>
        </div>

        {/* Core Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Savings Simulator */}
          <div className="silk-item lg:col-span-7 bg-white border border-[#D4AF37]/30 p-6 md:p-8 rounded-3xl shadow-xl shadow-amber-900/5">
            <h3 className="text-lg font-serif font-semibold text-[#111827] mb-6 flex items-center gap-2">
              <Coins size={18} className="text-[#B8860B]" /> Tamil Nadu One-Way Savings Simulator
            </h3>

            <div className="space-y-6">
              {/* Vehicle Select */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#856404]">
                  Select Vehicle Category
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {(Object.keys(RATES) as Array<keyof typeof RATES>).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setVehicleClass(type)}
                      className={`py-3 rounded-xl border text-xs font-bold transition-all duration-300 ${
                        vehicleClass === type
                          ? "bg-[#B8860B] text-white border-[#B8860B] shadow-sm"
                          : "bg-[#FAF9F6] border-[#E5D5B5] text-[#4B5563] hover:border-[#B8860B]"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Distance Slider */}
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-baseline">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#856404]">
                    One-Way District Travel Distance
                  </label>
                  <span className="font-mono text-lg font-bold text-[#B8860B]">
                    {distance} <span className="text-xs text-[#6B7280] font-normal">km</span>
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="700"
                  step="10"
                  value={distance}
                  onChange={(e) => setDistance(Number(e.target.value))}
                  className="w-full h-1.5 bg-[#E5D5B5] rounded-lg appearance-none cursor-pointer accent-[#B8860B]"
                />
                <div className="flex justify-between text-[10px] text-[#6B7280] font-semibold font-mono">
                  <span>50 km</span>
                  <span>375 km</span>
                  <span>700 km</span>
                </div>
              </div>

              {/* Graphical Comparison Bars */}
              <div className="space-y-4 pt-4 border-t border-[#E5D5B5]">
                {/* Traditional Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#6B7280]">Traditional Operators (Round-Trip Charged)</span>
                    <span className="font-mono font-bold text-red-600">₹{traditionalTotal.toLocaleString()}</span>
                  </div>
                  <div className="w-full h-3 bg-[#F3F4F6] rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 transition-all duration-500" style={{ width: "100%" }} />
                  </div>
                  <span className="text-[9px] text-red-600/70 uppercase tracking-widest font-semibold block">Charged: {roundTripDistance} km + Driver Allowance 2x</span>
                </div>

                {/* Aurelle Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#B8860B]">Aurelle Tamil Nadu One-Way Fare</span>
                    <span className="font-mono font-bold text-[#B8860B]">₹{aurelleTotal.toLocaleString()}</span>
                  </div>
                  <div className="w-full h-3 bg-[#FAF3E0] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#B8860B] transition-all duration-500"
                      style={{ width: `${(aurelleTotal / traditionalTotal) * 100}%` }}
                    />
                  </div>
                  <span className="text-[9px] text-[#856404] uppercase tracking-widest font-semibold block">Charged: {oneWayDistance} km only</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Key Benefits and Savings highlight */}
          <div className="silk-item lg:col-span-5 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 mb-6 self-start">
              <span className="text-emerald-700 font-bold"><Flame size={12} /></span>
              <span className="text-[9px] uppercase font-bold tracking-widest text-emerald-800">Save up to {savingsPct}% per trip</span>
            </div>

            <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-4 text-[#111827]">
              Keep ₹{savings.toLocaleString()} in your pocket.
            </h3>
            
            <p className="font-sans text-xs md:text-sm text-[#4B5563] leading-relaxed mb-6">
              Why pay for driver return days between Chennai, Madurai, Trichy or Coimbatore? Our route matching algorithm ensures you only pay for the exact kilometers you travel within Tamil Nadu.
            </p>

            <ul className="space-y-3.5 mb-8">
              {[
                "Strictly One-Way pricing across all 38 TN districts",
                "Includes transparent per-km billing with zero hidden fees",
                "FASTag prepaid highway toll integration",
                "Instant digital invoice issued directly to your mobile",
              ].map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-xs text-[#374151] font-medium">
                  <div className="w-4.5 h-4.5 rounded-full bg-[#FAF3E0] flex items-center justify-center text-[#B8860B] border border-[#D4AF37]/30 flex-shrink-0 mt-0.5">
                    <Check size={10} />
                  </div>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <a
              href="#booking-widget"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-bold text-[#B8860B] hover:text-[#9A7B31] transition-colors"
            >
              <span>Estimate your TN Route Tariff</span>
              <ChevronRight size={14} />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
