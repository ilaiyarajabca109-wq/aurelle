"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export const SizeGuideModal: React.FC = () => {
  const { sizeGuideOpen, setSizeGuideOpen } = useCart();

  const sizeData = [
    { size: "XS", bust: "31-32", waist: "24-25", hips: "34-35", us: "0-2" },
    { size: "S", bust: "33-34", waist: "26-27", hips: "36-37", us: "4-6" },
    { size: "M", bust: "35-36", waist: "28-29", hips: "38-39", us: "8-10" },
    { size: "L", bust: "37-39", waist: "30-32", hips: "40-42", us: "12-14" },
    { size: "XL", bust: "40-42", waist: "33-36", hips: "43-45", us: "16" },
    { size: "XXL", bust: "43-45", waist: "37-40", hips: "46-48", us: "18" },
  ];

  return (
    <AnimatePresence>
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSizeGuideOpen(false)}
            className="absolute inset-0 bg-espresso/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-ivory p-6 shadow-2xl border border-champagne/20 text-espresso"
          >
            {/* Close Button */}
            <button
              onClick={() => setSizeGuideOpen(false)}
              className="absolute right-4 top-4 text-espresso/60 hover:text-espresso transition-colors duration-200"
              aria-label="Close size guide"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <div className="mb-6 pr-6">
              <h3 className="font-serif text-2xl tracking-wide text-espresso">Size Guide</h3>
              <p className="text-sm font-sans text-espresso/60 mt-1 uppercase tracking-wider">
                Measurements in Inches
              </p>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-sm">
                <thead>
                  <tr className="border-b border-champagne/30 text-espresso/50 uppercase tracking-widest text-xs">
                    <th className="py-3 px-2">Size</th>
                    <th className="py-3 px-2">US</th>
                    <th className="py-3 px-2">Bust</th>
                    <th className="py-3 px-2">Waist</th>
                    <th className="py-3 px-2">Hips</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeData.map((row) => (
                    <tr
                      key={row.size}
                      className="border-b border-champagne/10 hover:bg-blush/30 transition-colors"
                    >
                      <td className="py-3 px-2 font-medium">{row.size}</td>
                      <td className="py-3 px-2 text-espresso/80">{row.us}</td>
                      <td className="py-3 px-2 text-espresso/80">{row.bust}</td>
                      <td className="py-3 px-2 text-espresso/80">{row.waist}</td>
                      <td className="py-3 px-2 text-espresso/80">{row.hips}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer tips */}
            <div className="mt-6 border-t border-champagne/20 pt-4 text-xs text-espresso/60 space-y-2">
              <p>
                <strong>Bust:</strong> Measure around the fullest part of your chest with a soft tape.
              </p>
              <p>
                <strong>Waist:</strong> Measure around your natural waistline, keeping the tape comfortably loose.
              </p>
              <p>
                <strong>Hips:</strong> Measure around the fullest part of your hips (approx. 7-9 inches below waist).
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
