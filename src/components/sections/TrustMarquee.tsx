"use client";

import React from "react";
import { CheckCircle } from "lucide-react";

export const TrustMarquee: React.FC = () => {
  const points = [
    "Exclusively Serving All 38 Districts of Tamil Nadu",
    "Zero Inter-District Return Charges",
    "Professional Tamil Chauffeurs",
    "FASTag Toll Automated Billing",
    "24/7 District Helpline Support",
    "Transparent Per-KM Billing",
    "Sanitized Luxury Sedans & SUVs",
    "Instant SMS & Digital Invoices",
  ];

  return (
    <section className="relative bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#9A7B31] text-white py-5 overflow-hidden border-y border-[#B8860B]/30 select-none shadow-inner">
      {/* Track container */}
      <div className="flex w-max animate-marquee">
        {/* First set */}
        <div className="flex items-center gap-14 pr-14 text-[10px] uppercase font-bold tracking-[0.25em] font-sans">
          {points.map((p, idx) => (
            <div key={`m1-${idx}`} className="flex items-center gap-2">
              <CheckCircle size={13} className="stroke-[2.5] text-white" />
              <span>{p}</span>
            </div>
          ))}
        </div>
        {/* Duplicate set for loop seamless alignment */}
        <div className="flex items-center gap-14 pr-14 text-[10px] uppercase font-bold tracking-[0.25em] font-sans">
          {points.map((p, idx) => (
            <div key={`m2-${idx}`} className="flex items-center gap-2">
              <CheckCircle size={13} className="stroke-[2.5] text-white" />
              <span>{p}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
