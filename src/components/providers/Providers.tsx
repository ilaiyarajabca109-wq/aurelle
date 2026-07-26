"use client";

import React from "react";
import { BookingProvider } from "@/context/BookingContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return <BookingProvider>{children}</BookingProvider>;
}
