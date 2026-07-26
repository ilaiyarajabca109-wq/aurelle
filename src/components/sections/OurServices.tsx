"use client";

import React, { useEffect, useState } from "react";
import {
  Clock,
  Building2,
  Heart,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Sparkles,
  Award,
  PhoneCall,
  CalendarCheck,
  Star,
  Users
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { SAMPLE_SERVICES } from "@/data/services";
import { ServiceBookingModal } from "@/components/ServiceBookingModal";

export interface ServicePackage {
  _id?: string;
  id: string;
  title: string;
  category: "hourly" | "corporate" | "wedding" | "event";
  subtitle: string;
  description: string;
  badge: string;
  image: string;
  priceDisplay: string;
  baseFare: number;
  includedHours: number;
  includedKm: number;
  extraKmRate: number;
  extraHourRate: number;
  features: string[];
  isActive: boolean;
  sortOrder: number;
}

export function OurServices() {
  const [services, setServices] = useState<ServicePackage[]>(SAMPLE_SERVICES as any);
  const [activeTab, setActiveTab] = useState<string>("All");
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedModalPackage, setSelectedModalPackage] = useState<ServicePackage | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const { setBookingDrawerOpen, setSelectedVehicleId } = useBooking();

  const fetchServices = async () => {
    try {
      const res = await fetch("/api/services?activeOnly=true");
      const data = await res.json();
      if (data.success && Array.isArray(data.data) && data.data.length > 0) {
        setServices(data.data);
      }
    } catch (err) {
      console.error("Failed to load services:", err);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const categories = [
    { id: "All", label: "All Services", icon: Sparkles },
    { id: "hourly", label: "Hourly Rental Packages", icon: Clock },
    { id: "corporate", label: "Corporate & IT Cabs", icon: Building2 },
    { id: "wedding", label: "Weddings & VIP Events", icon: Heart },
  ];

  const filteredServices =
    activeTab === "All"
      ? services
      : services.filter((s) => s.category === activeTab);

  const handleBookPackage = (pkg: ServicePackage) => {
    setSelectedModalPackage(pkg);
    setIsModalOpen(true);
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-[#FAFAF9] text-gray-900 relative">
      
      {/* Soft Background Accents */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#FAF3E0] rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#F5E6C8] rounded-full blur-3xl opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF3E0] text-[#B8860B] border border-[#D4AF37]/40 text-xs font-extrabold uppercase tracking-widest shadow-2xs">
            <Sparkles size={14} className="text-[#B8860B]" /> Dynamic Mobility Packages
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#111827]">
            Our Dedicated <span className="text-[#B8860B] italic">White Cab</span> Services
          </h2>

          <p className="text-sm md:text-base text-gray-600 leading-relaxed font-medium">
            From flexible local hourly rentals to 24/7 corporate employee transport contracts and grand wedding fleet convoys — tailored for your exact needs.
          </p>
        </div>

        {/* Category Tabs Filter */}
        <div className="flex items-center justify-center gap-2 flex-wrap max-w-4xl mx-auto">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-5 py-2.5 rounded-2xl text-xs md:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#B8860B] text-white shadow-md scale-105"
                    : "bg-white text-gray-700 hover:bg-[#FAF3E0] hover:text-[#B8860B] border border-gray-200 shadow-2xs"
                }`}
              >
                <Icon size={15} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Service Cards Grid */}
        {loading ? (
          <div className="text-center py-16 text-gray-500 font-bold text-sm">
            Loading tailored white cab packages...
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="text-center py-16 text-gray-500 bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">
            No active packages found in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white border border-gray-200 hover:border-[#B8860B]/60 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group"
              >
                {/* Package Image & Badge Header */}
                <div className="relative h-52 overflow-hidden bg-gray-100">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 bg-[#B8860B] text-white text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    {pkg.badge || "Pristine White"}
                  </div>

                  {/* Category Pill */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-[#111827] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                    {pkg.category === "hourly"
                      ? "Hourly Package"
                      : pkg.category === "corporate"
                      ? "Corporate B2B"
                      : pkg.category === "wedding"
                      ? "Wedding Fleet"
                      : "Special Event"}
                  </div>

                  {/* Price Tag Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-gray-300 block">Package Fare</span>
                      <span className="font-serif text-xl md:text-2xl font-bold text-[#FCE7F3] drop-shadow-md">
                        {pkg.priceDisplay}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <h3 className="font-serif text-xl font-bold text-[#111827] group-hover:text-[#B8860B] transition-colors">
                      {pkg.title}
                    </h3>

                    {pkg.subtitle && (
                      <p className="text-xs font-bold text-[#B8860B]">
                        {pkg.subtitle}
                      </p>
                    )}

                    <p className="text-xs text-gray-600 leading-relaxed">
                      {pkg.description}
                    </p>

                    {/* Extra Rate Overflow Info Box (For Hourly) */}
                    {pkg.category === "hourly" && (pkg.extraKmRate > 0 || pkg.extraHourRate > 0) && (
                      <div className="bg-[#FAF3E0]/70 border border-[#E5D5B5]/70 p-3 rounded-2xl flex items-center justify-around text-center text-xs">
                        <div>
                          <span className="text-[9px] uppercase font-bold text-gray-500 block">Extra KM</span>
                          <span className="font-bold text-[#B8860B]">₹{pkg.extraKmRate}/km</span>
                        </div>
                        <div className="h-6 w-px bg-[#E5D5B5]" />
                        <div>
                          <span className="text-[9px] uppercase font-bold text-gray-500 block">Extra Hour</span>
                          <span className="font-bold text-[#B8860B]">₹{pkg.extraHourRate}/hr</span>
                        </div>
                      </div>
                    )}

                    {/* Feature Highlights List */}
                    <ul className="space-y-2 pt-2">
                      {pkg.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                          <CheckCircle2 size={15} className="text-[#B8860B] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Actions */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                    <a
                      href="tel:+919876543210"
                      className="px-3 py-2.5 rounded-xl border border-gray-300 text-gray-600 hover:text-[#111827] hover:border-gray-400 text-xs font-bold flex items-center gap-1.5 transition-all"
                      title="Speak with Package Concierge"
                    >
                      <PhoneCall size={13} />
                      <span className="hidden sm:inline">Enquire</span>
                    </a>

                    <button
                      onClick={() => handleBookPackage(pkg)}
                      className="flex-1 bg-[#B8860B] hover:bg-[#9A7B31] text-white font-extrabold px-4 py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer group/btn"
                    >
                      <CalendarCheck size={15} />
                      <span>Book Package Now</span>
                      <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Corporate & Wedding Custom Quotation Banner (Luxury White & Gold Theme) */}
        <div className="bg-gradient-to-r from-[#FAF3E0] via-white to-[#FAF3E0] border-2 border-[#E5D5B5] rounded-3xl p-8 md:p-10 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 text-gray-900">
          <div className="space-y-2.5 text-center md:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAF3E0] text-[#B8860B] border border-[#D4AF37]/40 text-[10px] font-extrabold uppercase tracking-wider shadow-2xs">
              <Building2 size={12} className="text-[#B8860B]" /> B2B Contracts &amp; Custom Marriage Convoys
            </div>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#111827]">
              Need a Custom Monthly Corporate Contract or Wedding Fleet?
            </h3>
            <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-medium">
              Our operations team handles customized IT shift rosters, corporate VIP delegate movements, and multi-vehicle white cab wedding convoys across Tamil Nadu.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
            <button
              onClick={() => {
                setSelectedModalPackage({
                  id: "custom_b2b_wedding",
                  title: "Custom Marriage & Corporate Convoy",
                  category: "wedding",
                  subtitle: "Multi-Vehicle White Cab Convoy",
                  description: "Full custom white cab fleet dispatch with VIP decorations and dedicated dispatch manager.",
                  badge: "Custom Convoy",
                  image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
                  priceDisplay: "Custom Tariff Quote",
                  baseFare: 15000,
                  includedHours: 24,
                  includedKm: 500,
                  extraKmRate: 18,
                  extraHourRate: 350,
                  features: ["Matching pristine white fleet", "Flower & VIP ribbon decoration", "Dedicated dispatch manager"],
                  isActive: true,
                  sortOrder: 1
                });
                setIsModalOpen(true);
              }}
              className="w-full sm:w-auto bg-[#B8860B] hover:bg-[#9A7B31] text-white font-extrabold px-6 py-3.5 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-md hover:shadow-lg cursor-pointer transition-all hover:scale-105"
            >
              <CalendarCheck size={16} />
              <span>Request Custom Fleet Quote</span>
            </button>
          </div>
        </div>

      </div>

      {/* Render Dedicated Service Booking Modal with OTP & Confetti */}
      <ServiceBookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        servicePackage={selectedModalPackage}
      />
    </section>
  );
}
