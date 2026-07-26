"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Heart, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PRODUCTS } from "@/data/products";
import { useSilkReveal } from "@/hooks/useSilkReveal";

export const NewArrivals: React.FC = () => {
  const { toggleWishlist, isInWishlist, addToCart } = useCart();
  const revealRef = useSilkReveal<HTMLDivElement>();

  // Track hovered product state to handle second image crossfade on desktop
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  return (
    <section
      ref={revealRef}
      id="new-arrivals"
      className="relative w-full py-24 md:py-32 bg-blush/25 text-espresso overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 text-center md:text-left flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="space-y-2">
            <span className="silk-item block text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-champagne">
              Just In
            </span>
            <h2 className="silk-item font-serif text-4xl md:text-5xl tracking-wide font-medium">
              New Arrivals
            </h2>
          </div>
          <p className="silk-item text-xs font-sans text-espresso/60 max-w-sm leading-relaxed text-center md:text-left">
            Explore our latest drop of occasion gowns and luxury silhouettes, intricately hand-tailored for the season.
          </p>
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {PRODUCTS.slice(0, 4).map((product) => {
            const isWishlisted = isInWishlist(product.id);
            const isHovered = hoveredProduct === product.id;

            return (
              <div
                key={product.id}
                className="silk-item group flex flex-col relative"
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                {/* Image Container (3:4 Ratio) */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-ivory border border-champagne/10 mb-4 shadow-sm">
                  {/* Default Image */}
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className={`object-cover object-center transition-all duration-700 ease-out ${
                      isHovered ? "scale-105 opacity-0" : "scale-100 opacity-100"
                    }`}
                    sizes="(max-w-768px) 50vw, 25vw"
                  />

                  {/* Hover Crossfade Image */}
                  {product.images[1] && (
                    <Image
                      src={product.images[1]}
                      alt={`${product.name} alternate view`}
                      fill
                      className={`object-cover object-center transition-all duration-700 ease-out absolute inset-0 ${
                        isHovered ? "scale-100 opacity-100" : "scale-95 opacity-0"
                      }`}
                      sizes="(max-w-768px) 50vw, 25vw"
                    />
                  )}

                  {/* "NEW" badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="text-[9px] bg-champagne text-ivory font-sans font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm">
                      New
                    </span>
                  </div>

                  {/* Wishlist Icon */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-ivory/80 backdrop-blur-sm border border-champagne/10 flex items-center justify-center text-espresso hover:text-red-700 transition-all duration-300 hover:scale-105 active:scale-95"
                    aria-label="Add to wishlist"
                  >
                    <Heart
                      size={16}
                      className={`${isWishlisted ? "fill-red-700 stroke-red-700" : "stroke-[1.5]"}`}
                    />
                  </button>

                  {/* Slide-up Add to Bag Overlay (Desktop hover trigger) */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out hidden md:block z-10">
                    <button
                      onClick={() => addToCart(product, "M", product.colors[0])}
                      className="w-full bg-espresso text-ivory text-[10px] font-sans font-bold uppercase tracking-widest py-3 rounded-full flex items-center justify-center gap-2 hover:bg-champagne transition-all duration-300 shadow-lg"
                    >
                      <ShoppingBag size={12} />
                      Quick Add
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div className="flex justify-between items-start px-1">
                  <div>
                    <h3 className="font-serif text-base tracking-wide text-espresso group-hover:text-champagne transition-colors duration-300">
                      <a href="#dress-showcase">{product.name}</a>
                    </h3>
                    <p className="text-[10px] text-espresso/50 uppercase tracking-widest mt-0.5">
                      {product.fabric}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-serif text-base text-champagne font-semibold block">
                      ${product.price}
                    </span>
                    <span className="font-sans text-[10px] text-espresso/40 line-through block">
                      ${product.mrp}
                    </span>
                  </div>
                </div>

                {/* Mobile Direct Add button */}
                <div className="mt-3 md:hidden">
                  <button
                    onClick={() => addToCart(product, "M", product.colors[0])}
                    className="w-full border border-champagne/40 bg-ivory text-espresso text-[9px] font-sans font-bold uppercase tracking-widest py-2 rounded-full flex items-center justify-center gap-1.5 active:bg-espresso active:text-ivory transition-colors"
                  >
                    <ShoppingBag size={10} />
                    Add to Bag
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
