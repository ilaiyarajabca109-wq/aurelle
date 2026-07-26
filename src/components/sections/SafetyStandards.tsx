"use client";

import React from "react";
import { ShieldCheck, UserCheck, Eye, LifeBuoy } from "lucide-react";
import { useSilkReveal } from "@/hooks/useSilkReveal";

export const SafetyStandards: React.FC = () => {
  const containerRef = useSilkReveal<HTMLDivElement>();

  const standards = [
    {
      icon: <UserCheck size={28} className="text-[#B8860B]" />,
      title: "Vetted Local Chauffeurs",
      description: "Our driver partners pass thorough background verifications and possess minimum 5+ years of highway experience across Tamil Nadu routes."
    },
    {
      icon: <Eye size={28} className="text-[#B8860B]" />,
      title: "24/7 Live GPS Telematics",
      description: "Every ride is tracked live by our central control team. Instant speed limit monitoring and route deviations alerts for peace of mind."
    },
    {
      icon: <ShieldCheck size={28} className="text-[#B8860B]" />,
      title: "Sanitized & Inspected Fleets",
      description: "Vehicles undergo strict mechanical checklist audits, tire tread checks, and AC sanitization before dispatching to any district."
    },
    {
      icon: <LifeBuoy size={28} className="text-[#B8860B]" />,
      title: "24/7 TN Breakdown Support",
      description: "In the unlikely event of mechanical issues on highways, a backup cab is immediately dispatched anywhere in Tamil Nadu."
    }
  ];

  return (
    <section
      ref={containerRef}
      id="safety-standards"
      className="relative py-24 md:py-32 bg-[#FFFDF9] text-[#111827] overflow-hidden border-t border-[#D4AF37]/20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="max-w-2xl mb-16 md:mb-20">
          <span className="silk-item inline-block text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-[#856404] bg-[#FAF3E0] px-3.5 py-1 rounded-full border border-[#D4AF37]/30 mb-3">
            Zero-Compromise Highway Protection
          </span>
          <h2 className="silk-item font-serif text-3xl md:text-5xl tracking-tight leading-none mb-6 text-[#111827] font-semibold">
            Tamil Nadu Highway Safety Standards
          </h2>
          <p className="silk-item font-sans text-xs md:text-sm text-[#4B5563] leading-relaxed max-w-xl font-medium">
            Long-distance inter-district highway travel requires uncompromised driver discipline, vehicle readiness, and real-time monitoring.
          </p>
        </div>

        {/* Standards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {standards.map((std, idx) => (
            <div
              key={idx}
              className="silk-item bg-white border border-[#E5D5B5] p-8 rounded-2xl flex flex-col gap-6 hover:border-[#B8860B] transition-colors shadow-sm hover:shadow-md"
            >
              <div className="w-12 h-12 rounded-xl bg-[#FAF3E0] border border-[#D4AF37]/30 flex items-center justify-center">
                {std.icon}
              </div>
              <div className="space-y-3">
                <h3 className="font-serif text-lg font-bold text-[#111827]">
                  {std.title}
                </h3>
                <p className="font-sans text-xs text-[#4B5563] leading-relaxed font-medium">
                  {std.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
