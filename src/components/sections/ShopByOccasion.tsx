"use client";

import React from "react";
import Image from "next/image";
import { useSilkReveal } from "@/hooks/useSilkReveal";
import { ArrowUpRight } from "lucide-react";

interface OccasionCardProps {
  title: string;
  image: string;
  className: string;
}

const OccasionCard: React.FC<OccasionCardProps> = ({ title, image, className }) => {
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl border border-champagne/10 shadow-sm cursor-pointer ${className}`}
    >
      {/* Background Image */}
      <Image
        src={image}
        alt={`${title} fashion category`}
        fill
        className="object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
        sizes="(max-w-768px) 100vw, 50vw"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

      {/* Label and Hover Gold Pill */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="flex items-end justify-between overflow-hidden">
          <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-out">
            <span className="block text-[9px] font-sans font-bold uppercase tracking-[0.25em] text-champagne/90 mb-1">
              Occasion
            </span>
            <h3 className="font-serif text-2xl md:text-3xl text-ivory tracking-wide font-medium">
              {title}
            </h3>
          </div>

          {/* Gold explore pill sliding in on hover */}
          <div className="translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out">
            <span className="flex items-center gap-1.5 bg-champagne text-ivory font-sans text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 rounded-full shadow-lg">
              Explore
              <ArrowUpRight size={12} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ShopByOccasion: React.FC = () => {
  const revealRef = useSilkReveal<HTMLDivElement>();

  return (
    <section
      ref={revealRef}
      id="shop-by-occasion"
      className="relative w-full py-24 md:py-32 bg-ivory text-espresso overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 text-center">
          <span className="silk-item block text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-champagne mb-2">
            Curated Lines
          </span>
          <h2 className="silk-item font-serif text-4xl md:text-5xl tracking-wide font-medium">
            Shop by Occasion
          </h2>
          <div className="silk-item w-16 h-[1px] bg-champagne/40 mx-auto mt-4" />
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left Column (Tall Card) - 6 cols */}
          <div className="silk-item md:col-span-6 h-[450px] md:h-[600px] flex">
            <OccasionCard
              title="Wedding & Bridal"
              image="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop"
              className="w-full h-full"
            />
          </div>

          {/* Right Column (Stacked Cards) - 6 cols */}
          <div className="md:col-span-6 flex flex-col gap-6">
            {/* Top row - Evening */}
            <div className="silk-item h-[220px] md:h-[288px] flex">
              <OccasionCard
                title="Evening Soiree"
                image="https://images.unsplash.com/photo-1596783074918-c84cb06531ca?q=80&w=800&auto=format&fit=crop"
                className="w-full h-full"
              />
            </div>

            {/* Bottom row - 2 cols on md */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1">
              <div className="silk-item h-[220px] md:h-[288px] flex">
                <OccasionCard
                  title="Festive Ethnic"
                  image="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop"
                  className="w-full h-full"
                />
              </div>
              <div className="silk-item h-[220px] md:h-[288px] flex">
                <OccasionCard
                  title="Casual Day"
                  image="https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
