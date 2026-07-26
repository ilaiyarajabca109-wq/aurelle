"use client";

import React from "react";
import { ArrowRight, Map, Clock, ShieldCheck, ChevronRight } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { POPULAR_ROUTES } from "@/data/fleet";
import { useSilkReveal } from "@/hooks/useSilkReveal";

export const PopularRoutes: React.FC = () => {
  const containerRef = useSilkReveal<HTMLDivElement>();
  const { setPickupCity, setDropCity, setBookingDrawerOpen, calculateTariff } = useBooking();

  const handleSelectRoute = (from: string, to: string) => {
    setPickupCity(from);
    setDropCity(to);
    
    setTimeout(() => {
      calculateTariff();
      setBookingDrawerOpen(true);
    }, 100);
  };

  return (
    <section
      ref={containerRef}
      id="popular-routes"
      className="relative py-24 md:py-32 bg-[#FAFAF9] text-[#111827] overflow-hidden border-t border-[#D4AF37]/20"
    >
      {/* Decorative background grid pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#C5A059_0.7px,transparent_0.7px)] [background-size:20px_20px] opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20">
          <div className="max-w-xl">
            <span className="silk-item inline-block text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-[#856404] bg-[#FAF3E0] px-3.5 py-1 rounded-full border border-[#D4AF37]/30 mb-3">
              Fixed-Fare TN Outstation Routes
            </span>
            <h2 className="silk-item font-serif text-3xl md:text-5xl tracking-tight leading-none text-[#111827] font-semibold">
              Popular Highway Connections
            </h2>
          </div>
          <p className="silk-item font-sans text-xs md:text-sm text-[#4B5563] max-w-sm leading-relaxed mt-4 md:mt-0 font-medium">
            Pre-computed, highly frequented district routes across Tamil Nadu highways with flat-rate per-km tariffs and instant dispatch.
          </p>
        </div>

        {/* Route Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {POPULAR_ROUTES.map((route) => {
            // Calculate starting estimate (using Sedan rate per km: ₹14 + Bata ₹400 + Toll ₹1.5/km)
            const baseFare = route.distanceKm * 14;
            const toll = Math.floor(route.distanceKm * 1.5);
            const total = baseFare + 400 + toll;

            return (
              <div
                key={route.id}
                className="silk-item group bg-white border border-[#E5D5B5] hover:border-[#B8860B] rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-amber-900/10 hover:-translate-y-1"
              >
                <div>
                  {/* Route Header */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[9px] uppercase tracking-wider font-bold text-[#856404] bg-[#FAF3E0] border border-[#D4AF37]/30 px-2.5 py-1 rounded-md">
                      {route.popularFor}
                    </span>
                  </div>

                  {/* Route Cities */}
                  <div className="flex items-center gap-2 mb-6 text-sm font-serif font-bold text-[#111827] group-hover:text-[#B8860B] transition-colors">
                    <span className="line-clamp-1">{route.from}</span>
                    <ArrowRight size={14} className="text-[#B8860B] group-hover:translate-x-1 transition-transform flex-shrink-0" />
                    <span className="line-clamp-1">{route.to}</span>
                  </div>

                  {/* Route details specs */}
                  <div className="space-y-3 mb-6 text-xs text-[#6B7280] font-medium border-b border-[#E5D5B5] pb-5">
                    <div className="flex items-center gap-2.5">
                      <Map size={13} className="text-[#B8860B]" />
                      <span>Approx. {route.distanceKm} Kilometers</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock size={13} className="text-[#B8860B]" />
                      <span>{route.approxDuration} via Highway</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck size={13} className="text-[#B8860B]" />
                      <span>All Inclusive (Tolls Estimated)</span>
                    </div>
                  </div>
                </div>

                {/* Fare & CTA */}
                <div>
                  <div className="flex justify-between items-baseline mb-4">
                    <span className="text-[9px] uppercase tracking-widest text-[#856404] block font-bold">Sedan Est. Fare</span>
                    <span className="font-serif text-lg font-bold text-[#111827]">
                      ₹{Math.round(total / 10) * 10}*
                    </span>
                  </div>

                  <button
                    onClick={() => handleSelectRoute(route.from, route.to)}
                    className="w-full bg-[#FAF9F6] hover:bg-[#B8860B] border border-[#D4AF37]/40 hover:border-[#B8860B] text-[#B8860B] hover:text-white font-sans text-[10px] uppercase tracking-widest font-bold py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-1 group shadow-sm cursor-pointer"
                  >
                    <span>Instant TN Booking</span>
                    <ChevronRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Note */}
        <div className="mt-12 text-center text-[10px] text-[#6B7280] font-semibold uppercase tracking-widest">
          *Estimates are calculated based on Sedan category tariffs within Tamil Nadu. Final tariff varies depending on exact drop location and vehicle class selected.
        </div>
      </div>
    </section>
  );
};
