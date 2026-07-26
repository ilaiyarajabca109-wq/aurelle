"use client";

import React, { useState } from "react";
import { useBooking } from "@/context/BookingContext";
import { ArrowRight, MessageCircle, MapPin } from "lucide-react";

export const Footer: React.FC = () => {
  const { setTariffDetailsOpen } = useBooking();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you! A ₹500 Tamil Nadu travel voucher has been dispatched to ${email}`);
      setEmail("");
    }
  };

  return (
    <footer
      id="footer"
      className="relative w-full bg-[#FAFAF9] text-[#111827] pt-24 pb-12 overflow-hidden border-t border-[#D4AF37]/30"
    >
      {/* Massive Faded Serif Watermark Background */}
      <div className="absolute bottom-[-10px] left-0 right-0 w-full pointer-events-none select-none overflow-hidden leading-none text-center">
        <span className="font-serif text-[14vw] font-bold text-[#B8860B]/[0.04] tracking-widest inline-block select-none">
          AURELLE TN CABS
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-16">
        
        {/* Floating Discount Card */}
        <div className="bg-white text-[#111827] rounded-3xl p-8 md:p-12 shadow-xl border border-[#D4AF37]/30 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-2 text-center md:text-left max-w-md">
            <span className="text-[9px] font-sans font-bold uppercase tracking-[0.25em] text-[#856404] bg-[#FAF3E0] px-3 py-1 rounded-full border border-[#D4AF37]/30 inline-block">
              Exclusive Offers
            </span>
            <h3 className="font-serif text-2xl md:text-3xl tracking-wide font-semibold leading-tight text-[#111827]">
              Get ₹500 off your first Tamil Nadu outstation ride
            </h3>
            <p className="font-sans text-xs text-[#6B7280] max-w-sm font-medium">
              Subscribe to receive instant district tariff alerts, holiday festival codes, and temple route travel passes.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full max-w-md flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-[#FAF9F6] border border-[#E5D5B5] text-[#111827] placeholder-[#9CA3AF] px-5 py-3 rounded-full text-xs font-sans focus:outline-none focus:border-[#B8860B] transition-colors shadow-sm"
              required
            />
            <button
              type="submit"
              className="bg-[#B8860B] text-white hover:bg-[#9A7B31] font-sans text-xs uppercase tracking-widest font-bold px-6 py-3 rounded-full flex items-center justify-center gap-2 transition-all duration-300 shadow-md shadow-[#B8860B]/20 group cursor-pointer"
            >
              Subscribe
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>

        {/* Columns Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
          
          {/* Brand Info */}
          <div className="col-span-2 space-y-4">
            <h4 className="font-serif text-lg tracking-widest text-[#111827] flex items-center gap-2 font-bold">
              AURELLE <span className="text-[#B8860B] text-xs font-sans font-bold bg-[#FAF3E0] px-2 py-0.5 rounded border border-[#D4AF37]/30">TN CABS</span>
            </h4>
            <p className="font-sans text-xs text-[#4B5563] leading-relaxed max-w-xs font-medium">
              Tamil Nadu&apos;s premiere intra-state drop cab platform. Providing transparent one-way inter-district travel across all 38 districts with vetted local chauffeurs and zero return fees.
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-emerald-700 hover:text-emerald-800 transition-colors font-sans font-bold"
              >
                <MessageCircle size={15} />
                24/7 WhatsApp Booking Support
              </a>
              <span className="text-[10px] text-[#856404] font-semibold flex items-center gap-1">
                <MapPin size={10} className="text-[#B8860B]" /> Strictly Intra-Tamil Nadu Service
              </span>
            </div>
          </div>

          {/* Column 1: Navigation */}
          <div className="space-y-3">
            <h5 className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#856404]">
              Service Area
            </h5>
            <ul className="space-y-2 text-xs text-[#4B5563] font-medium">
              <li>
                <a href="#tamil-nadu-districts" className="hover:text-[#B8860B] transition-colors">
                  All 38 TN Districts
                </a>
              </li>
              <li>
                <a href="#fleet-showcase" className="hover:text-[#B8860B] transition-colors">
                  TN Fleet Categories
                </a>
              </li>
              <li>
                <a href="#popular-routes" className="hover:text-[#B8860B] transition-colors">
                  District Highway Routes
                </a>
              </li>
              <li>
                <a href="/blog" className="hover:text-[#B8860B] text-[#B8860B] font-bold transition-colors">
                  Travel Blog &amp; SEO Guides
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-[#B8860B] transition-colors">
                  One-Way Tariff Calculator
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Legal & Support */}
          <div className="space-y-3">
            <h5 className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#856404]">
              Legal &amp; Support
            </h5>
            <ul className="space-y-2 text-xs text-[#4B5563] font-medium">
              <li>
                <a href="#faq-section" className="hover:text-[#B8860B] transition-colors">
                  Frequently Asked Questions (FAQ)
                </a>
              </li>
              <li>
                <button
                  onClick={() => setTariffDetailsOpen(true)}
                  className="hover:text-[#B8860B] transition-colors text-left"
                >
                  TN Tariff Policy &amp; Rules
                </button>
              </li>
              <li>
                <a href="/privacy-policy" className="hover:text-[#B8860B] transition-colors font-semibold">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms-and-conditions" className="hover:text-[#B8860B] transition-colors font-semibold">
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a href="tel:+918610201546" className="hover:text-[#B8860B] transition-colors">
                  24/7 Helpline (+91 8610201546)
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: TN District Hub Offices */}
          <div className="space-y-3">
            <h5 className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#856404]">
              TN Hub Offices
            </h5>
            <ul className="space-y-2 text-xs text-[#4B5563] font-medium">
              <li>
                <span className="block text-[#111827] font-bold text-[10px]">Chennai HQ:</span>
                100 Mount Road, Guindy, Chennai
              </li>
              <li>
                <span className="block text-[#111827] font-bold text-[10px]">Coimbatore Hub:</span>
                Avinashi Road, Peelamedu, CBE
              </li>
              <li>
                <span className="block text-[#111827] font-bold text-[10px]">Madurai Hub:</span>
                KK Nagar Main Road, Madurai
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#E5D5B5] pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-sans text-[10px] text-[#6B7280] font-semibold">
            &copy; {new Date().getFullYear()} Aurelle Cabs Tamil Nadu. All rights reserved. Strictly serving all 38 districts of Tamil Nadu.
          </p>

          {/* Payment Badges */}
          <div className="flex items-center gap-2.5 text-[#6B7280] font-sans text-[10px] uppercase tracking-widest font-bold">
            <span className="bg-white border border-[#E5D5B5] px-2.5 py-1 rounded shadow-2xs">GPay / PhonePe</span>
            <span className="bg-white border border-[#E5D5B5] px-2.5 py-1 rounded shadow-2xs">UPI / Paytm</span>
            <span className="bg-white border border-[#E5D5B5] px-2.5 py-1 rounded shadow-2xs">Cards</span>
            <span className="bg-white border border-[#E5D5B5] px-2.5 py-1 rounded shadow-2xs">Driver Cash</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
