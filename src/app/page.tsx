"use client";

import React, { useState } from "react";
import { BookingProvider } from "@/context/BookingContext";
import { CustomerAuthProvider } from "@/context/CustomerAuthContext";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TamilNaduDistricts } from "@/components/sections/TamilNaduDistricts";
import { FleetShowcase } from "@/components/sections/FleetShowcase";
import { OurServices } from "@/components/sections/OurServices";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { PopularRoutes } from "@/components/sections/PopularRoutes";
import { BlogShowcase } from "@/components/sections/BlogShowcase";
import { SafetyStandards } from "@/components/sections/SafetyStandards";
import { BookingWorkflow } from "@/components/sections/BookingWorkflow";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustMarquee } from "@/components/sections/TrustMarquee";
import { FAQSection } from "@/components/sections/FAQSection";
import { Footer } from "@/components/sections/Footer";
import { BookingDrawer } from "@/components/ui/BookingDrawer";
import { TariffDetailsModal } from "@/components/ui/TariffDetailsModal";
import { SupportModal } from "@/components/ui/SupportModal";
import { CustomerAuthModal } from "@/components/ui/CustomerAuthModal";
import { CustomerAccountModal } from "@/components/ui/CustomerAccountModal";
import { CustomerChatDesk } from "@/components/ui/CustomerChatDesk";
import { Headphones, MessageCircle, MessagesSquare } from "lucide-react";

export default function Home() {
  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const [chatDeskOpen, setChatDeskOpen] = useState(false);

  return (
    <CustomerAuthProvider>
      <BookingProvider>
        <LenisProvider>
          <div className="relative min-h-screen bg-[#FAFAF9] text-[#111827] select-text selection:bg-[#D4AF37] selection:text-white">
            {/* Global Modals / Drawers */}
            <BookingDrawer />
            <TariffDetailsModal />
            <SupportModal isOpen={supportModalOpen} onClose={() => setSupportModalOpen(false)} />
            <CustomerAuthModal />
            <CustomerAccountModal />
            <CustomerChatDesk isOpen={chatDeskOpen} onClose={() => setChatDeskOpen(false)} />

            {/* Floating Customer & Rider Support Bar */}
            <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
              <a
                href="https://wa.me/918610201546?text=Hi%20Aurelle%20Cabs,%20I%20need%20assistance%20with%20my%20cab%20booking."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110 border-2 border-white/40"
                title="Chat on WhatsApp (+91 8610201546)"
              >
                <MessageCircle size={22} />
              </a>

              <button
                onClick={() => setChatDeskOpen(true)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110 border-2 border-white/40"
                title="Rider Chat Desk — Raise & Track Support Tickets"
              >
                <MessagesSquare size={22} />
              </button>

              <button
                onClick={() => setSupportModalOpen(true)}
                className="bg-[#B8860B] hover:bg-[#9A7B31] text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110 border-2 border-white/40"
                title="Open 24/7 Support Desk"
              >
                <Headphones size={22} className="animate-pulse" />
              </button>
            </div>

            {/* Site Sections */}
            <Navbar />
            <Hero />
            <TamilNaduDistricts />
            <FleetShowcase />
            <OurServices />
            <WhyChooseUs />
            <PopularRoutes />
            <BlogShowcase />
            <SafetyStandards />
            <BookingWorkflow />
            <Testimonials />
            <TrustMarquee />
            <FAQSection />
            <Footer />
          </div>
        </LenisProvider>
      </BookingProvider>
    </CustomerAuthProvider>
  );
}
