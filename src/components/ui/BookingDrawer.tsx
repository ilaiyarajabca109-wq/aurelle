"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CheckCircle, Loader2, Calendar, MapPin, Navigation, UserCheck } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { useCustomerAuth } from "@/context/CustomerAuthContext";

export const BookingDrawer: React.FC = () => {
  const {
    bookingDrawerOpen,
    setBookingDrawerOpen,
    tripType,
    pickupCity,
    dropCity,
    pickupDate,
    pickupTime,
    passengerName,
    setPassengerName,
    passengerPhone,
    setPassengerPhone,
    passengerEmail,
    setPassengerEmail,
    selectedVehicle,
    isCalculated,
    tariffBreakdown,
    bookingReference,
    bookingStatus,
    submitBooking,
    resetBooking
  } = useBooking();

  const { user, isAuthenticated, openAuthForBooking, fetchUserBookings } = useCustomerAuth();

  useEffect(() => {
    if (bookingDrawerOpen && !isAuthenticated) {
      setBookingDrawerOpen(false);
      openAuthForBooking();
    }
  }, [bookingDrawerOpen, isAuthenticated]);

  useEffect(() => {
    if (user) {
      if (!passengerName && user.name) setPassengerName(user.name);
      if (!passengerPhone && user.phone) setPassengerPhone(user.phone);
      if (!passengerEmail && user.email) setPassengerEmail(user.email);
    }
  }, [user]);

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated || !user) {
      openAuthForBooking();
      return;
    }
    if (!passengerName || !passengerPhone) {
      alert("Please fill in passenger contact details.");
      return;
    }
    await submitBooking({
      userId: user.id,
      customerName: passengerName,
      phone: passengerPhone,
      email: passengerEmail || user.email,
      address: user.address,
    });
    fetchUserBookings();
  };

  const handleClose = () => {
    if (bookingStatus === "confirmed") {
      resetBooking();
    }
    setBookingDrawerOpen(false);
  };

  return (
    <AnimatePresence>
      {bookingDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#111827]/50 backdrop-blur-sm"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", ease: "easeInOut", duration: 0.4 }}
            className="relative flex h-full w-full max-w-md flex-col bg-white text-[#111827] shadow-2xl border-l border-[#D4AF37]/30"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E5D5B5] px-6 py-5 bg-[#FAF9F6]">
              <div className="flex items-center gap-2">
                <Navigation size={18} className="text-[#B8860B]" />
                <h3 className="font-serif text-lg font-bold tracking-wide text-[#111827]">
                  {bookingStatus === "confirmed" ? "TN Ride Confirmed" : "Review TN Tariff & Book"}
                </h3>
              </div>
              <button
                onClick={handleClose}
                className="text-[#6B7280] hover:text-[#B8860B] transition-colors duration-200"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content Drawer */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6 no-scrollbar">
              {bookingStatus === "confirmed" ? (
                // SUCCESS STATE
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center space-y-6 py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-300 flex items-center justify-center text-emerald-600 shadow-sm">
                    <CheckCircle size={36} />
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-serif text-xl font-bold text-[#111827]">Tamil Nadu Ride Confirmed!</h4>
                    <p className="text-xs text-[#4B5563] leading-relaxed max-w-xs mx-auto font-medium">
                      Your premium chauffeur cab has been reserved. A confirmation SMS &amp; WhatsApp message has been dispatched to your mobile.
                    </p>
                  </div>

                  {/* Booking ID Codebox */}
                  <div className="w-full bg-[#FAF3E0] border border-[#D4AF37]/40 rounded-2xl p-4 flex flex-col items-center gap-1 shadow-sm">
                    <span className="text-[9px] uppercase tracking-widest text-[#856404] font-bold">TN Booking Reference</span>
                    <span className="font-mono text-xl font-bold tracking-wider text-[#B8860B] select-all flex items-center gap-2">
                      {bookingReference}
                    </span>
                  </div>

                  {/* Booking Details Card */}
                  <div className="w-full bg-[#FAF9F6] border border-[#E5D5B5] rounded-2xl p-5 text-left text-xs space-y-3.5 shadow-sm">
                    <div className="flex justify-between">
                      <span className="text-[#6B7280] font-medium">TN Route:</span>
                      <span className="font-bold text-[#111827] flex items-center gap-1.5">
                        {pickupCity} &rarr; {dropCity}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B7280] font-medium">Trip Type:</span>
                      <span className="font-bold text-[#111827] capitalize">{tripType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B7280] font-medium">Date &amp; Time:</span>
                      <span className="font-bold text-[#111827]">{pickupDate} at {pickupTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B7280] font-medium">Fleet Class:</span>
                      <span className="font-bold text-[#B8860B]">{selectedVehicle.name}</span>
                    </div>
                    <div className="flex justify-between border-t border-[#E5D5B5] pt-3 font-semibold text-sm">
                      <span className="text-[#111827] font-bold">Total Fare:</span>
                      <span className="text-[#B8860B] font-bold">₹{tariffBreakdown?.grandTotal.toLocaleString()}</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-[#856404] max-w-xs leading-relaxed font-semibold bg-[#FAF3E0] p-2.5 rounded-xl border border-[#D4AF37]/40">
                    *Our Aurelle operations desk will call you to confirm your pickup details. Assigned driver name, phone number, and cab registration number will be updated under &apos;My Rides&apos; after phone confirmation.
                  </p>

                  <button
                    onClick={resetBooking}
                    className="w-full bg-[#B8860B] text-white font-sans text-xs uppercase tracking-widest font-bold py-4 rounded-xl transition-all duration-300 shadow-md shadow-[#B8860B]/20 cursor-pointer"
                  >
                    Book Another TN Ride
                  </button>
                </motion.div>
              ) : (
                // BOOKING REVIEW STATE
                <>
                  {/* Selected Vehicle details */}
                  <div className="bg-[#FAF3E0] rounded-2xl p-4 border border-[#D4AF37]/40 flex items-center gap-4 shadow-sm">
                    <div className="flex-1 space-y-1">
                      <span className="text-[8px] uppercase tracking-wider font-bold text-[#856404] block">
                        Selected Fleet Class
                      </span>
                      <h4 className="font-serif text-sm font-bold text-[#111827]">{selectedVehicle.name}</h4>
                      <p className="text-[10px] text-[#4B5563] font-medium">{selectedVehicle.tagline}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-[#6B7280] block uppercase font-bold">Base Rate</span>
                      <span className="font-mono text-xs font-bold text-[#B8860B]">₹{selectedVehicle.ratePerKm}/km</span>
                    </div>
                  </div>

                  {/* Journey overview */}
                  <div className="space-y-4">
                    <h5 className="text-[9px] uppercase tracking-widest text-[#856404] font-bold border-b border-[#E5D5B5] pb-1">
                      Journey Overview (Tamil Nadu)
                    </h5>
                    
                    <div className="grid grid-cols-2 gap-3.5 text-xs">
                      <div className="space-y-1 bg-[#FAF9F6] p-3 rounded-xl border border-[#E5D5B5]">
                        <span className="text-[9px] uppercase text-[#6B7280] font-bold flex items-center gap-1">
                          <MapPin size={10} className="text-[#B8860B]" /> Pickup
                        </span>
                        <span className="font-bold text-[#111827] block">{pickupCity}</span>
                      </div>

                      <div className="space-y-1 bg-[#FAF9F6] p-3 rounded-xl border border-[#E5D5B5]">
                        <span className="text-[9px] uppercase text-[#6B7280] font-bold flex items-center gap-1">
                          <MapPin size={10} className="text-[#B8860B]" /> TN Destination
                        </span>
                        <span className="font-bold text-[#111827] block">{dropCity}</span>
                      </div>

                      <div className="space-y-1 bg-[#FAF9F6] p-3 rounded-xl border border-[#E5D5B5] col-span-2 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Calendar size={13} className="text-[#B8860B]" />
                          <div>
                            <span className="text-[8px] uppercase text-[#6B7280] font-bold block">Schedule</span>
                            <span className="font-bold text-[#111827]">{pickupDate} at {pickupTime}</span>
                          </div>
                        </div>
                        <span className="text-[9px] bg-[#FAF3E0] text-[#856404] px-2 py-0.5 border border-[#D4AF37]/30 rounded font-bold uppercase">
                          {tripType}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Pricing Breakdown */}
                  {isCalculated && tariffBreakdown && (
                    <div className="space-y-4">
                      <h5 className="text-[9px] uppercase tracking-widest text-[#856404] font-bold border-b border-[#E5D5B5] pb-1">
                        Detailed Fare Breakdown
                      </h5>

                      <div className="bg-[#FAF9F6] rounded-2xl p-5 border border-[#D4AF37]/30 space-y-3 text-xs shadow-sm">
                        <div className="flex justify-between text-[#4B5563] font-medium">
                          <span>Base Fare ({tariffBreakdown.distanceKm} km x ₹{tariffBreakdown.ratePerKm}/km)</span>
                          <span className="font-mono font-bold text-[#111827]">₹{tariffBreakdown.baseFare.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-[#4B5563] font-medium">
                          <span>Driver Allowance (Batta)</span>
                          <span className="font-mono font-bold text-[#111827]">₹{tariffBreakdown.driverBatta.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-[#4B5563] font-medium">
                          <span>Highway FASTag Tolls (Est.)</span>
                          <span className="font-mono font-bold text-[#111827]">₹{tariffBreakdown.tollEstimate.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-[#4B5563] font-medium border-b border-[#E5D5B5] pb-3">
                          <span>GST (5%)</span>
                          <span className="font-mono font-bold text-[#111827]">₹{tariffBreakdown.gst.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-baseline font-serif text-sm font-semibold pt-1">
                          <span className="text-[#111827] font-bold">Grand Total (One-Way)</span>
                          <span className="font-serif text-base text-[#B8860B] font-bold">
                            ₹{tariffBreakdown.grandTotal.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Form for passenger details */}
                  <form onSubmit={handleConfirmBooking} className="space-y-4">
                    <div className="flex items-center justify-between border-b border-[#E5D5B5] pb-1">
                      <h5 className="text-[9px] uppercase tracking-widest text-[#856404] font-bold">
                        Passenger Contact Info
                      </h5>
                      {user && (
                        <span className="text-[9px] text-[#B8860B] font-bold flex items-center gap-1">
                          <UserCheck size={12} /> Logged in as {user.name}
                        </span>
                      )}
                    </div>

                    <div className="space-y-3">
                      {/* Pre-fill notice */}
                      {user && (
                        <div className="bg-[#FFF8E7] border border-[#E5D5B5] rounded-xl px-3 py-2 flex items-center gap-2">
                          <UserCheck size={12} className="text-[#B8860B] shrink-0" />
                          <span className="text-[9px] text-[#856404] font-semibold">
                            Pre-filled from your profile — you may edit any field below for this trip
                          </span>
                        </div>
                      )}

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-wider text-[#4B5563] font-bold">
                          Passenger Full Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. S. Karthik"
                          value={passengerName}
                          onChange={(e) => setPassengerName(e.target.value)}
                          className="bg-white border border-[#B8860B]/40 hover:border-[#B8860B] rounded-xl px-4 py-3 text-xs text-[#111827] outline-none focus:border-[#B8860B] focus:ring-2 focus:ring-[#B8860B]/20 transition-all font-medium"
                          required
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-wider text-[#4B5563] font-bold">
                          Mobile Phone Number
                        </label>
                        <input
                          type="tel"
                          placeholder="e.g. +91 98765 43210"
                          value={passengerPhone}
                          onChange={(e) => setPassengerPhone(e.target.value)}
                          className="bg-white border border-[#B8860B]/40 hover:border-[#B8860B] rounded-xl px-4 py-3 text-xs text-[#111827] outline-none focus:border-[#B8860B] focus:ring-2 focus:ring-[#B8860B]/20 transition-all font-mono font-medium"
                          required
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase tracking-wider text-[#4B5563] font-bold">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="e.g. name@gmail.com"
                          value={passengerEmail}
                          onChange={(e) => setPassengerEmail(e.target.value)}
                          className="bg-white border border-[#B8860B]/40 hover:border-[#B8860B] rounded-xl px-4 py-3 text-xs text-[#111827] outline-none focus:border-[#B8860B] focus:ring-2 focus:ring-[#B8860B]/20 transition-all font-medium"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={bookingStatus === "submitting"}
                      className="w-full bg-[#B8860B] hover:bg-[#9A7B31] text-white font-sans text-xs uppercase tracking-widest font-bold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-[#B8860B]/20 flex items-center justify-center gap-2 mt-4 cursor-pointer"
                    >
                      {bookingStatus === "submitting" ? (
                        <>
                          <Loader2 size={14} className="animate-spin text-white" />
                          <span>Dispatching Chauffeur...</span>
                        </>
                      ) : (
                        <span>Confirm TN Chauffeur Booking</span>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
