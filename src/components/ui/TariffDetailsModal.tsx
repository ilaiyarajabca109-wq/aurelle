"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Info, FileText } from "lucide-react";
import { useBooking } from "@/context/BookingContext";

export const TariffDetailsModal: React.FC = () => {
  const { tariffDetailsOpen, setTariffDetailsOpen } = useBooking();

  const rules = [
    { rule: "TN Coverage Scope", details: "Exclusive service across all 38 districts of Tamil Nadu. Strictly intra-state service (no inter-state permit charges)." },
    { rule: "Minimum Distance", details: "Charged at 130 km to 250 km minimum per day depending on selected vehicle class." },
    { rule: "Driver Bata / Allowance", details: "Daily allowances range between ₹300 and ₹500 depending on vehicle. Double Bata applies if trip exceeds 300km/day." },
    { rule: "Night Chauffeur Fee", details: "A flat ₹300 fee applies for journeys scheduled or active between 11:00 PM and 5:00 AM." },
    { rule: "Highway Toll Plaza", details: "FASTag toll charges are computed automatically and included for seamless highway plaza crossing." },
    { rule: "Cancellation Terms", details: "Free cancellation up to 6 hours prior to pickup time. 100% driver bata applies for late cancellations." }
  ];

  return (
    <AnimatePresence>
      {tariffDetailsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setTariffDetailsOpen(false)}
            className="absolute inset-0 bg-[#111827]/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white p-6 shadow-2xl border border-[#D4AF37]/30 text-[#111827]"
          >
            {/* Close Button */}
            <button
              onClick={() => setTariffDetailsOpen(false)}
              className="absolute right-4 top-4 text-[#6B7280] hover:text-[#B8860B] transition-colors duration-200"
              aria-label="Close tariff rules"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <div className="mb-6 pr-6">
              <h3 className="font-serif text-2xl tracking-wide text-[#111827] font-bold flex items-center gap-2">
                <FileText size={22} className="text-[#B8860B]" /> Tamil Nadu Tariff Terms &amp; Rules
              </h3>
              <p className="text-xs font-sans text-[#856404] mt-1 uppercase tracking-wider font-bold">
                Standard Billing &amp; Inclusions Policy
              </p>
            </div>

            {/* Rules Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs">
                <thead>
                  <tr className="border-b border-[#E5D5B5] text-[#856404] uppercase tracking-widest text-[10px] font-bold bg-[#FAF9F6]">
                    <th className="py-3 px-2">Billing Term</th>
                    <th className="py-3 px-2">Details &amp; Policy</th>
                  </tr>
                </thead>
                <tbody>
                  {rules.map((row) => (
                    <tr
                      key={row.rule}
                      className="border-b border-[#E5D5B5] hover:bg-[#FAF6ED] transition-colors"
                    >
                      <td className="py-3.5 px-2 font-bold text-[#B8860B] whitespace-nowrap">{row.rule}</td>
                      <td className="py-3.5 px-2 text-[#374151] leading-relaxed font-medium">{row.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer tips */}
            <div className="mt-6 border-t border-[#E5D5B5] pt-4 text-[10px] text-[#6B7280] flex items-start gap-2 leading-relaxed font-medium">
              <Info size={14} className="text-[#B8860B] flex-shrink-0 mt-0.5" />
              <p>
                Note: Invoices are generated digitally and sent directly via SMS &amp; WhatsApp. Pay driver directly only the amount displayed on the official Aurelle summary invoice.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
