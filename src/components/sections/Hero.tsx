"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Calendar, Clock, ArrowRightLeft, Shield, Sparkles, Navigation, Car } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { useCustomerAuth } from "@/context/CustomerAuthContext";
import { CITIES, FLEET } from "@/data/fleet";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const {
    tripType,
    setTripType,
    pickupCity,
    setPickupCity,
    dropCity,
    setDropCity,
    pickupDate,
    setPickupDate,
    pickupTime,
    setPickupTime,
    selectedVehicleId,
    setSelectedVehicleId,
    calculateTariff,
    setBookingDrawerOpen,
  } = useBooking();

  const { isAuthenticated, openAuthForBooking } = useCustomerAuth();

  useEffect(() => {
    const container = containerRef.current;
    const imageWrapper = imageWrapperRef.current;
    const content = contentRef.current;

    if (!container || !imageWrapper || !content) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const elements = content.querySelectorAll(".reveal-element");
      gsap.set(elements, { opacity: 0, y: 35 });

      const tl = gsap.timeline({ delay: 0.2 });
      tl.to(elements, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
      });

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      scrollTl
        .to(imageWrapper, {
          width: "94%",
          height: "82vh",
          borderRadius: "32px",
          ease: "power2.inOut",
        }, 0)
        .to(content, {
          y: -80,
          opacity: 0.1,
          ease: "power1.out",
        }, 0);
    }, container);

    return () => ctx.revert();
  }, []);

  const handleSwapCities = () => {
    const temp = pickupCity;
    setPickupCity(dropCity);
    setDropCity(temp);
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (pickupCity === dropCity) {
      alert("Pickup and Drop locations must be different within Tamil Nadu.");
      return;
    }
    calculateTariff();
    if (!isAuthenticated) {
      openAuthForBooking();
    } else {
      setBookingDrawerOpen(true);
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen overflow-hidden bg-[#FAFAF9] flex items-center justify-center pt-24 pb-16"
    >
      {/* Background Image Wrapper */}
      <div
        ref={imageWrapperRef}
        className="absolute inset-0 w-full h-full overflow-hidden transition-all duration-300 ease-out"
      >
        <Image
          src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1600&auto=format&fit=crop"
          alt="Luxury White Cab Highway Travel"
          fill
          priority
          className="object-cover object-center filter brightness-[0.92] contrast-[1.05]"
          sizes="100vw"
        />
        {/* Soft White & Gold gradient overlays for neat contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAFAF9] via-[#FAFAF9]/90 to-transparent lg:block hidden" />
        <div className="absolute inset-0 bg-[#FAFAF9]/85 lg:hidden block" />
      </div>

      {/* Hero Content Layer */}
      <div ref={contentRef} className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center h-full pt-6 pb-6">

        {/* Left Side: Headline */}
        <div className="lg:col-span-6 text-[#111827]">
          <div className="reveal-element inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF3E0] border border-[#D4AF37]/40 mb-6 shadow-sm">
            <Sparkles size={13} className="text-[#B8860B]" />
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#856404]">Exclusively Tamil Nadu &bull; All 38 Districts</span>
          </div>

          <h1 className="reveal-element font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05] mb-6 font-semibold text-[#111827]">
            Pay Only For <br />
            <span className="text-[#B8860B] italic">One-Way Drop.</span>
          </h1>

          <p className="reveal-element font-sans text-xs md:text-base text-[#4B5563] leading-relaxed mb-8 max-w-lg font-medium">
            Travelling across Tamil Nadu? Say goodbye to double return fares. Aurelle provides premium <strong className="text-[#111827]">white color cabs</strong> connecting Chennai, Madurai, Coimbatore, Ooty &amp; all 38 districts with transparent per-km billing.
          </p>

          {/* Quick trust badges */}
          <div className="reveal-element flex flex-wrap gap-4 items-center text-[#4B5563] text-xs font-semibold">
            <div className="flex items-center gap-2 bg-white/95 px-3.5 py-2 rounded-full border border-[#E5D5B5] shadow-sm">
              <Car size={15} className="text-[#B8860B]" />
              <span>100% White Cab Fleet</span>
            </div>
            <div className="flex items-center gap-2 bg-white/95 px-3.5 py-2 rounded-full border border-[#E5D5B5] shadow-sm">
              <Shield size={15} className="text-[#B8860B]" />
              <span>Verified TN Chauffeurs</span>
            </div>
            <div className="flex items-center gap-2 bg-white/95 px-3.5 py-2 rounded-full border border-[#E5D5B5] shadow-sm">
              <Navigation size={15} className="text-[#B8860B]" />
              <span>38 District Coverage</span>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Booking Engine Widget */}
        <div id="booking-widget" className="reveal-element lg:col-span-6 w-full max-w-xl mx-auto">
          <form
            onSubmit={handleCalculate}
            className="w-full bg-white/95 backdrop-blur-xl border border-[#D4AF37]/35 rounded-3xl p-6 md:p-8 shadow-2xl shadow-amber-900/10 flex flex-col gap-5"
          >
            {/* Header Badge */}
            <div className="flex items-center justify-between border-b border-[#E5D5B5]/60 pb-3">
              <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#B8860B] flex items-center gap-1.5">
                <Car size={13} /> White Cab Tariff Estimator
              </span>
              <span className="text-[9px] uppercase tracking-wider font-bold text-[#856404] bg-[#FAF3E0] px-2.5 py-0.5 rounded-full border border-[#D4AF37]/30">
                Zero Return Fee
              </span>
            </div>

            {/* Trip Type Tabs */}
            <div className="flex bg-[#FAF6ED] p-1.5 rounded-full border border-[#E5D5B5]">
              <button
                type="button"
                onClick={() => setTripType("one-way")}
                className={`flex-1 py-2.5 text-center text-[10px] uppercase tracking-wider font-bold rounded-full transition-all duration-300 ${tripType === "one-way"
                    ? "bg-[#B8860B] text-white shadow-md"
                    : "text-[#6B7280] hover:text-[#111827]"
                  }`}
              >
                One-Way Drop
              </button>
              <button
                type="button"
                onClick={() => setTripType("round-trip")}
                className={`flex-1 py-2.5 text-center text-[10px] uppercase tracking-wider font-bold rounded-full transition-all duration-300 ${tripType === "round-trip"
                    ? "bg-[#B8860B] text-white shadow-md"
                    : "text-[#6B7280] hover:text-[#111827]"
                  }`}
              >
                Round Trip
              </button>
            </div>

            {/* Route Inputs (Pickup / Drop) */}
            <div className="grid grid-cols-1 md:grid-cols-9 gap-3 items-center relative">
              {/* Pickup City Select */}
              <div className="md:col-span-4 flex flex-col gap-1.5">
                <label className="text-[9px] uppercase tracking-widest text-[#856404] font-bold flex items-center gap-1.5">
                  <MapPin size={10} className="text-[#B8860B]" /> TN Pickup District
                </label>
                <select
                  value={pickupCity}
                  onChange={(e) => setPickupCity(e.target.value)}
                  className="bg-[#FAF9F6] border border-[#E5D5B5] hover:border-[#B8860B] rounded-xl px-3.5 py-3 text-xs text-[#111827] font-semibold outline-none focus:border-[#B8860B] focus:ring-2 focus:ring-[#B8860B]/20 transition-all cursor-pointer shadow-sm"
                >
                  {CITIES.map((city) => (
                    <option key={`pickup-${city}`} value={city} className="bg-white text-[#111827]">
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              {/* Swap Button */}
              <div className="md:col-span-1 flex justify-center py-1 md:py-0">
                <button
                  type="button"
                  onClick={handleSwapCities}
                  className="w-9 h-9 rounded-full bg-[#FAF3E0] border border-[#D4AF37]/40 text-[#B8860B] hover:bg-[#B8860B] hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm focus:outline-none"
                  title="Swap locations"
                >
                  <ArrowRightLeft size={14} className="rotate-90 md:rotate-0" />
                </button>
              </div>

              {/* Drop City Select */}
              <div className="md:col-span-4 flex flex-col gap-1.5">
                <label className="text-[9px] uppercase tracking-widest text-[#856404] font-bold flex items-center gap-1.5">
                  <MapPin size={10} className="text-[#B8860B]" /> TN Drop Destination
                </label>
                <select
                  value={dropCity}
                  onChange={(e) => setDropCity(e.target.value)}
                  className="bg-[#FAF9F6] border border-[#E5D5B5] hover:border-[#B8860B] rounded-xl px-3.5 py-3 text-xs text-[#111827] font-semibold outline-none focus:border-[#B8860B] focus:ring-2 focus:ring-[#B8860B]/20 transition-all cursor-pointer shadow-sm"
                >
                  {CITIES.map((city) => (
                    <option key={`drop-${city}`} value={city} className="bg-white text-[#111827]">
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date & Time Inputs */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] uppercase tracking-widest text-[#856404] font-bold flex items-center gap-1.5">
                  <Calendar size={10} className="text-[#B8860B]" /> Journey Date
                </label>
                <input
                  type="date"
                  value={pickupDate}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="bg-[#FAF9F6] border border-[#E5D5B5] hover:border-[#B8860B] rounded-xl px-3.5 py-2.5 text-xs text-[#111827] font-semibold outline-none focus:border-[#B8860B] focus:ring-2 focus:ring-[#B8860B]/20 transition-all cursor-pointer shadow-sm"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] uppercase tracking-widest text-[#856404] font-bold flex items-center gap-1.5">
                  <Clock size={10} className="text-[#B8860B]" /> Pickup Time
                </label>
                <input
                  type="time"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="bg-[#FAF9F6] border border-[#E5D5B5] hover:border-[#B8860B] rounded-xl px-3.5 py-2.5 text-xs text-[#111827] font-semibold outline-none focus:border-[#B8860B] focus:ring-2 focus:ring-[#B8860B]/20 transition-all cursor-pointer shadow-sm"
                  required
                />
              </div>
            </div>

            {/* Fleet Quick Selection */}
            <div className="flex flex-col gap-2">
              <label className="text-[9px] uppercase tracking-widest text-[#856404] font-bold flex items-center justify-between">
                <span>Select White Cab Class</span>
                <span className="text-[9px] text-[#B8860B] normal-case font-semibold">Pristine White Guarantee</span>
              </label>
              <div className="grid grid-cols-4 gap-2">
                {FLEET.map((vehicle) => (
                  <button
                    key={`hero-fleet-${vehicle.id}`}
                    type="button"
                    onClick={() => setSelectedVehicleId(vehicle.id)}
                    className={`flex flex-col items-center justify-center p-2 rounded-xl border text-center transition-all duration-300 ${selectedVehicleId === vehicle.id
                        ? "bg-[#FAF3E0] border-[#B8860B] text-[#B8860B] shadow-sm"
                        : "bg-white border-[#E5D5B5] text-[#4B5563] hover:border-[#B8860B] hover:text-[#111827]"
                      }`}
                  >
                    <span className="text-[10px] font-bold tracking-wider mb-0.5 block">
                      {vehicle.category}
                    </span>
                    <span className="text-[9px] text-[#856404] font-semibold block">
                      ₹{vehicle.ratePerKm}/km
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              className="w-full bg-[#B8860B] hover:bg-[#9A7B31] text-white font-sans text-xs uppercase tracking-[0.15em] font-bold py-4 rounded-xl transition-all duration-300 shadow-md shadow-[#B8860B]/20 mt-1 cursor-pointer flex items-center justify-center gap-2"
            >
              <Car size={14} />
              <span>Get Instant White Cab Tariff &amp; Book</span>
            </button>
          </form>
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 pointer-events-none">
        <span className="text-[9px] uppercase tracking-[0.25em] text-[#856404] font-sans font-bold">Explore TN Fleet &amp; 38 Districts</span>
        <div className="w-[1px] h-6 bg-[#D4AF37]/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-[#B8860B] animate-bounce" />
        </div>
      </div>
    </section>
  );
};
