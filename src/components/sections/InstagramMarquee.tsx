"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";

const InstagramIcon: React.FC<{ className?: string; size?: number }> = ({ className, size = 20 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const MARQUEE_IMAGES = [
  "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1539008885128-443b237ee37d?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=400&auto=format&fit=crop",
];

export const InstagramMarquee: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let xPosition = 0;
    const baseSpeed = 0.8; // base increment per frame
    let velocityMultiplier = 1;
    let lastScrollY = typeof window !== "undefined" ? window.scrollY : 0;
    let frameId: number;

    const updateMarquee = () => {
      // Move the track to the left
      xPosition -= baseSpeed * velocityMultiplier;
      
      // Infinite loop check: if track moves past half its width, wrap around to 0
      // The track contains duplicated content, so half of its scrollWidth is the wrap point.
      const halfWidth = track.scrollWidth / 2;
      if (Math.abs(xPosition) >= halfWidth) {
        xPosition = 0;
      }
      
      gsap.set(track, { x: xPosition });
      
      // Decay velocity back to 1 (normal speed)
      velocityMultiplier += (1 - velocityMultiplier) * 0.05;
      
      frameId = requestAnimationFrame(updateMarquee);
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDiff = Math.abs(currentScrollY - lastScrollY);
      lastScrollY = currentScrollY;

      // Boost velocity on scroll (cap the multiplier to prevent insane speeds)
      velocityMultiplier = Math.min(6, 1 + scrollDiff * 0.15);
    };

    frameId = requestAnimationFrame(updateMarquee);
    window.addEventListener("scroll", handleScroll);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Double the list to make a seamless loop
  const duplicatedImages = [...MARQUEE_IMAGES, ...MARQUEE_IMAGES];

  return (
    <section
      ref={containerRef}
      className="relative w-full py-16 bg-blush/20 overflow-hidden flex flex-col items-center justify-center"
    >
      {/* Follow Us Floating Pill */}
      <div className="absolute z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-espresso text-ivory border border-champagne/20 font-sans text-xs uppercase tracking-widest font-semibold px-6 py-3.5 rounded-full shadow-2xl hover:bg-champagne hover:scale-105 transition-all duration-300"
        >
          <InstagramIcon size={14} />
          @aurelle.official &bull; Follow Us
        </a>
      </div>

      {/* Marquee Track */}
      <div className="w-full flex overflow-hidden select-none">
        <div ref={trackRef} className="flex gap-4 pr-4 py-4 flex-nowrap whitespace-nowrap">
          {duplicatedImages.map((img, idx) => (
            <div
              key={`marquee-img-${idx}`}
              className="relative aspect-square w-48 sm:w-64 overflow-hidden rounded-2xl border border-champagne/10 shadow-sm flex-shrink-0"
            >
              <Image
                src={img}
                alt="Instagram feed showcase"
                fill
                className="object-cover scale-100 hover:scale-105 transition-transform duration-500 ease-out"
                sizes="(max-w-768px) 192px, 256px"
              />
              <div className="absolute inset-0 bg-espresso/20 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <InstagramIcon size={20} className="text-ivory" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
