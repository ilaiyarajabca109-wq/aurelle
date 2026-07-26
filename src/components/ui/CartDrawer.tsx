"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    cartCount,
  } = useCart();

  const handleCheckout = () => {
    alert("Checkout initiated! Connecting to Razorpay payment gateway...");
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-espresso/40 backdrop-blur-sm"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", ease: "easeInOut", duration: 0.4 }}
            className="relative flex h-full w-full max-w-md flex-col bg-ivory text-espresso shadow-2xl border-l border-champagne/10"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-champagne/20 px-6 py-5">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-champagne" />
                <h3 className="font-serif text-xl tracking-wide">Your Bag</h3>
                <span className="text-xs bg-champagne text-ivory font-semibold px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="text-espresso/60 hover:text-espresso transition-colors duration-200"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 no-scrollbar">
              {cart.length === 0 ? (
                <div className="flex h-64 flex-col items-center justify-center space-y-4 text-center">
                  <ShoppingBag size={40} className="text-champagne/40 stroke-[1.5]" />
                  <p className="font-serif text-lg text-espresso/70">Your bag is empty</p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="font-sans text-xs uppercase tracking-widest text-champagne hover:underline"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item, index) => (
                  <motion.div
                    key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.hex}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex gap-4 border-b border-champagne/10 pb-4"
                  >
                    {/* Item Image */}
                    <div className="relative aspect-[3/4] w-20 overflow-hidden rounded-lg bg-blush">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>

                    {/* Item Info */}
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif text-sm font-medium tracking-wide">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() =>
                              removeFromCart(
                                item.product.id,
                                item.selectedSize,
                                item.selectedColor.hex
                              )
                            }
                            className="text-espresso/40 hover:text-red-700 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="text-[11px] text-espresso/50 uppercase tracking-widest mt-0.5">
                          {item.product.fabric}
                        </p>
                        <div className="flex items-center gap-3 mt-1.5 text-xs text-espresso/70">
                          <span className="bg-blush px-2 py-0.5 rounded text-[10px] font-medium border border-champagne/10">
                            Size: {item.selectedSize}
                          </span>
                          <span className="flex items-center gap-1">
                            Color:
                            <span
                              className="inline-block w-2.5 h-2.5 rounded-full border border-espresso/20"
                              style={{ backgroundColor: item.selectedColor.hex }}
                            />
                            {item.selectedColor.name}
                          </span>
                        </div>
                      </div>

                      {/* Stepper & Price */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-champagne/30 rounded-full px-2 py-0.5 bg-ivory">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedSize,
                                item.selectedColor.hex,
                                item.quantity - 1
                              )
                            }
                            className="text-espresso/60 hover:text-espresso p-1 transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedSize,
                                item.selectedColor.hex,
                                item.quantity + 1
                              )
                            }
                            className="text-espresso/60 hover:text-espresso p-1 transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <span className="font-serif text-sm font-semibold text-champagne">
                          ${(item.product.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="border-t border-champagne/20 bg-blush/30 px-6 py-6 space-y-4">
                <div className="space-y-1.5 font-sans">
                  <div className="flex justify-between text-sm text-espresso/70">
                    <span>Subtotal</span>
                    <span>${cartSubtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-espresso/70">
                    <span>Shipping</span>
                    <span className="uppercase tracking-widest text-[10px] text-green-700 font-semibold">
                      Complimentary
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-champagne/10 pt-3 text-base font-semibold text-espresso">
                    <span className="font-serif">Estimated Total</span>
                    <span className="font-serif text-champagne">${cartSubtotal.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full rounded-full bg-champagne py-3.5 text-center text-xs font-semibold uppercase tracking-widest text-ivory hover:bg-espresso hover:text-ivory transition-all duration-300 shadow-md"
                >
                  Proceed to Checkout
                </button>
                <p className="text-center text-[10px] text-espresso/40">
                  Fully secured transactions powered by Razorpay.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
