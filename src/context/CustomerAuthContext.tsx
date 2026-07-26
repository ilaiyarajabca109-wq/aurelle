"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  profilePic?: string;
  role: string;
}

interface CustomerAuthContextType {
  user: CustomerUser | null;
  token: string | null;
  isAuthenticated: boolean;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  authMode: "login" | "register";
  setAuthMode: (mode: "login" | "register") => void;
  accountModalOpen: boolean;
  setAccountModalOpen: (open: boolean) => void;
  userBookings: any[];
  loadingBookings: boolean;
  fetchUserBookings: () => Promise<void>;
  loginCustomer: (credentials: { identifier: string; password: string }) => Promise<{ success: boolean; error?: string }>;
  registerCustomer: (data: { name: string; phone: string; email: string; password: string; profilePic?: string; address?: string }) => Promise<{ success: boolean; error?: string }>;
  updateCustomerProfile: (data: { name?: string; phone?: string; email?: string; address?: string; profilePic?: string }) => Promise<{ success: boolean; error?: string }>;
  logoutCustomer: () => void;
  openAuthForBooking: () => void;
}

const CustomerAuthContext = createContext<CustomerAuthContextType | undefined>(undefined);

export const CustomerAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<CustomerUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("register");
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [userBookings, setUserBookings] = useState<any[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);

  // Load user session from localStorage on mount
  useEffect(() => {
    try {
      const storedToken = localStorage.getItem("aurelle_customer_token");
      const storedUser = localStorage.getItem("aurelle_customer_user");
      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
    } catch (e) {
      console.error("Failed to parse stored auth session", e);
    }
  }, []);

  const fetchUserBookings = useCallback(async () => {
    const currentUserId = user?.id;
    if (!currentUserId && !token) return;
    setLoadingBookings(true);
    try {
      const headers: any = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const res = await fetch(`/api/auth/customer/me?userId=${currentUserId || ""}`, { headers });
      const data = await res.json();

      if (data.success) {
        if (data.bookings) setUserBookings(data.bookings);
      }
    } catch (err) {
      console.error("Error fetching user bookings:", err);
    } finally {
      setLoadingBookings(false);
    }
  }, [user?.id, token]);

  useEffect(() => {
    if (user?.id || token) {
      fetchUserBookings();
    }
  }, [user?.id, token, fetchUserBookings]);

  const loginCustomer = async (credentials: { identifier: string; password: string }) => {
    try {
      const res = await fetch("/api/auth/customer/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });
      const data = await res.json();

      if (data.success && data.user && data.token) {
        setUser(data.user);
        setToken(data.token);
        localStorage.setItem("aurelle_customer_token", data.token);
        localStorage.setItem("aurelle_customer_user", JSON.stringify(data.user));
        setAuthModalOpen(false);
        return { success: true };
      } else {
        return { success: false, error: data.error || "Login failed" };
      }
    } catch (err: any) {
      return { success: false, error: err.message || "Network error" };
    }
  };

  const registerCustomer = async (data: { name: string; phone: string; email: string; password: string; profilePic?: string; address?: string }) => {
    try {
      const res = await fetch("/api/auth/customer/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const resData = await res.json();

      if (resData.success && resData.user && resData.token) {
        setUser(resData.user);
        setToken(resData.token);
        localStorage.setItem("aurelle_customer_token", resData.token);
        localStorage.setItem("aurelle_customer_user", JSON.stringify(resData.user));
        setAuthModalOpen(false);
        return { success: true };
      } else {
        return { success: false, error: resData.error || "Registration failed" };
      }
    } catch (err: any) {
      return { success: false, error: err.message || "Network error" };
    }
  };

  const updateCustomerProfile = async (data: { name?: string; phone?: string; email?: string; address?: string; profilePic?: string }) => {
    if (!user) return { success: false, error: "Not logged in" };
    try {
      const res = await fetch("/api/auth/customer/me", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, ...data }),
      });
      const resData = await res.json();

      if (resData.success && resData.user) {
        setUser(resData.user);
        localStorage.setItem("aurelle_customer_user", JSON.stringify(resData.user));
        return { success: true };
      } else {
        return { success: false, error: resData.error || "Update failed" };
      }
    } catch (err: any) {
      return { success: false, error: err.message || "Network error" };
    }
  };

  const logoutCustomer = () => {
    setUser(null);
    setToken(null);
    setUserBookings([]);
    localStorage.removeItem("aurelle_customer_token");
    localStorage.removeItem("aurelle_customer_user");
    setAccountModalOpen(false);
  };

  const openAuthForBooking = () => {
    setAuthMode("register");
    setAuthModalOpen(true);
  };

  return (
    <CustomerAuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        authModalOpen,
        setAuthModalOpen,
        authMode,
        setAuthMode,
        accountModalOpen,
        setAccountModalOpen,
        userBookings,
        loadingBookings,
        fetchUserBookings,
        loginCustomer,
        registerCustomer,
        updateCustomerProfile,
        logoutCustomer,
        openAuthForBooking,
      }}
    >
      {children}
    </CustomerAuthContext.Provider>
  );
};

export const useCustomerAuth = () => {
  const context = useContext(CustomerAuthContext);
  if (!context) {
    throw new Error("useCustomerAuth must be used within a CustomerAuthProvider");
  }
  return context;
};
