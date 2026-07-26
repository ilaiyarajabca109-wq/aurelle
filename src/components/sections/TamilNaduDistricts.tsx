"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TN_DISTRICTS_DATA, DistrictInfo, REGIONS_LIST } from "@/data/districts";
import { useBooking } from "@/context/BookingContext";
import { MapPin, Search, ShieldCheck, Sparkles, Navigation, X, Compass, Car, Landmark, BookOpen, ChevronRight, CheckCircle2 } from "lucide-react";
import { useSilkReveal } from "@/hooks/useSilkReveal";

export const TamilNaduDistricts: React.FC = () => {
  const containerRef = useSilkReveal<HTMLDivElement>();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All 38 Districts");
  const [districtsList, setDistrictsList] = useState<DistrictInfo[]>(TN_DISTRICTS_DATA);

  const { setPickupCity, setDropCity, calculateTariff } = useBooking();

  // Fetch live districts from MongoDB API
  useEffect(() => {
    fetch("/api/districts")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setDistrictsList(data.data);
        }
      })
      .catch(() => {});
  }, []);

  const filteredDistricts = districtsList.filter((district) => {
    const matchesSearch =
      district.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (district.landmarkName && district.landmarkName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (district.famousFor && district.famousFor.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (district.popularPlaces &&
        district.popularPlaces.some((p: any) => {
          const name = typeof p === "string" ? p : p.name;
          return name.toLowerCase().includes(searchTerm.toLowerCase());
        }));

    const matchesRegion =
      selectedRegion === "All 38 Districts" || district.region === selectedRegion;

    return matchesSearch && matchesRegion;
  });

  const handleBookTaxi = (e: React.MouseEvent, districtName: string) => {
    e.preventDefault();
    e.stopPropagation(); // Stop navigation to blog when clicking Book Taxi
    setPickupCity("Chennai");
    setDropCity(districtName);
    calculateTariff();

    const widget = document.getElementById("booking-widget");
    if (widget) {
      widget.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={containerRef}
      id="tamil-nadu-districts"
      className="relative py-24 md:py-32 bg-[#FAFAF9] text-[#111827] overflow-hidden border-t border-[#D4AF37]/25"
    >
      {/* Subtle background luxury pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#C5A059_0.75px,transparent_0.75px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="silk-item inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF3E0] border border-[#D4AF37]/40 mb-4 shadow-sm">
            <Sparkles size={14} className="text-[#B8860B]" />
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#856404]">
              38 Districts &bull; Travel Blogs &amp; Iconic Temple Landmarks
            </span>
          </div>

          <h2 className="silk-item font-serif text-3xl md:text-5xl lg:text-6xl tracking-tight text-[#111827] mb-4 font-semibold">
            All 38 Districts <span className="text-[#B8860B] italic">&amp; Popular Landmarks.</span>
          </h2>

          <p className="silk-item font-sans text-xs md:text-sm text-[#4B5563] leading-relaxed max-w-2xl mx-auto">
            Click any district card container to open its detailed travel blog, explore popular places, and book pristine white outstation cabs with transparent per-km billing.
          </p>

          {/* Quick Notice Banner */}
          <div className="silk-item mt-6 inline-flex items-center gap-3 px-5 py-2 rounded-2xl bg-white border border-[#D4AF37]/30 shadow-sm text-xs font-medium text-[#111827]">
            <ShieldCheck size={16} className="text-[#B8860B]" />
            <span>Click Card for District Travel Blog &bull; Verified White Cabs &bull; 100% TN Coverage</span>
          </div>
        </div>

        {/* Controls: Region Filter Pills & Search */}
        <div className="silk-item space-y-6">
          {/* Region Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start md:justify-center">
            {REGIONS_LIST.map((reg) => (
              <button
                key={reg}
                onClick={() => setSelectedRegion(reg)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 cursor-pointer ${
                  selectedRegion === reg
                    ? "bg-[#B8860B] text-white shadow-md shadow-[#B8860B]/20"
                    : "bg-white text-[#4B5563] border border-[#E5D5B5] hover:border-[#B8860B] hover:text-[#111827]"
                }`}
              >
                {reg}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="max-w-md mx-auto relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#856404]" />
            <input
              type="text"
              placeholder="Search Tiruvannamalai, Temple, Madurai, Beach, Ooty..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-[#D4AF37]/35 rounded-full pl-11 pr-4 py-3 text-xs text-[#111827] placeholder-[#6B7280] outline-none focus:border-[#B8860B] focus:ring-2 focus:ring-[#B8860B]/20 transition-all shadow-sm font-medium"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111827]"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* 38 District Grid with Rich Container Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDistricts.map((district) => {
            const districtSlug = district.id || district.name.toLowerCase().replace(/[^a-z0-9]/g, "");

            return (
              <Link
                key={district.id || district.name}
                href={`/district/${districtSlug}`}
                className="silk-item group bg-white border-2 border-[#E5D5B5] hover:border-[#B8860B] rounded-3xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-2xl flex flex-col justify-between cursor-pointer"
              >
                {/* Card Header Image */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={district.heroImage}
                    alt={district.landmarkName || district.name}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-108 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

                  {/* Region Tag */}
                  <div className="absolute top-3 left-3 flex items-center gap-1 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[9px] font-bold text-[#856404] uppercase tracking-wider border border-[#D4AF37]/30 shadow-sm">
                    <MapPin size={10} className="text-[#B8860B]" />
                    <span>{district.region}</span>
                  </div>

                  {/* White Cab Badge */}
                  <div className="absolute top-3 right-3 bg-[#FAF3E0]/95 backdrop-blur-md text-[#856404] px-2.5 py-1 rounded-full text-[8.5px] font-bold uppercase tracking-wider border border-[#D4AF37]/40 flex items-center gap-1 shadow-sm">
                    <Car size={10} className="text-[#B8860B]" /> Cab Ready
                  </div>

                  {/* District Name & Landmark Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 text-white space-y-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-xl font-bold tracking-tight leading-tight group-hover:text-amber-300 transition-colors">
                        {district.name}
                      </h3>
                      <span className="text-[10px] text-amber-200 font-bold flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        Blog <ChevronRight size={12} />
                      </span>
                    </div>

                    {/* Explicit Landmark Badge */}
                    {district.landmarkName && (
                      <div className="inline-flex items-center gap-1 bg-[#B8860B]/90 text-white px-2.5 py-0.5 rounded-md text-[9px] font-semibold tracking-wide backdrop-blur-sm line-clamp-1">
                        <Landmark size={10} className="shrink-0" />
                        <span className="truncate">{district.landmarkName}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Body: Popular Places & Highlights */}
                <div className="p-4 flex-1 flex flex-col justify-between bg-white space-y-4">
                  <div>
                    <span className="text-[9px] uppercase tracking-widest font-bold text-[#856404] block mb-2 flex items-center gap-1">
                      <Compass size={11} className="text-[#B8860B]" /> Popular Places in {district.name}:
                    </span>

                    {/* Popular Places Chips */}
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {(district.popularPlaces || []).slice(0, 4).map((place: any, i: number) => (
                        <span
                          key={i}
                          className="text-[9.5px] bg-[#FAF6ED] text-[#374151] border border-[#E5D5B5] px-2.5 py-1 rounded-full font-medium"
                        >
                          {typeof place === "string" ? place : place.name}
                        </span>
                      ))}
                      {(district.popularPlaces || []).length > 4 && (
                        <span className="text-[9.5px] bg-[#B8860B]/10 text-[#856404] border border-[#D4AF37]/40 px-2 py-0.5 rounded-full font-semibold">
                          +{(district.popularPlaces || []).length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-3 border-t border-[#E5D5B5]/70 flex items-center gap-2">
                    <span className="flex-1 bg-[#FAF6ED] group-hover:bg-[#FAF3E0] text-[#856404] border border-[#E5D5B5] group-hover:border-[#B8860B] font-sans text-[10px] uppercase tracking-wider font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-1 shadow-sm">
                      <BookOpen size={12} className="text-[#B8860B]" />
                      <span>Read Blog</span>
                    </span>

                    <button
                      onClick={(e) => handleBookTaxi(e, district.name)}
                      className="flex-1 bg-[#B8860B] hover:bg-[#9A7B31] text-white font-sans text-[10px] uppercase tracking-wider font-bold py-2.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-1 cursor-pointer"
                      title={`Book White Cab to ${district.name}`}
                    >
                      <Car size={12} />
                      <span>Book Taxi</span>
                    </button>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {filteredDistricts.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#E5D5B5] max-w-lg mx-auto p-8 shadow-sm">
            <Compass size={32} className="mx-auto text-[#B8860B] mb-3 opacity-60" />
            <h4 className="font-serif text-base font-bold text-[#111827] mb-1">
              No district matching &ldquo;{searchTerm}&rdquo;
            </h4>
            <p className="text-xs text-[#6B7280]">All 38 districts of Tamil Nadu are 100% covered by Aurelle Cabs.</p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedRegion("All 38 Districts");
              }}
              className="mt-4 text-xs font-bold text-[#B8860B] underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Coverage Highlights Footer */}
        <div className="silk-item mt-16 pt-8 border-t border-[#D4AF37]/25 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="flex flex-col items-center gap-2">
            <CheckCircle2 size={20} className="text-[#B8860B]" />
            <h4 className="font-serif text-sm font-bold text-[#111827]">38 District Hub Network</h4>
            <p className="text-xs text-[#6B7280]">
              Dedicated cabs stationed across every district collectorate &amp; highway junction.
            </p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Navigation size={20} className="text-[#B8860B]" />
            <h4 className="font-serif text-sm font-bold text-[#111827]">NH Highway Toll Optimisation</h4>
            <p className="text-xs text-[#6B7280]">
              Smooth travel on NH 44, NH 45 (GST Road), NH 83 &amp; NH 183 with automated FASTag.
            </p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <ShieldCheck size={20} className="text-[#B8860B]" />
            <h4 className="font-serif text-sm font-bold text-[#111827]">Verified White Cabs &amp; Drivers</h4>
            <p className="text-xs text-[#6B7280]">
              Tamil-speaking vetted drivers fluent with district tourist spots, bypasses, and weather alerts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
