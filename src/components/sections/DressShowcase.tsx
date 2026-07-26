"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCart } from "@/context/CartContext";
import { PRODUCTS } from "@/data/products";
import { ShoppingBag } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Select 4 showcase dresses
const SHOWCASE_PRODUCTS = [
  PRODUCTS[0], // Aura Silk Gown
  PRODUCTS[1], // Crimson Velvet Cocktail
  PRODUCTS[2], // Zardozi Bridal Lehenga
  PRODUCTS[3], // Elysian Linen Midi
];

// Custom background tints matching each dress
const BACKGROUND_TINTS = [
  "#FAF7F2", // Ivory
  "#F5ECE9", // Deep Blush
  "#F5EFE0", // Warm Gold
  "#EDF0ED", // Sage Grey
];

export const DressShowcase: React.FC = () => {
  const { addToCart } = useCart();
  const triggerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>("S");
  const [selectedColor, setSelectedColor] = useState<{ name: string; hex: string }>(
    SHOWCASE_PRODUCTS[0].colors[0]
  );

  // Refs for animation
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textContainerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Set color for first product on mount
    setSelectedColor(SHOWCASE_PRODUCTS[activeIndex].colors[0]);
  }, [activeIndex]);

  useEffect(() => {
    const trigger = triggerRef.current;
    const container = containerRef.current;
    if (!trigger || !container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    // Pin scroll trigger
    const scrollTriggerInstance = ScrollTrigger.create({
      trigger: trigger,
      start: "top top",
      end: "bottom bottom",
      pin: container,
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        // Map progress 0-1 to activeIndex 0-3
        const newIndex = Math.min(
          SHOWCASE_PRODUCTS.length - 1,
          Math.floor(progress * SHOWCASE_PRODUCTS.length)
        );
        if (newIndex !== activeIndex) {
          setActiveIndex(newIndex);
        }
      },
    });

    return () => {
      scrollTriggerInstance.kill();
    };
  }, [activeIndex]);

  // Handle slide transitions via GSAP when activeIndex changes
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    // Tween the background color of the body or parent wrapper
    gsap.to(containerRef.current, {
      backgroundColor: BACKGROUND_TINTS[activeIndex],
      duration: 0.8,
      ease: "power2.out",
    });

    // Animate Images
    imageRefs.current.forEach((ref, idx) => {
      if (!ref) return;
      if (idx === activeIndex) {
        // Enter animation for active image
        gsap.killTweensOf(ref);
        gsap.fromTo(
          ref,
          {
            opacity: 0,
            scale: 0.85,
            rotationY: 15,
            filter: "blur(10px)",
            x: 50,
          },
          {
            opacity: 1,
            scale: 1,
            rotationY: 0,
            filter: "blur(0px)",
            x: 0,
            duration: 0.9,
            ease: "power3.out",
          }
        );
      } else {
        // Exit animation for other images (drift left, fade, blur)
        gsap.killTweensOf(ref);
        gsap.to(ref, {
          opacity: 0,
          scale: 0.9,
          filter: "blur(8px)",
          x: -50,
          duration: 0.7,
          ease: "power3.in",
        });
      }
    });

    // Animate texts
    textContainerRefs.current.forEach((ref, idx) => {
      if (!ref) return;
      if (idx === activeIndex) {
        gsap.killTweensOf(ref);
        const lines = ref.querySelectorAll(".anim-line");
        gsap.fromTo(
          lines,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power4.out", stagger: 0.05 }
        );
      } else {
        gsap.killTweensOf(ref);
        gsap.to(ref, { opacity: 0, y: -20, duration: 0.5, ease: "power2.in" });
      }
    });
  }, [activeIndex]);

  const activeProduct = SHOWCASE_PRODUCTS[activeIndex];

  const handleAddToBag = () => {
    addToCart(activeProduct, selectedSize, selectedColor);
  };

  return (
    <div
      ref={triggerRef}
      id="dress-showcase"
      className="relative w-full h-[400vh] bg-ivory text-espresso"
    >
      <div
        ref={containerRef}
        className="w-full h-screen flex flex-col justify-center items-center relative overflow-hidden transition-colors duration-1000 px-6 md:px-12"
      >
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 pointer-events-none flex justify-between max-w-7xl mx-auto w-full px-6 md:px-12">
          <div className="w-[1px] h-full bg-champagne/10" />
          <div className="w-[1px] h-full bg-champagne/10 hidden md:block" />
          <div className="w-[1px] h-full bg-champagne/10" />
        </div>

        <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center z-10">
          {/* Left Column: Image Stage (6 cols on md) */}
          <div className="col-span-1 md:col-span-6 flex justify-center items-center relative h-[45vh] md:h-[70vh] perspective-1000">
            {SHOWCASE_PRODUCTS.map((product, idx) => (
              <div
                key={product.id}
                ref={(el) => {
                  imageRefs.current[idx] = el;
                }}
                className={`absolute w-full max-w-[320px] md:max-w-[420px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-champagne/20 bg-blush/40 ${
                  idx === activeIndex
                    ? "pointer-events-auto z-20"
                    : "pointer-events-none z-10 opacity-0"
                }`}
                style={{ transformStyle: "preserve-3d" }}
              >
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-w-768px) 100vw, 50vw"
                  priority={idx === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent" />
              </div>
            ))}
          </div>

          {/* Right Column: Info Desk (6 cols on md) */}
          <div className="col-span-1 md:col-span-6 flex flex-col justify-center min-h-[35vh]">
            {/* Segmented index & progress line */}
            <div className="flex items-center gap-4 mb-6">
              <span className="font-serif text-3xl md:text-4xl text-champagne">
                0{activeIndex + 1}
              </span>
              <span className="text-espresso/30 text-sm font-sans">/ 04</span>
              {/* Progress Line */}
              <div className="flex-1 h-[1px] bg-espresso/10 relative">
                <div
                  className="absolute top-0 left-0 h-full bg-champagne transition-all duration-300"
                  style={{ width: `${((activeIndex + 1) / 4) * 100}%` }}
                />
              </div>
            </div>

            {/* Carousel Content */}
            <div className="relative">
              {SHOWCASE_PRODUCTS.map((product, idx) => (
                <div
                  key={`text-${product.id}`}
                  ref={(el) => {
                    textContainerRefs.current[idx] = el;
                  }}
                  className={`${
                    idx === activeIndex ? "relative z-10 block" : "absolute inset-0 pointer-events-none hidden"
                  }`}
                >
                  <span className="anim-line block text-[10px] font-sans font-semibold uppercase tracking-[0.30em] text-champagne mb-2">
                    {product.occasion}
                  </span>
                  <h2 className="anim-line font-serif text-3xl md:text-5xl tracking-wide leading-tight mb-3">
                    {product.name}
                  </h2>
                  <p className="anim-line font-serif italic text-espresso/70 text-sm md:text-base mb-4">
                    {product.tagline}
                  </p>
                  <p className="anim-line font-sans text-xs md:text-sm text-espresso/60 leading-relaxed mb-6 max-w-md">
                    {product.description}
                  </p>

                  <div className="anim-line flex items-baseline gap-4 mb-6">
                    <span className="font-serif text-2xl text-champagne font-semibold">
                      ${product.price}
                    </span>
                    <span className="font-sans text-xs text-espresso/40 line-through">
                      ${product.mrp}
                    </span>
                    <span className="font-sans text-[10px] bg-champagne/10 text-champagne uppercase px-2 py-0.5 rounded font-semibold tracking-wider">
                      {product.fabric}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Customization (shared control elements styled cleanly) */}
            <div className="border-t border-champagne/20 pt-6 space-y-5">
              {/* Size Selector */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-espresso/60">
                  Select Size
                </span>
                <div className="flex gap-2">
                  {activeProduct.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-8 h-8 rounded-full border text-xs font-semibold flex items-center justify-center transition-all duration-300 ${
                        selectedSize === size
                          ? "bg-espresso border-espresso text-ivory"
                          : "border-champagne/20 hover:border-espresso text-espresso/70"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Swatches */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-espresso/60">
                  Select Hue
                </span>
                <div className="flex gap-3">
                  {activeProduct.colors.map((color) => (
                    <button
                      key={color.hex}
                      onClick={() => setSelectedColor(color)}
                      className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300 relative ${
                        selectedColor.hex === color.hex
                          ? "border-espresso scale-110 shadow-sm"
                          : "border-transparent hover:scale-105"
                      }`}
                      title={color.name}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-espresso/10 inline-block"
                        style={{ backgroundColor: color.hex }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Bag CTA */}
              <button
                onClick={handleAddToBag}
                className="w-full bg-espresso text-ivory font-sans text-xs uppercase tracking-widest font-semibold py-4 rounded-full flex items-center justify-center gap-2 hover:bg-champagne hover:text-ivory transition-all duration-300 shadow-md"
              >
                <ShoppingBag size={14} />
                Add to Bag — ${(activeProduct.price).toLocaleString()}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
