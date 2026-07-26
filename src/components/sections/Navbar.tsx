"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Car,
  MapPin,
  User,
  ChevronDown,
  Clock,
  Building2,
  Heart,
  Sparkles,
  Home,
  BookOpen,
  Menu,
  X,
  ShieldCheck,
  Award,
  Navigation,
  Compass,
  Briefcase,
  Crown,
  ArrowRight,
  CheckCircle2,
  Zap,
  Globe
} from "lucide-react";
import { useCustomerAuth } from "@/context/CustomerAuthContext";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, setAuthModalOpen, setAuthMode, setAccountModalOpen } = useCustomerAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-white border-gray-200 py-3 shadow-md"
          : "bg-white/95 backdrop-blur-md border-gray-100 py-3.5 shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between gap-4">
        
        {/* Brand Logo (Far Left) */}
        <Link href="/" className="flex items-center gap-2.5 font-serif text-lg md:text-xl tracking-widest text-[#111827] font-bold shrink-0">
          <div className="w-9 h-9 rounded-full bg-[#FAF3E0] border border-[#D4AF37]/50 flex items-center justify-center text-[#B8860B] shadow-sm shrink-0 hover:scale-105 transition-transform">
            <Car size={19} className="stroke-[2]" />
          </div>
          <div className="flex flex-col">
            <span className="leading-none tracking-widest text-[#111827] flex items-center gap-1.5 font-bold">
              AURELLE <span className="text-[#B8860B] font-sans text-[9px] tracking-wider font-bold bg-[#FAF3E0] px-2 py-0.5 rounded-full border border-[#D4AF37]/40 shadow-2xs">WHITE CABS</span>
            </span>
            <span className="text-[7.5px] font-sans tracking-widest uppercase text-[#856404] font-semibold mt-0.5 flex items-center gap-1">
              <MapPin size={8} className="text-[#B8860B]" /> Tamil Nadu &bull; All 38 Districts
            </span>
          </div>
        </Link>

        {/* Right-Aligned Menu Navigation + Profile Avatar */}
        <div className="flex items-center justify-end gap-3 md:gap-4 flex-1">
          
          {/* Topbar Menu Options (Right-Aligned) */}
          <nav className="hidden lg:flex items-center gap-1 font-sans text-xs font-bold text-gray-700">
            
            {/* 1. Home */}
            <Link
              href="/"
              className="px-3.5 py-2 rounded-xl text-gray-700 hover:text-[#B8860B] hover:bg-[#FAF3E0]/70 transition-all flex items-center gap-1.5 whitespace-nowrap"
            >
              <Home size={14} className="text-[#B8860B]" />
              <span>Home</span>
            </Link>

            {/* 2. Services Mega Menu */}
            <div className="relative group">
              <a
                href="/#services"
                className="px-3.5 py-2 rounded-xl text-gray-700 hover:text-[#B8860B] hover:bg-[#FAF3E0]/70 transition-all flex items-center gap-1.5 whitespace-nowrap"
              >
                <Compass size={14} className="text-[#B8860B]" />
                <span>Services</span>
                <ChevronDown size={12} className="text-[#B8860B] group-hover:rotate-180 transition-transform duration-200" />
              </a>

              {/* Premium Solid White Mega Dropdown */}
              <div className="absolute top-full right-0 mt-2 w-[420px] bg-white border border-gray-200 shadow-2xl rounded-2xl p-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform group-hover:translate-y-0 translate-y-1 z-50">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#B8860B] mb-3 px-1 pb-2 border-b border-gray-100 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Sparkles size={13} className="text-[#B8860B]" /> Premium Mobility Packages
                  </span>
                  <span className="text-[9px] font-bold text-[#856404] bg-[#FAF3E0] px-2 py-0.5 rounded-full border border-[#D4AF37]/30">4 Categories</span>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  <a
                    href="/#services"
                    className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#FAF3E0]/60 transition-all group/item border border-transparent hover:border-[#D4AF37]/30"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#FAF3E0] text-[#B8860B] flex items-center justify-center shrink-0 shadow-2xs group-hover/item:scale-110 transition-transform">
                      <Clock size={18} />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-bold text-[#111827] flex items-center justify-between">
                        <span>Hourly City Rentals</span>
                        <span className="text-[9px] text-[#B8860B] font-bold">4hr / 8hr / 12hr</span>
                      </div>
                      <div className="text-[11px] text-gray-500 font-normal mt-0.5">Flexible local packages with per-km overflow rates</div>
                    </div>
                  </a>

                  <a
                    href="/#services"
                    className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#FAF3E0]/60 transition-all group/item border border-transparent hover:border-[#D4AF37]/30"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#FAF3E0] text-[#B8860B] flex items-center justify-center shrink-0 shadow-2xs group-hover/item:scale-110 transition-transform">
                      <Building2 size={18} />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-bold text-[#111827] flex items-center justify-between">
                        <span>Corporate IT Transport</span>
                        <span className="text-[9px] text-[#856404] bg-[#FAF3E0] px-1.5 py-0.5 rounded-full font-bold">B2B Roster</span>
                      </div>
                      <div className="text-[11px] text-gray-500 font-normal mt-0.5">24/7 IT park employee shift roster &amp; monthly contracts</div>
                    </div>
                  </a>

                  <a
                    href="/#services"
                    className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#FAF3E0]/60 transition-all group/item border border-transparent hover:border-[#D4AF37]/30"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#FAF3E0] text-[#B8860B] flex items-center justify-center shrink-0 shadow-2xs group-hover/item:scale-110 transition-transform">
                      <Heart size={18} />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-bold text-[#111827] flex items-center justify-between">
                        <span>Wedding &amp; Marriage VIP Convoys</span>
                        <span className="text-[9px] text-[#B8860B] font-bold">Pristine White</span>
                      </div>
                      <div className="text-[11px] text-gray-500 font-normal mt-0.5">Spotless matching white cab fleets for grand functions</div>
                    </div>
                  </a>

                  <a
                    href="/#services"
                    className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#FAF3E0]/60 transition-all group/item border border-transparent hover:border-[#D4AF37]/30"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#FAF3E0] text-[#B8860B] flex items-center justify-center shrink-0 shadow-2xs group-hover/item:scale-110 transition-transform">
                      <Navigation size={18} />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-bold text-[#111827] flex items-center justify-between">
                        <span>One-Way Outstation Drops</span>
                        <span className="text-[9px] text-green-700 bg-green-50 px-1.5 py-0.5 rounded-full font-bold">Zero Return Fee</span>
                      </div>
                      <div className="text-[11px] text-gray-500 font-normal mt-0.5">Pay strictly for pickup to drop distance across Tamil Nadu</div>
                    </div>
                  </a>
                </div>

                <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between text-[11px]">
                  <span className="text-gray-500 font-medium">Need custom pricing?</span>
                  <a href="/#services" className="text-[#B8860B] font-bold hover:underline flex items-center gap-1">
                    Explore All Services <ArrowRight size={12} />
                  </a>
                </div>
              </div>
            </div>

            {/* 3. Fleet Mega Menu */}
            <div className="relative group">
              <a
                href="/#fleet-showcase"
                className="px-3.5 py-2 rounded-xl text-gray-700 hover:text-[#B8860B] hover:bg-[#FAF3E0]/70 transition-all flex items-center gap-1.5 whitespace-nowrap"
              >
                <Car size={14} className="text-[#B8860B]" />
                <span>Fleet</span>
                <ChevronDown size={12} className="text-[#B8860B] group-hover:rotate-180 transition-transform duration-200" />
              </a>

              {/* Premium Solid White Mega Dropdown */}
              <div className="absolute top-full right-0 mt-2 w-96 bg-white border border-gray-200 shadow-2xl rounded-2xl p-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform group-hover:translate-y-0 translate-y-1 z-50">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#B8860B] mb-3 px-1 pb-2 border-b border-gray-100 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Car size={13} className="text-[#B8860B]" /> 100% White Cab Fleet
                  </span>
                  <span className="text-[9px] font-bold text-[#856404] bg-[#FAF3E0] px-2 py-0.5 rounded-full border border-[#D4AF37]/30">4 Cab Classes</span>
                </div>

                <div className="space-y-2">
                  <a
                    href="/#fleet-showcase"
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#FAF3E0]/60 transition-all group/item border border-transparent hover:border-[#D4AF37]/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#FAF3E0] text-[#B8860B] flex items-center justify-center shrink-0 group-hover/item:scale-110 transition-transform">
                        <Car size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#111827]">Hatchback</div>
                        <div className="text-[10px] text-gray-500 font-normal">WagonR, Swift &bull; 4 Seats</div>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-[#B8860B] bg-[#FAF3E0] px-2.5 py-1 rounded-full border border-[#D4AF37]/30">₹13/km</span>
                  </a>

                  <a
                    href="/#fleet-showcase"
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#FAF3E0]/60 transition-all group/item border border-transparent hover:border-[#D4AF37]/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#FAF3E0] text-[#B8860B] flex items-center justify-center shrink-0 group-hover/item:scale-110 transition-transform">
                        <Award size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#111827]">Executive Sedan</div>
                        <div className="text-[10px] text-gray-500 font-normal">Etios, Dzire &bull; AC 4 Seats</div>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-[#B8860B] bg-[#FAF3E0] px-2.5 py-1 rounded-full border border-[#D4AF37]/30">₹14/km</span>
                  </a>

                  <a
                    href="/#fleet-showcase"
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#FAF3E0]/60 transition-all group/item border border-transparent hover:border-[#D4AF37]/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#FAF3E0] text-[#B8860B] flex items-center justify-center shrink-0 group-hover/item:scale-110 transition-transform">
                        <ShieldCheck size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#111827]">Family SUV</div>
                        <div className="text-[10px] text-gray-500 font-normal">Ertiga, Triber &bull; 6+1 Seats</div>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-[#B8860B] bg-[#FAF3E0] px-2.5 py-1 rounded-full border border-[#D4AF37]/30">₹18/km</span>
                  </a>

                  <a
                    href="/#fleet-showcase"
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#FAF3E0]/60 transition-all group/item border border-transparent hover:border-[#D4AF37]/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#FAF3E0] text-[#B8860B] flex items-center justify-center shrink-0 group-hover/item:scale-110 transition-transform">
                        <Crown size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#111827]">Luxury Innova</div>
                        <div className="text-[10px] text-gray-500 font-normal">Innova Crysta &bull; 7 Captain Seats</div>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-[#B8860B] bg-[#FAF3E0] px-2.5 py-1 rounded-full border border-[#D4AF37]/30">₹24/km</span>
                  </a>
                </div>
              </div>
            </div>

            {/* 4. Districts Mega Menu */}
            <div className="relative group">
              <a
                href="/#tamil-nadu-districts"
                className="px-3.5 py-2 rounded-xl text-gray-700 hover:text-[#B8860B] hover:bg-[#FAF3E0]/70 transition-all flex items-center gap-1.5 whitespace-nowrap"
              >
                <MapPin size={14} className="text-[#B8860B]" />
                <span>Districts</span>
                <ChevronDown size={12} className="text-[#B8860B] group-hover:rotate-180 transition-transform duration-200" />
              </a>

              {/* Premium Solid White Mega Dropdown */}
              <div className="absolute top-full right-0 mt-2 w-96 bg-white border border-gray-200 shadow-2xl rounded-2xl p-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform group-hover:translate-y-0 translate-y-1 z-50">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#B8860B] mb-3 px-1 pb-2 border-b border-gray-100 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Globe size={13} className="text-[#B8860B]" /> All 38 Districts Covered
                  </span>
                  <span className="text-[9px] font-bold text-[#856404] bg-[#FAF3E0] px-2 py-0.5 rounded-full border border-[#D4AF37]/30">100% TN Hubs</span>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { name: "Chennai", desc: "Capital Hub" },
                    { name: "Madurai", desc: "Temple City" },
                    { name: "Coimbatore", desc: "Textile Hub" },
                    { name: "Trichy", desc: "Central TN" },
                    { name: "Salem", desc: "Steel City" },
                    { name: "Tirunelveli", desc: "South TN" },
                    { name: "Thanjavur", desc: "Delta District" },
                    { name: "Kanyakumari", desc: "Southern Tip" }
                  ].map((district) => (
                    <a
                      key={district.name}
                      href="/#tamil-nadu-districts"
                      className="flex items-center gap-2 p-2 rounded-xl hover:bg-[#FAF3E0]/70 transition-all border border-transparent hover:border-[#D4AF37]/30"
                    >
                      <div className="w-6 h-6 rounded-md bg-[#FAF3E0] text-[#B8860B] flex items-center justify-center shrink-0 text-xs">
                        <MapPin size={12} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#111827]">{district.name}</div>
                        <div className="text-[9px] text-gray-500 font-normal">{district.desc}</div>
                      </div>
                    </a>
                  ))}
                </div>

                <div className="mt-3 pt-2 border-t border-gray-100 text-center">
                  <a href="/#tamil-nadu-districts" className="text-[11px] text-[#B8860B] font-bold hover:underline inline-flex items-center gap-1">
                    View Complete 38 District List <ArrowRight size={11} />
                  </a>
                </div>
              </div>
            </div>

            {/* 5. Blog */}
            <Link
              href="/blog"
              className="px-3.5 py-2 rounded-xl text-gray-700 hover:text-[#B8860B] hover:bg-[#FAF3E0]/70 transition-all whitespace-nowrap flex items-center gap-1.5"
            >
              <BookOpen size={14} className="text-[#B8860B]" />
              <span>Blog</span>
            </Link>

            {/* 6. Why Us */}
            <a
              href="/#why-choose-us"
              className="px-3.5 py-2 rounded-xl text-gray-700 hover:text-[#B8860B] hover:bg-[#FAF3E0]/70 transition-all whitespace-nowrap flex items-center gap-1.5"
            >
              <Zap size={14} className="text-[#B8860B]" />
              <span>Why Us</span>
            </a>

            {/* 7. Safety */}
            <a
              href="/#safety-standards"
              className="px-3.5 py-2 rounded-xl text-gray-700 hover:text-[#B8860B] hover:bg-[#FAF3E0]/70 transition-all whitespace-nowrap flex items-center gap-1.5"
            >
              <ShieldCheck size={14} className="text-[#B8860B]" />
              <span>Safety</span>
            </a>

          </nav>

          {/* Customer Profile Avatar (Far Right) */}
          <div className="flex items-center shrink-0 ml-1">
            {isAuthenticated && user ? (
              <button
                onClick={() => setAccountModalOpen(true)}
                className="w-10 h-10 rounded-full bg-[#FAF3E0] border-2 border-[#B8860B] text-[#B8860B] flex items-center justify-center font-bold text-sm overflow-hidden shadow-sm hover:scale-105 transition-all cursor-pointer"
                title={user.name}
              >
                {user.profilePic ? (
                  <img src={user.profilePic} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  user.name.charAt(0).toUpperCase()
                )}
              </button>
            ) : (
              <button
                onClick={() => {
                  setAuthMode("login");
                  setAuthModalOpen(true);
                }}
                className="border border-[#B8860B] text-[#B8860B] hover:bg-[#B8860B] hover:text-white font-sans text-xs uppercase tracking-wider font-bold px-4 py-2 rounded-full transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <User size={14} />
                <span>Sign In</span>
              </button>
            )}

            {/* Mobile Hamburger Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-[#111827] hover:text-[#B8860B] transition-colors p-1 ml-2"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 py-5 px-6 shadow-xl space-y-4">
          <nav className="flex flex-col gap-3 text-sm font-bold text-[#111827]">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#B8860B] transition-colors flex items-center gap-2"
            >
              <Home size={16} className="text-[#B8860B]" />
              <span>Home</span>
            </Link>
            <a href="/#services" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#B8860B] flex items-center gap-2">
              <Compass size={16} className="text-[#B8860B]" /> Services
            </a>
            <a href="/#fleet-showcase" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#B8860B] flex items-center gap-2">
              <Car size={16} className="text-[#B8860B]" /> White Fleet
            </a>
            <a href="/#tamil-nadu-districts" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#B8860B] flex items-center gap-2">
              <MapPin size={16} className="text-[#B8860B]" /> 38 TN Districts
            </a>
            <Link href="/blog" onClick={() => setMobileMenuOpen(false)} className="text-[#B8860B] flex items-center gap-2">
              <BookOpen size={16} className="text-[#B8860B]" /> Blog &amp; Guides
            </Link>
            <a href="/#why-choose-us" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#B8860B] flex items-center gap-2">
              <Zap size={16} className="text-[#B8860B]" /> Why One-Way
            </a>
            <a href="/#safety-standards" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#B8860B] flex items-center gap-2">
              <ShieldCheck size={16} className="text-[#B8860B]" /> Safety
            </a>
          </nav>

          <div className="pt-3 border-t border-gray-100">
            <a
              href="/#booking-widget"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full bg-[#B8860B] text-white text-xs uppercase font-bold py-3 rounded-xl flex justify-center shadow-md"
            >
              Book Cab Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
