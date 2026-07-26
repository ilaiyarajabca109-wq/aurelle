"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSilkReveal } from "@/hooks/useSilkReveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const LOOKBOOK_IMAGES = [
  "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1539008885128-443b237ee37d?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
];

export const Lookbook: React.FC = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const scrollSectionRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  const revealRef = useSilkReveal<HTMLDivElement>();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const trigger = triggerRef.current;
    const scrollSection = scrollSectionRef.current;
    const progressBar = progressBarRef.current;

    if (!trigger || !scrollSection || !progressBar) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    // Calculate scroll width
    const scrollWidth = scrollSection.scrollWidth - window.innerWidth;

    const scrollAnim = gsap.fromTo(
      scrollSection,
      { x: 0 },
      {
        x: -scrollWidth - 100, // extra padding at the end
        ease: "none",
        scrollTrigger: {
          trigger: trigger,
          start: "top top",
          end: () => `+=${scrollWidth}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            // Update custom progress bar
            gsap.set(progressBar, { width: `${self.progress * 100}%` });
          },
        },
      }
    );

    return () => {
      scrollAnim.kill();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === trigger) t.kill();
      });
    };
  }, [isMobile]);

  return (
    <div
      ref={triggerRef}
      id="lookbook"
      className={`relative w-full bg-ivory text-espresso ${
        isMobile ? "" : "h-[250vh]"
      }`}
    >
      <div
        className={`${
          isMobile
            ? "py-24"
            : "w-full h-screen sticky top-0 flex flex-col justify-center overflow-hidden"
        }`}
      >
        {/* Header */}
        <div ref={revealRef} className="max-w-7xl mx-auto w-full px-6 md:px-12 mb-12">
          <span className="silk-item block text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-champagne mb-2">
            Visual Story
          </span>
          <h2 className="silk-item font-serif text-4xl md:text-5xl tracking-wide font-medium">
            Editorial Lookbook &apos;26
          </h2>
        </div>

        {/* Horizontal Scroll Images Container */}
        {isMobile ? (
          // Mobile native horizontal scroll
          <div className="flex gap-4 overflow-x-auto px-6 no-scrollbar snap-x snap-mandatory scroll-smooth">
            {LOOKBOOK_IMAGES.map((img, idx) => (
              <div
                key={`mb-look-${idx}`}
                className="flex-shrink-0 w-[280px] aspect-[3/4] relative rounded-2xl overflow-hidden snap-center border border-champagne/10"
              >
                <Image
                  src={img}
                  alt={`Lookbook model outfit ${idx + 1}`}
                  fill
                  className="object-cover"
                  sizes="280px"
                />
              </div>
            ))}
          </div>
        ) : (
          // Desktop GSAP scroll-pinned horizontal track
          <div className="relative w-full flex items-center">
            <div
              ref={scrollSectionRef}
              className="flex gap-8 pl-12 pr-24 select-none"
            >
              {LOOKBOOK_IMAGES.map((img, idx) => (
                <div
                  key={`look-${idx}`}
                  className="relative aspect-[3/4] w-[350px] md:w-[420px] overflow-hidden rounded-2xl border border-champagne/10 shadow-lg bg-blush/20 flex-shrink-0"
                >
                  <Image
                    src={img}
                    alt={`Lookbook model outfit ${idx + 1}`}
                    fill
                    className="object-cover pointer-events-none"
                    sizes="420px"
                  />
                  <div className="absolute bottom-6 left-6 text-ivory z-10 opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <span className="font-serif italic text-sm">Look 0{idx + 1}</span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/30 via-transparent to-transparent pointer-events-none" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Progress Line (Desktop only) */}
        {!isMobile && (
          <div className="max-w-7xl mx-auto w-full px-6 md:px-12 mt-12 flex flex-col gap-2">
            <div className="w-full h-[1px] bg-espresso/15 relative">
              <div
                ref={progressBarRef}
                className="absolute top-0 left-0 h-full bg-champagne w-0 transition-all duration-100"
              />
            </div>
            <div className="flex justify-between text-[10px] uppercase tracking-widest text-espresso/40 font-sans font-bold">
              <span>Shift 01</span>
              <span>Shift 05</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
