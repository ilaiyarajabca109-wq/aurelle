"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSilkReveal } from "@/hooks/useSilkReveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const FabricCraft: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  
  // Refs for numbers
  const val1Ref = useRef<HTMLSpanElement>(null);
  const val2Ref = useRef<HTMLSpanElement>(null);
  const val3Ref = useRef<HTMLSpanElement>(null);

  const revealRef = useSilkReveal<HTMLDivElement>();

  useEffect(() => {
    const container = containerRef.current;
    const img = imageRef.current;
    if (!container || !img) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    // Slow Ken-Burns zoom on scroll
    gsap.fromTo(
      img,
      { scale: 1.1 },
      {
        scale: 1.3,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    // Number counters animation
    const counterObj = { val1: 0, val2: 0, val3: 0 };
    const counterAnim = gsap.to(counterObj, {
      val1: 120,
      val2: 100,
      val3: 45, // E.g., 45+ Master Tailors or similar
      duration: 2.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: container,
        start: "top 70%",
      },
      onUpdate: () => {
        if (val1Ref.current) val1Ref.current.innerText = Math.floor(counterObj.val1).toString();
        if (val2Ref.current) val2Ref.current.innerText = Math.floor(counterObj.val2).toString();
        if (val3Ref.current) val3Ref.current.innerText = Math.floor(counterObj.val3).toString();
      },
    });

    return () => {
      counterAnim.kill();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === container) t.kill();
      });
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="fabric-craft"
      className="relative w-full py-24 md:py-32 bg-blush/10 text-espresso overflow-hidden"
    >
      <div ref={revealRef} className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 items-center">
          
          {/* Left Column: Parallax Zoom Image (6 cols) */}
          <div className="col-span-1 md:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-champagne/15 shadow-xl bg-blush/30">
              <Image
                ref={imageRef}
                src="https://images.unsplash.com/photo-1583391265517-35bbdad01209?q=80&w=800&auto=format&fit=crop"
                alt="Intricate zari gold embroidery detail"
                fill
                className="object-cover object-center"
                sizes="(max-w-768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-espresso/5 mix-blend-multiply" />
            </div>
          </div>

          {/* Right Column: Copy & Counters (6 cols) */}
          <div className="col-span-1 md:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="silk-item block text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-champagne">
                The Atelier
              </span>
              <h2 className="silk-item font-serif text-3xl md:text-5xl tracking-wide leading-tight font-medium">
                Fabric &amp; Craft
              </h2>
              <p className="silk-item font-sans text-sm text-espresso/60 leading-relaxed max-w-md">
                Every dress is a canvas of slow-fashion heritage. We source the finest organic silks and Belgian linens, which are then passed to master craftsmen for meticulous threadwork, hand-pleating, and customized drapes.
              </p>
              <p className="silk-item font-serif italic text-espresso/70 text-sm md:text-base max-w-md">
                &ldquo;We do not assemble dresses; we drape memories in poetry.&rdquo;
              </p>
            </div>

            {/* Counter Blocks */}
            <div className="silk-item grid grid-cols-3 gap-4 border-t border-champagne/20 pt-8">
              {/* Counter 1 */}
              <div className="space-y-1 text-center md:text-left">
                <span className="font-serif text-3xl md:text-4xl text-champagne font-semibold flex items-center justify-center md:justify-start">
                  <span ref={val1Ref}>0</span>+
                </span>
                <p className="font-sans text-[9px] uppercase tracking-widest text-espresso/50 leading-tight">
                  Hours of Handwork
                </p>
              </div>

              {/* Counter 2 */}
              <div className="space-y-1 text-center md:text-left">
                <span className="font-serif text-3xl md:text-4xl text-champagne font-semibold flex items-center justify-center md:justify-start">
                  <span ref={val2Ref}>0</span>%
                </span>
                <p className="font-sans text-[9px] uppercase tracking-widest text-espresso/50 leading-tight">
                  Pure Organic Fabrics
                </p>
              </div>

              {/* Counter 3 */}
              <div className="space-y-1 text-center md:text-left">
                <span className="font-serif text-3xl md:text-4xl text-champagne font-semibold flex items-center justify-center md:justify-start">
                  <span ref={val3Ref}>0</span>+
                </span>
                <p className="font-sans text-[9px] uppercase tracking-widest text-espresso/50 leading-tight">
                  Master Artisans
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
