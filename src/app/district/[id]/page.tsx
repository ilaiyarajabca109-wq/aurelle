"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  MapPin,
  Sparkles,
  ArrowLeft,
  Car,
  Compass,
  Landmark,
  ShieldCheck,
  Search,
  ExternalLink,
  ChevronRight,
  Share2,
  Clock,
  Navigation,
  Calendar,
  CheckCircle2,
  Tag,
  PhoneCall,
} from "lucide-react";
import { TN_DISTRICTS_DATA, DistrictInfo } from "@/data/districts";
import { useBooking } from "@/context/BookingContext";

export default function DistrictBlogPage() {
  const params = useParams();
  const router = useRouter();
  const districtId = (params?.id as string) || "tiruvannamalai";

  const [district, setDistrict] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState<{ [key: number]: number }>({});
  const { setPickupCity, setDropCity } = useBooking();

  useEffect(() => {
    setLoading(true);
    fetch(`/api/districts/${districtId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setDistrict(data.data);
        } else {
          // Fallback to static data matching
          const match = TN_DISTRICTS_DATA.find(
            (d) => d.id.toLowerCase() === districtId.toLowerCase()
          );
          setDistrict(match || TN_DISTRICTS_DATA[0]);
        }
      })
      .catch(() => {
        const match = TN_DISTRICTS_DATA.find(
          (d) => d.id.toLowerCase() === districtId.toLowerCase()
        );
        setDistrict(match || TN_DISTRICTS_DATA[0]);
      })
      .finally(() => setLoading(false));
  }, [districtId]);

  const handleBookCab = (districtName: string, spotName?: string) => {
    setPickupCity("Chennai");
    setDropCity(spotName ? `${spotName}, ${districtName}` : districtName);
    router.push("/#booking-widget");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAFAF9] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#B8860B] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="font-serif text-lg font-semibold text-[#111827]">Loading District Travel Blog...</p>
        </div>
      </div>
    );
  }

  if (!district) return null;

  const seoKeywordsList: string[] = district.seoKeywords && district.seoKeywords.length > 0
    ? district.seoKeywords
    : [
        `${district.name} outstation cab`,
        `${district.name} drop taxi`,
        `${district.landmarkName} travel guide`,
        `best places to visit in ${district.name}`,
        `Chennai to ${district.name} taxi fare`,
      ];

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-[#111827] font-sans antialiased selection:bg-[#B8860B] selection:text-white">
      
      {/* Dynamic SEO Meta & JSON-LD for Google Search ranking crawlers */}
      <head>
        <title>{`${district.name} Travel Blog & Popular Places Guide | Aurelle Cabs Outstation Taxi`}</title>
        <meta
          name="description"
          content={`Explore ${district.name} tourist spots, ${district.landmarkName}, and popular places with complete blog details. Book pristine white outstation cabs with transparent per-km rates.`}
        />
        <meta name="keywords" content={seoKeywordsList.join(", ")} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TouristDestination",
              name: `${district.name} District`,
              description: district.famousFor || district.tagline,
              keywords: seoKeywordsList.join(", "),
              image: district.heroImage,
              touristType: ["Outstation Travel", "Pilgrimage", "Heritage"],
            }),
          }}
        />
      </head>

      {/* Top Floating Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#E5D5B5] px-4 md:px-8 py-3.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            href="/#tamil-nadu-districts"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#856404] hover:text-[#B8860B] transition-colors"
          >
            <ArrowLeft size={16} />
            <span>All 38 Districts</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase bg-[#FAF3E0] text-[#856404] px-2.5 py-1 rounded-full border border-[#D4AF37]/40 font-semibold hidden sm:inline-block">
              Official Travel Blog
            </span>
            <button
              onClick={() => handleBookCab(district.name)}
              className="bg-[#B8860B] hover:bg-[#9A7B31] text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-xl transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              <Car size={14} />
              <span>Book Taxi to {district.name}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner Section */}
      <section className="relative h-[480px] md:h-[560px] w-full overflow-hidden bg-slate-950">
        <Image
          src={district.heroImage}
          alt={district.landmarkName || district.name}
          fill
          priority
          unoptimized
          className="object-cover opacity-70 scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/60 to-transparent" />

        <div className="absolute inset-0 max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-end pb-12 z-10">
          {/* Region Tag */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 bg-[#B8860B] text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-md">
              <MapPin size={12} />
              {district.region}
            </span>
            <span className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-md text-amber-200 border border-amber-300/30 px-3 py-1 rounded-full text-[10px] font-semibold">
              <ShieldCheck size={12} /> Verified Outstation Hub
            </span>
          </div>

          {/* Title & Tagline */}
          <h1 className="font-serif text-3xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight mb-3">
            {district.name} <span className="text-[#D4AF37] italic">District Blog</span>
          </h1>

          <p className="font-sans text-sm md:text-xl text-slate-200 max-w-3xl leading-relaxed mb-6">
            {district.tagline || `Complete Travel Guide, Iconic Landmarks & White Taxi Booking for ${district.name}.`}
          </p>

          {/* Key Highlight Chips */}
          <div className="flex flex-wrap gap-2 text-xs">
            <div className="bg-black/50 backdrop-blur-md border border-[#D4AF37]/50 text-amber-300 px-3.5 py-1.5 rounded-xl font-semibold flex items-center gap-1.5">
              <Landmark size={14} className="text-[#B8860B]" />
              <span>Iconic Landmark: <strong>{district.landmarkName}</strong></span>
            </div>
            <div className="bg-black/50 backdrop-blur-md border border-white/20 text-slate-200 px-3.5 py-1.5 rounded-xl font-medium flex items-center gap-1.5">
              <Compass size={14} className="text-[#B8860B]" />
              <span>{district.popularPlaces?.length || 0} Popular Spots Featured</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Full Editorial Blog Content (8 Cols) */}
        <article className="lg:col-span-8 space-y-12">
          
          {/* Section 1: Overview & Cultural Heritage */}
          <div className="bg-white border border-[#E5D5B5] rounded-3xl p-6 md:p-8 shadow-sm space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF3E0] border border-[#D4AF37]/40 text-[10px] font-bold uppercase tracking-wider text-[#856404]">
              <Sparkles size={12} className="text-[#B8860B]" />
              <span>Heritage &amp; Travel Overview</span>
            </div>

            <h2 className="font-serif text-2xl md:text-4xl font-bold text-[#111827]">
              Exploring {district.name}: What Makes it Famous
            </h2>

            <p className="text-sm md:text-base text-[#4B5563] leading-relaxed font-sans">
              {district.famousFor ||
                `${district.name} is one of the most culturally significant districts in Tamil Nadu. Known for its historical grandeur, sacred temples, natural landscapes, and vibrant local cuisine.`}
            </p>

            {/* Quick Travel Tips */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#E5D5B5]/60">
              <div className="bg-[#FAF6ED] p-3 rounded-2xl border border-[#E5D5B5]">
                <span className="text-[9px] uppercase font-bold text-[#856404] block mb-1">Best Route</span>
                <span className="text-xs font-semibold text-[#111827]">NH 44 / NH 45 GST Road</span>
              </div>
              <div className="bg-[#FAF6ED] p-3 rounded-2xl border border-[#E5D5B5]">
                <span className="text-[9px] uppercase font-bold text-[#856404] block mb-1">Taxi Fare</span>
                <span className="text-xs font-semibold text-[#111827]">From ₹14/km (One-Way Only)</span>
              </div>
              <div className="bg-[#FAF6ED] p-3 rounded-2xl border border-[#E5D5B5]">
                <span className="text-[9px] uppercase font-bold text-[#856404] block mb-1">Pristine Cabs</span>
                <span className="text-xs font-semibold text-[#111827]">White Sedan &amp; SUV Fleet</span>
              </div>
            </div>
          </div>

          {/* Section 2: Detailed Popular Places Blog Articles */}
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-[#D4AF37]/30 pb-4">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#111827] flex items-center gap-2">
                  <Compass className="text-[#B8860B]" size={28} />
                  Top Tourist Destinations &amp; Popular Places
                </h2>
                <p className="text-xs text-[#6B7280]">Complete blog guide with photos, details, and direct taxi pickup points.</p>
              </div>
              <span className="text-xs font-bold text-[#856404] bg-[#FAF3E0] px-3 py-1.5 rounded-full border border-[#D4AF37]/40 hidden sm:inline-block">
                {district.popularPlaces?.length || 0} Places Guide
              </span>
            </div>

            {/* List of Popular Places as Rich Editorial Blog Cards */}
            {(district.popularPlaces || []).map((place: any, index: number) => {
              const p = typeof place === "string"
                ? { name: place, description: "", images: [], keywords: [] }
                : place;
              const hasImages = p.images && p.images.filter(Boolean).length > 0;
              const placeKeywords: string[] = p.keywords && p.keywords.length > 0
                ? p.keywords
                : [`${p.name} ${district.name}`, `${p.name} tourist guide`, `visit ${p.name}`];

              return (
                <section
                  key={index}
                  id={`place-${index}`}
                  className="bg-white border border-[#E5D5B5] hover:border-[#B8860B] rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 space-y-0"
                >
                  {/* Photo Gallery / Header Image */}
                  {hasImages ? (
                    <div className="relative h-64 md:h-80 w-full overflow-hidden bg-slate-900 group">
                      <Image
                        src={p.images[activeImageIndex[index] || 0] || p.images[0]}
                        alt={p.name}
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                      {/* Number Badge */}
                      <span className="absolute top-4 left-4 bg-[#B8860B] text-white font-bold text-xs px-3 py-1 rounded-full shadow-md">
                        Spot #{index + 1}
                      </span>

                      {/* Multi-Image Thumbnails */}
                      {p.images.filter(Boolean).length > 1 && (
                        <div className="absolute bottom-4 right-4 flex gap-1.5 bg-black/60 backdrop-blur-md p-1.5 rounded-xl border border-white/20">
                          {p.images.filter(Boolean).map((img: string, i: number) => (
                            <button
                              key={i}
                              onClick={() =>
                                setActiveImageIndex((prev) => ({ ...prev, [index]: i }))
                              }
                              className={`w-10 h-8 rounded-lg overflow-hidden border-2 transition-all ${
                                (activeImageIndex[index] || 0) === i
                                  ? "border-[#D4AF37] scale-110"
                                  : "border-transparent opacity-70 hover:opacity-100"
                              }`}
                            >
                              <img src={img} alt="" className="w-full h-full object-cover" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="h-2 bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#856404]" />
                  )}

                  {/* Blog Card Content */}
                  <div className="p-6 md:p-8 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E5D5B5]/60 pb-3">
                      <div>
                        <span className="text-[9px] uppercase tracking-widest font-bold text-[#856404]">
                          Popular Place in {district.name}
                        </span>
                        <h3 className="font-serif text-xl md:text-2xl font-bold text-[#111827]">
                          {p.name}
                        </h3>
                      </div>
                      
                      <button
                        onClick={() => handleBookCab(district.name, p.name)}
                        className="self-start sm:self-auto bg-[#FAF3E0] hover:bg-[#B8860B] text-[#856404] hover:text-white border border-[#D4AF37]/50 font-sans text-xs uppercase tracking-wider font-bold px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                      >
                        <Car size={13} />
                        <span>Taxi to {p.name}</span>
                      </button>
                    </div>

                    {/* Blog Description Paragraphs */}
                    {p.description ? (
                      <div className="prose prose-stone text-xs md:text-sm text-[#4B5563] leading-relaxed space-y-3">
                        {p.description.split("\n\n").map((para: string, i: number) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-[#6B7280] italic">
                        {p.name} is a premier attraction in {district.name}. Book an Aurelle outstation cab for a hassle-free visit directly from your doorstep.
                      </p>
                    )}
                  </div>
                </section>
              );
            })}
          </div>


        </article>

        {/* Right Column: Sticky Cab Booking & Quick Specs Sidebar (4 Cols) */}
        <aside className="lg:col-span-4 space-y-6">
          
          {/* Booking Widget Card */}
          <div className="bg-white border-2 border-[#B8860B] rounded-3xl p-6 shadow-xl sticky top-24 space-y-5">
            <div className="text-center space-y-1.5">
              <span className="text-[9px] font-bold uppercase tracking-widest bg-[#FAF3E0] text-[#856404] px-3 py-1 rounded-full border border-[#D4AF37]/40 inline-block">
                Instant Outstation Booking
              </span>
              <h3 className="font-serif text-xl font-bold text-[#111827]">
                Book Cab to {district.name}
              </h3>
              <p className="text-xs text-[#6B7280]">
                Verified Pristine White Cabs &bull; Zero Return Charges
              </p>
            </div>

            {/* Price Preview */}
            <div className="bg-[#FAF6ED] border border-[#E5D5B5] p-4 rounded-2xl space-y-2 text-center">
              <span className="text-[10px] text-[#856404] uppercase font-bold block">One-Way Drop Fare</span>
              <div className="text-2xl font-serif font-bold text-[#111827]">
                From <span className="text-[#B8860B]">₹14</span> <span className="text-xs font-sans text-slate-500">/ km</span>
              </div>
              <p className="text-[10px] text-[#4B5563]">Includes Driver Batta &bull; Toll Extra</p>
            </div>

            {/* Quick Action Buttons */}
            <button
              onClick={() => handleBookCab(district.name)}
              className="w-full bg-[#B8860B] hover:bg-[#9A7B31] text-white font-sans text-xs uppercase tracking-wider font-bold py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Car size={16} />
              <span>Book Taxi Now</span>
            </button>

            <a
              href="tel:+919876543210"
              className="w-full bg-[#FAF3E0] hover:bg-[#F5E6C4] text-[#856404] border border-[#D4AF37]/50 font-sans text-xs uppercase tracking-wider font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <PhoneCall size={14} />
              <span>Call Dispatch Desk</span>
            </a>

            {/* Value Props */}
            <div className="pt-4 border-t border-[#E5D5B5] space-y-2.5 text-xs text-[#4B5563]">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#B8860B] shrink-0" />
                <span>Pick up from any location in Tamil Nadu</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#B8860B] shrink-0" />
                <span>Tamil speaking experienced drivers</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#B8860B] shrink-0" />
                <span>Pristine White Dzire, Etios, Innova</span>
              </div>
            </div>

            {/* Share Page */}
            <div className="pt-3 border-t border-[#E5D5B5] flex justify-between items-center text-xs text-[#856404]">
              <span className="font-semibold">Share {district.name} Guide:</span>
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: `${district.name} Travel Blog`,
                      url: window.location.href,
                    });
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                    alert("Blog link copied to clipboard!");
                  }
                }}
                className="p-2 hover:bg-[#FAF3E0] rounded-xl transition-colors"
                title="Share Blog"
              >
                <Share2 size={16} />
              </button>
            </div>
          </div>

        </aside>

      </main>

      {/* Footer CTA Banner */}
      <footer className="bg-[#111827] text-white py-12 border-t border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-amber-300 border border-amber-300/30 text-xs font-semibold">
            <Compass size={14} />
            <span>38 Districts Intra-State Network</span>
          </div>
          <h3 className="font-serif text-2xl md:text-4xl font-bold">
            Ready to Explore {district.name}?
          </h3>
          <p className="text-xs md:text-sm text-slate-300 max-w-xl mx-auto">
            Book pristine white outstation cabs with transparent rates and dedicated regional drivers.
          </p>
          <div className="pt-2">
            <button
              onClick={() => handleBookCab(district.name)}
              className="bg-[#B8860B] hover:bg-[#9A7B31] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all shadow-lg cursor-pointer"
            >
              Book Cab to {district.name}
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}
