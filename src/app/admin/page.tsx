"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import DriverDocumentManagement from "@/components/DriverDocumentManagement";
import {
  Car,
  MapPin,
  Route as RouteIcon,
  CalendarCheck,
  Plus,
  Trash2,
  Edit,
  Save,
  Clock,
  DollarSign,
  Landmark,
  Compass,
  RefreshCw,
  Server,
  Layers,
  Upload,
  AlertCircle,
  CheckCircle2,
  Info,
  X,
  PhoneCall,
  MessageSquare,
  TrendingUp,
  Users,
  Award,
  Volume2,
  VolumeX,
  PieChart,
  BarChart3,
  Check,
  ChevronRight,
  Activity,
  Sliders,
  Calendar,
  UserCheck,
  SlidersHorizontal,
  Navigation,
  ImagePlus,
  Tag,
  Search,
  Shield,
  Lock,
  Key,
  LogOut,
  UserPlus,
  ShieldAlert,
  ShieldCheck,
  Headphones,
  BookOpen,
  FileText,
  Send,
  Menu,
  ExternalLink,
  Sparkles,
  User,
} from "lucide-react";

interface ToastState {
  type: "success" | "error" | "info";
  message: string;
}

interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions: string[];
  phone?: string;
  dob?: string;
  gender?: string;
  profilePhoto?: string;
  profilePic?: string;
}

const NAV_ITEMS = [
  { key: "analytics", label: "Dashboard (Analytics)", icon: PieChart },
  { key: "bookings", label: "Dispatch & Bookings", icon: CalendarCheck },
  { key: "customers", label: "Customers", icon: Users },
  { key: "drivers", label: "Driver Roster & Documents", icon: UserCheck },
  { key: "fleet", label: "Fleet & Pricing", icon: Car },
  { key: "routes", label: "Routes", icon: RouteIcon },
  { key: "districts", label: "Districts", icon: MapPin },
  { key: "support", label: "Support Chat", icon: Headphones },
  { key: "roles", label: "Roles & RBAC (User & Permission Management)", icon: ShieldCheck },
  { key: "blogs", label: "Blog & SEO", icon: BookOpen },
  { key: "cms", label: "CMS & Legal", icon: FileText },
];

export default function AdminPage() {
  // Authentication & Session States
  const [userToken, setUserToken] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [loginEmail, setLoginEmail] = useState("ilaiyaraja.dt@gmail.com");
  const [loginPassword, setLoginPassword] = useState("Iraja2002@");
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Tab & Data states
  const [activeTab, setActiveTab] = useState<string>("analytics");
  const [loading, setLoading] = useState(false);
  const [dbStatus, setDbStatus] = useState<string>("System Database Connected");
  const [toast, setToast] = useState<ToastState | null>(null);

  // Scroll-to-edit refs
  const fleetEditRef = useRef<HTMLFormElement | null>(null);
  const districtEditRef = useRef<HTMLFormElement | null>(null);

  const openVehicleEdit = useCallback((vehicle: any) => {
    setEditingVehicle(vehicle);
    setTimeout(() => fleetEditRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  }, []);

  const openDistrictEdit = useCallback((district: any) => {
    setEditingDistrict(district);
    setTimeout(() => districtEditRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  }, []);

  // Audio Notification Toggle & Mobile Navigation State
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const prevPendingCount = useRef<number>(0);

  // Core Data states
  const [fleet, setFleet] = useState<any[]>([]);
  const [districts, setDistricts] = useState<any[]>([]);
  const [routes, setRoutes] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);

  // Support, Blog, CMS states
  const [supportTickets, setSupportTickets] = useState<any[]>([]);
  const [blogsList, setBlogsList] = useState<any[]>([]);
  const [cmsItems, setCmsItems] = useState<any[]>([]);
  const [activeTicket, setActiveTicket] = useState<any | null>(null);
  const [chatInput, setChatInput] = useState("");
  const [editingBlog, setEditingBlog] = useState<any | null>(null);
  const [editingCmsItem, setEditingCmsItem] = useState<any | null>(null);
  const [cmsActiveTab, setCmsActiveTab] = useState<"faq" | "privacy_policy" | "terms_conditions">("faq");

  // RBAC Roles & Users states
  const [rolesList, setRolesList] = useState<any[]>([]);
  const [usersList, setUsersList] = useState<any[]>([]);
  const [editingRole, setEditingRole] = useState<any | null>(null);
  const [editingUser, setEditingUser] = useState<any | null>(null);

  // Form & Modal states
  const [editingVehicle, setEditingVehicle] = useState<any | null>(null);
  const [editingDistrict, setEditingDistrict] = useState<any | null>(null);
  const [editingBooking, setEditingBooking] = useState<any | null>(null);

  // Driver Roster & Document Management States
  const [driversList, setDriversList] = useState<any[]>([]);
  const [driverSubTab, setDriverSubTab] = useState<"roster" | "documents">("roster");
  const [regModalTab, setRegModalTab] = useState<"driver" | "vehicle" | "owner" | "attachments">("driver");
  const [driverSearchQuery, setDriverSearchQuery] = useState("");
  const [driverStatusFilter, setDriverStatusFilter] = useState("All");
  const [driverCategoryFilter, setDriverCategoryFilter] = useState("All");
  const [editingDriver, setEditingDriver] = useState<any | null>(null);
  const [isSavingDriver, setIsSavingDriver] = useState(false);
  const [driverForm, setDriverForm] = useState({
    name: "",
    phone: "",
    licenseNumber: "",
    badgeNumber: "",
    badgeExpiryDate: "",
    assignedCabNumber: "",
    isYellowBoard: true,
    chassisNumber: "",
    engineNumber: "",
    roadTaxExpiryDate: "",
    vehicleCategory: "Sedan" as "Sedan" | "SUV" | "Innova" | "Hatchback",
    vehicleModelName: "Executive White Sedan",
    experienceYears: 5,
    rating: 4.8,
    status: "Available" as "Available" | "On Duty" | "Off Duty" | "Suspended",
    districtLocation: "Chennai",
    address: "",
    isOwnerDriver: true,
    ownerName: "",
    ownerPhone: "",
    ownerEmail: "",
    ownerIdProofType: "Aadhar Card",
    gstNumber: "",
    bankAccountNo: "",
    bankIfsc: "",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80",
    totalTripsCompleted: 0,
  });

  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileForm, setProfileForm] = useState<any>({
    name: "",
    email: "",
    phone: "",
    dob: "",
    gender: "Male",
    profilePhoto: "",
    newPassword: "",
    confirmPassword: "",
  });

  const fetchDrivers = useCallback(async () => {
    try {
      const res = await fetch("/api/drivers");
      const data = await res.json();
      if (data.success) setDriversList(data.data || []);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleSaveDriver = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingDriver(true);
    try {
      const method = editingDriver?.id ? "PUT" : "POST";
      const payload = {
        ...driverForm,
        id: editingDriver?.id || undefined,
      };
      const res = await fetch("/api/drivers", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        showToast(editingDriver?.id ? "Chauffeur profile updated!" : "New chauffeur registered & onboarded!", "success");
        setEditingDriver(null);
        fetchDrivers();
      } else {
        showToast(data.error || "Failed to save driver profile", "error");
      }
    } catch (err: any) {
      showToast(err.message || "Failed to save driver profile", "error");
    } finally {
      setIsSavingDriver(false);
    }
  };

  const handleDeleteDriver = async (driverId: string) => {
    if (!confirm("Are you sure you want to remove this driver from the roster?")) return;
    try {
      const res = await fetch(`/api/drivers?id=${driverId}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        showToast("Driver removed from roster", "success");
        fetchDrivers();
      } else showToast(data.error || "Failed to delete driver", "error");
    } catch (err: any) {
      showToast(err.message, "error");
    }
  };

  const handleToggleDriverStatus = async (driver: any) => {
    const nextStatus = driver.status === "Available" ? "On Duty" : driver.status === "On Duty" ? "Off Duty" : "Available";
    try {
      const res = await fetch("/api/drivers", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: driver.id || driver._id, status: nextStatus }),
      });
      const data = await res.json();
      if (data.success) {
        showToast(`Driver status updated to ${nextStatus}`, "success");
        fetchDrivers();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const showToast = (message: string, type: "success" | "error" | "info" = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 8000);
  };

  // Synthesize Ring Sound for New Booking
  const playRingSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      const playTone = (freq: number, start: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
        gain.gain.setValueAtTime(0.35, ctx.currentTime + start);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + start);
        osc.stop(ctx.currentTime + start + duration);
      };

      playTone(587.33, 0, 0.4);
      playTone(880.0, 0.15, 0.6);
      playTone(1174.66, 0.35, 0.8);
    } catch (e) {
      console.warn("Audio chime error:", e);
    }
  };

  // Verify Session Token on Page Load & Periodically Renew
  useEffect(() => {
    const savedToken = localStorage.getItem("aurelle_admin_token");
    if (savedToken) {
      verifyUserSession(savedToken);
    }
  }, []);

  const verifyUserSession = async (token: string) => {
    try {
      const res = await fetch("/api/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success && data.user) {
        setUserToken(token);
        setCurrentUser(data.user);
        
        // Auto select first allowed tab if current active tab is not allowed
        if (!data.user.permissions.includes(activeTab) && data.user.role !== "super_admin") {
          setActiveTab(data.user.permissions[0] || "analytics");
        }

        // Auto seed database if needed and load initial data
        fetchAllData();
        fetchRolesAndUsers(token);
      } else {
        localStorage.removeItem("aurelle_admin_token");
        setUserToken(null);
        setCurrentUser(null);
      }
    } catch (err) {
      localStorage.removeItem("aurelle_admin_token");
      setUserToken(null);
      setCurrentUser(null);
    }
  };

  // Periodic polling & Session Token Renewal (Sliding Window)
  useEffect(() => {
    if (!userToken) return;

    const interval = setInterval(() => {
      fetchAllData();
    }, 7000);

    // Renew Session Token every 15 minutes
    const refreshInterval = setInterval(async () => {
      try {
        const res = await fetch("/api/auth/refresh", {
          method: "POST",
          headers: { Authorization: `Bearer ${userToken}` },
        });
        const data = await res.json();
        if (data.success && data.token) {
          localStorage.setItem("aurelle_admin_token", data.token);
          setUserToken(data.token);
        }
      } catch (e) {
        console.warn("Session renewal warning:", e);
      }
    }, 15 * 60 * 1000);

    return () => {
      clearInterval(interval);
      clearInterval(refreshInterval);
    };
  }, [userToken]);

  // Handle Login Form Submit
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setIsLoggingIn(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();

      if (data.success && data.token) {
        localStorage.setItem("aurelle_admin_token", data.token);
        setUserToken(data.token);
        setCurrentUser(data.user);
        showToast(`Welcome back, ${data.user.name}! Authenticated as ${data.user.role.toUpperCase()}`, "success");
        
        fetchAllData();
        fetchRolesAndUsers(data.token);
      } else {
        setLoginError(data.error || "Invalid credentials");
      }
    } catch (err: any) {
      setLoginError(err.message || "Failed to log in");
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("aurelle_admin_token");
    setUserToken(null);
    setCurrentUser(null);
    showToast("Logged out successfully.", "info");
  };

  // Fetch Core App Data
  const fetchAllData = async () => {
    setLoading(true);
    try {
      const seedRes = await fetch("/api/seed");
      const seedData = await seedRes.json();
      if (seedData.success) {
        setDbStatus("System Database Synced");
      } else {
        setDbStatus("Local Data Mode");
      }

      const fleetRes = await fetch("/api/fleet");
      const fleetData = await fleetRes.json();
      setFleet(fleetData.data || []);

      const distRes = await fetch("/api/districts");
      const distData = await distRes.json();
      setDistricts(distData.data || []);

      const routeRes = await fetch("/api/routes");
      const routeData = await routeRes.json();
      setRoutes(routeData.data || []);

      const bookRes = await fetch("/api/bookings");
      const bookData = await bookRes.json();
      const newBookings = bookData.data || [];

      // Trigger ring sound for incoming pending booking
      const currentPending = newBookings.filter((b: any) => b.status === "Pending").length;
      if (currentPending > prevPendingCount.current && prevPendingCount.current !== 0) {
        if (soundEnabled) {
          playRingSound();
        }
        showToast("🔔 RING ALERT! New Incoming Cab Booking Request Received!", "info");
      }
      prevPendingCount.current = currentPending;

      setBookings(newBookings);

      const suppRes = await fetch("/api/support");
      const suppData = await suppRes.json();
      if (suppData.success) setSupportTickets(suppData.data || []);

      const blogRes = await fetch("/api/blogs?all=true");
      const blogData = await blogRes.json();
      if (blogData.success) setBlogsList(blogData.data || []);

      const cmsRes = await fetch("/api/cms");
      const cmsData = await cmsRes.json();
      if (cmsData.success) setCmsItems(cmsData.data || []);
    } catch (err: any) {
      console.error("Error fetching data:", err);
      setDbStatus("Offline Mode");
    } finally {
      setLoading(false);
    }
  };

  // Support Ticket Actions
  const handleSendSupportMessage = async (ticketId: string) => {
    if (!chatInput.trim()) return;
    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "add_message",
          ticketId,
          text: chatInput,
          sender: "admin",
          senderName: currentUser?.name || "Aurelle Support Desk",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setChatInput("");
        if (data.data) {
          setActiveTicket(data.data);
          setSupportTickets((prev) => prev.map((t) => (t.ticketId === ticketId ? data.data : t)));
        }
        showToast("Message sent to customer!", "success");
      }
    } catch (e: any) {
      showToast(e.message || "Failed to send message", "error");
    }
  };

  const handleUpdateTicketStatus = async (ticketId: string, status: string) => {
    try {
      const res = await fetch("/api/support", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticketId, status }),
      });
      const data = await res.json();
      if (data.success) {
        if (activeTicket?.ticketId === ticketId) {
          setActiveTicket({ ...activeTicket, status });
        }
        setSupportTickets((prev) => prev.map((t) => (t.ticketId === ticketId ? { ...t, status } : t)));
        showToast(`Ticket status updated to ${status}`, "info");
      }
    } catch (e: any) {
      showToast(e.message || "Failed to update ticket", "error");
    }
  };

  // Blog Actions
  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog) return;
    try {
      const res = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingBlog),
      });
      const data = await res.json();
      if (data.success) {
        showToast(editingBlog._id ? "Blog post updated!" : "New blog post published!", "success");
        setEditingBlog(null);
        const blogRes = await fetch("/api/blogs?all=true");
        const blogData = await blogRes.json();
        if (blogData.success) setBlogsList(blogData.data || []);
      } else {
        showToast(data.error || "Failed to save blog post", "error");
      }
    } catch (e: any) {
      showToast(e.message || "Error saving blog post", "error");
    }
  };

  // CMS Actions
  const handleSaveCmsItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCmsItem) return;
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingCmsItem),
      });
      const data = await res.json();
      if (data.success) {
        showToast("CMS content saved successfully!", "success");
        setEditingCmsItem(null);
        const cmsRes = await fetch("/api/cms");
        const cmsData = await cmsRes.json();
        if (cmsData.success) setCmsItems(cmsData.data || []);
      } else {
        showToast(data.error || "Failed to save CMS content", "error");
      }
    } catch (e: any) {
      showToast(e.message || "Error saving CMS content", "error");
    }
  };

  const handleDeleteCmsItem = async (id: string) => {
    if (!confirm("Are you sure you want to delete this CMS item?")) return;
    try {
      const res = await fetch(`/api/cms?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        showToast("CMS item deleted.", "info");
        setCmsItems((prev) => prev.filter((i) => i._id !== id && i.id !== id));
      }
    } catch (e: any) {
      showToast(e.message || "Error deleting CMS item", "error");
    }
  };

  // Fetch RBAC Roles & Users
  const fetchRolesAndUsers = async (token?: string) => {
    const activeToken = token || userToken;
    if (!activeToken) return;

    try {
      const rolesRes = await fetch("/api/auth/roles", {
        headers: { Authorization: `Bearer ${activeToken}` },
      });
      const rolesData = await rolesRes.json();
      if (rolesData.success) setRolesList(rolesData.data || []);

      const usersRes = await fetch("/api/auth/users", {
        headers: { Authorization: `Bearer ${activeToken}` },
      });
      const usersData = await usersRes.json();
      if (usersData.success) setUsersList(usersData.data || []);
    } catch (err) {
      console.error("Error fetching roles and users:", err);
    }
  };

  // Image File Upload Helper (Base64)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (base64: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      showToast("Image size exceeds 5MB. Please upload a smaller file.", "error");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (reader.result) {
        callback(reader.result as string);
        showToast("Image processed & ready for storage!", "success");
      }
    };
    reader.readAsDataURL(file);
  };

  // Fleet CRUD Handlers
  const handleSaveVehicle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVehicle) return;

    try {
      const isNew = !fleet.some((v) => v.id === editingVehicle.id);
      const res = await fetch("/api/fleet", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingVehicle),
      });
      const data = await res.json();
      if (data.success) {
        showToast(isNew ? "New vehicle added successfully!" : "Vehicle details updated successfully!", "success");
        setEditingVehicle(null);
        fetchAllData();
      } else {
        showToast(`Save Error: ${data.error || "Failed to update vehicle"}`, "error");
      }
    } catch (err: any) {
      showToast(`Save Failed: ${err.message}`, "error");
    }
  };

  const handleDeleteVehicle = async (id: string) => {
    if (!confirm("Are you sure you want to delete this vehicle?")) return;
    try {
      const res = await fetch(`/api/fleet?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        showToast("Vehicle removed successfully!", "success");
        fetchAllData();
      } else {
        showToast(`Delete Error: ${data.error}`, "error");
      }
    } catch (err: any) {
      showToast(`Delete Failed: ${err.message}`, "error");
    }
  };

  // District CRUD Handlers
  const handleSaveDistrict = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDistrict) return;

    try {
      const isNew = !districts.some((d) => d.id === editingDistrict.id);
      const payload = {
        ...editingDistrict,
        seoKeywords: Array.isArray(editingDistrict.seoKeywords)
          ? editingDistrict.seoKeywords
          : typeof editingDistrict.seoKeywords === "string"
          ? (editingDistrict.seoKeywords as string).split(",").map((s) => s.trim()).filter(Boolean)
          : [],
        popularPlaces: Array.isArray(editingDistrict.popularPlaces)
          ? editingDistrict.popularPlaces.map((p: any) =>
              typeof p === "string"
                ? { name: p, description: "", images: [], keywords: [] }
                : {
                    ...p,
                    keywords: Array.isArray(p.keywords)
                      ? p.keywords
                      : typeof p.keywords === "string"
                      ? (p.keywords as string).split(",").map((s) => s.trim()).filter(Boolean)
                      : [],
                  }
            )
          : [],
      };

      const res = await fetch("/api/districts", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        showToast(isNew ? "New district added successfully!" : "District & Landmark details updated successfully!", "success");
        setEditingDistrict(null);
        fetchAllData();
      } else {
        showToast(`Save Error: ${data.error}`, "error");
      }
    } catch (err: any) {
      showToast(`Save Failed: ${err.message}`, "error");
    }
  };

  const handleDeleteDistrict = async (id: string) => {
    if (!confirm("Are you sure you want to delete this district?")) return;
    try {
      const res = await fetch(`/api/districts?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        showToast("District deleted successfully!", "success");
        fetchAllData();
      } else {
        showToast(`Delete Error: ${data.error}`, "error");
      }
    } catch (err: any) {
      showToast(`Delete Failed: ${err.message}`, "error");
    }
  };

  // Full Booking Edit Handler (Full Admin Access inside Modal)
  const handleSaveBookingFull = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBooking) return;

    try {
      const res = await fetch("/api/bookings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId: editingBooking.bookingId || editingBooking._id,
          ...editingBooking,
        }),
      });
      const data = await res.json();
      if (data.success) {
        showToast(`Booking ${editingBooking.bookingId} updated successfully!`, "success");
        setEditingBooking(null);
        fetchAllData();
      } else {
        showToast(`Update Error: ${data.error}`, "error");
      }
    } catch (err: any) {
      showToast(`Save Failed: ${err.message}`, "error");
    }
  };

  // Role CRUD Handlers (Super Admin Only)
  const handleSaveRole = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRole || !userToken) return;

    try {
      const res = await fetch("/api/auth/roles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userToken}`,
        },
        body: JSON.stringify(editingRole),
      });
      const data = await res.json();
      if (data.success) {
        showToast(data.message || "Role saved successfully!", "success");
        setEditingRole(null);
        fetchRolesAndUsers();
      } else {
        showToast(`Role Save Error: ${data.error}`, "error");
      }
    } catch (err: any) {
      showToast(`Role Save Failed: ${err.message}`, "error");
    }
  };

  const handleDeleteRole = async (roleId: string) => {
    if (!confirm("Are you sure you want to delete this custom role?") || !userToken) return;
    try {
      const res = await fetch(`/api/auth/roles?id=${roleId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${userToken}` },
      });
      const data = await res.json();
      if (data.success) {
        showToast("Role deleted successfully!", "success");
        fetchRolesAndUsers();
      } else {
        showToast(`Delete Error: ${data.error}`, "error");
      }
    } catch (err: any) {
      showToast(`Delete Failed: ${err.message}`, "error");
    }
  };

  // User CRUD Handlers (Super Admin Only)
  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser || !userToken) return;

    try {
      const res = await fetch("/api/auth/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userToken}`,
        },
        body: JSON.stringify(editingUser),
      });
      const data = await res.json();
      if (data.success) {
        showToast(data.message || "Admin User saved successfully!", "success");
        setEditingUser(null);
        fetchRolesAndUsers();
      } else {
        showToast(`User Save Error: ${data.error}`, "error");
      }
    } catch (err: any) {
      showToast(`User Save Failed: ${err.message}`, "error");
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm("Are you sure you want to delete this admin user?") || !userToken) return;
    try {
      const res = await fetch(`/api/auth/users?id=${userId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${userToken}` },
      });
      const data = await res.json();
      if (data.success) {
        showToast("Admin User deleted successfully!", "success");
        fetchRolesAndUsers();
      } else {
        showToast(`Delete Error: ${data.error}`, "error");
      }
    } catch (err: any) {
      showToast(`Delete Failed: ${err.message}`, "error");
    }
  };

  const openProfileEditor = () => {
    if (!currentUser) return;
    setProfileForm({
      name: currentUser.name || "",
      email: currentUser.email || "ilaiyaraja.dt@gmail.com",
      phone: currentUser.phone || "+91 9876543210",
      dob: currentUser.dob || "2002-05-15",
      gender: currentUser.gender || "Male",
      profilePhoto: currentUser.profilePhoto || currentUser.profilePic || "",
      newPassword: "",
      confirmPassword: "",
    });
    setShowProfileModal(true);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userToken) return;

    if (profileForm.newPassword && profileForm.newPassword !== profileForm.confirmPassword) {
      showToast("Passwords do not match!", "error");
      return;
    }

    try {
      const res = await fetch("/api/auth/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userToken}`,
        },
        body: JSON.stringify(profileForm),
      });
      const data = await res.json();
      if (data.success && data.user) {
        setCurrentUser((prev: any) => ({ ...prev, ...data.user }));
        showToast("Admin Profile updated successfully!", "success");
        setShowProfileModal(false);
      } else {
        showToast(data.error || "Failed to update profile", "error");
      }
    } catch (err: any) {
      showToast(err.message || "Error saving profile", "error");
    }
  };

  // Analytics Calculations
  const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalFare || 0), 0);
  const pendingCount = bookings.filter((b) => b.status === "Pending").length;
  const confirmedCount = bookings.filter((b) => b.status === "Confirmed").length;
  const completedCount = bookings.filter((b) => b.status === "Completed").length;
  const cancelledCount = bookings.filter((b) => b.status === "Cancelled").length;

  const routeStats: { [key: string]: { count: number; revenue: number } } = {};
  bookings.forEach((b) => {
    const routeKey = `${b.pickupCity} ➔ ${b.dropCity}`;
    if (!routeStats[routeKey]) {
      routeStats[routeKey] = { count: 0, revenue: 0 };
    }
    routeStats[routeKey].count += 1;
    routeStats[routeKey].revenue += b.totalFare || 0;
  });
  const sortedRoutes = Object.entries(routeStats).sort((a, b) => b[1].count - a[1].count);

  const vehicleStats: { [key: string]: number } = {};
  bookings.forEach((b) => {
    const vName = b.vehicleName || "White Sedan";
    vehicleStats[vName] = (vehicleStats[vName] || 0) + 1;
  });

  const customerStats: { [key: string]: { name: string; count: number; totalSpent: number } } = {};
  bookings.forEach((b) => {
    const phoneKey = b.phone || "Guest";
    if (!customerStats[phoneKey]) {
      customerStats[phoneKey] = { name: b.customerName || "Customer", count: 0, totalSpent: 0 };
    }
    customerStats[phoneKey].count += 1;
    customerStats[phoneKey].totalSpent += b.totalFare || 0;
  });
  const regularCustomers = Object.entries(customerStats)
    .map(([phone, data]) => ({ phone, ...data }))
    .sort((a, b) => b.count - a.count);

  // Tab Access Checking Helper
  const hasAccess = (permissionKey: string) => {
    if (!currentUser) return false;
    if (currentUser.role === "super_admin") return true;
    return currentUser.permissions.includes(permissionKey);
  };

  // Render Login Overlay if not authenticated
  if (!userToken || !currentUser) {
    return (
      <div className="min-h-screen bg-[#070A10] text-white flex items-center justify-center p-4 relative overflow-hidden font-sans">
        {/* Ambient background glow */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="bg-slate-900/90 border border-amber-500/30 rounded-3xl p-8 max-w-md w-full shadow-2xl backdrop-blur-xl relative z-10 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center text-slate-950 mx-auto shadow-lg shadow-amber-500/20">
              <Shield size={28} />
            </div>
            <h1 className="font-serif text-2xl font-bold tracking-wide">AURELLE CABS</h1>
            <p className="text-xs text-amber-400 font-mono">Control Center Authentication</p>
          </div>

          {loginError && (
            <div className="bg-red-500/10 border border-red-500/40 text-red-300 p-3 rounded-xl text-xs font-semibold flex items-center gap-2">
              <AlertCircle size={16} className="shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1.5">Admin Email</label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-4 py-3 text-xs text-white outline-none transition-all"
                placeholder="admin@aurellecabs.com"
                required
              />
            </div>

            <div>
              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1.5">Password</label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-4 py-3 text-xs text-white outline-none transition-all"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
            >
              {isLoggingIn ? <RefreshCw size={16} className="animate-spin" /> : <Lock size={16} />}
              <span>{isLoggingIn ? "Authenticating..." : "Sign In to Control Center"}</span>
            </button>
          </form>

          {/* Quick Super Admin Preset Helper */}
          <div className="pt-4 border-t border-slate-800 text-center space-y-2">
            <span className="text-[10px] text-slate-400 block">Super Admin Quick Presets</span>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setLoginEmail("ilaiyaraja.dt@gmail.com");
                  setLoginPassword("Iraja2002@");
                }}
                className="text-[11px] font-mono font-bold text-amber-400 hover:underline bg-slate-950 px-3 py-1.5 rounded-lg border border-amber-500/30 inline-block"
              >
                ilaiyaraja.dt@gmail.com (Super Admin)
              </button>
              <button
                type="button"
                onClick={() => {
                  setLoginEmail("admin@aurellecabs.com");
                  setLoginPassword("admin123");
                }}
                className="text-[11px] font-mono font-bold text-emerald-400 hover:underline bg-slate-950 px-3 py-1.5 rounded-lg border border-emerald-500/30 inline-block"
              >
                admin@aurellecabs.com (Default Admin)
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 font-sans flex flex-col lg:flex-row relative">
      
      {/* Toast Notification Banner */}
      {toast && (
        <div className={`fixed top-5 right-5 z-50 max-w-md w-full p-4 rounded-2xl shadow-2xl border flex items-start justify-between gap-3 animate-fade-in transition-all ${
          toast.type === "error"
            ? "bg-red-950/95 border-red-500/80 text-red-100"
            : toast.type === "success"
            ? "bg-emerald-950/95 border-emerald-500/80 text-emerald-100"
            : "bg-amber-950/95 border-amber-500/80 text-amber-100"
        }`}>
          <div className="flex items-start gap-3">
            {toast.type === "error" && <AlertCircle size={20} className="text-red-400 shrink-0 mt-0.5" />}
            {toast.type === "success" && <CheckCircle2 size={20} className="text-emerald-400 shrink-0 mt-0.5" />}
            {toast.type === "info" && <Info size={20} className="text-amber-400 shrink-0 mt-0.5" />}
            <div>
              <h4 className="font-bold text-xs uppercase tracking-wider mb-0.5">
                {toast.type === "error" ? "System Error" : toast.type === "success" ? "Success" : "Notification"}
              </h4>
              <p className="text-xs font-mono leading-relaxed break-words">{toast.message}</p>
            </div>
          </div>
          <button onClick={() => setToast(null)} className="text-slate-400 hover:text-white p-1 shrink-0">
            <X size={16} />
          </button>
        </div>
      )}

      {/* LEFT SIDEBAR NAVIGATION (navleftsidebar) */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 bg-slate-900/95 backdrop-blur-xl border-r border-slate-800 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static shrink-0 ${
        mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}>
        {/* Brand & Control Desk Header */}
        <div className="p-5 border-b border-slate-800/80">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-amber-500/20">
                <Server size={20} />
              </div>
              <div>
                <h1 className="font-serif text-lg font-bold text-white tracking-wide leading-tight">AURELLE CABS</h1>
                <p className="text-[10px] uppercase font-mono font-bold text-amber-400">ADMIN CONTROL DESK</p>
              </div>
            </div>
            <button onClick={() => setMobileSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white p-1">
              <X size={20} />
            </button>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5 text-[11px]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{dbStatus}</span>
            </span>
            <button
              onClick={fetchAllData}
              disabled={loading}
              className="text-amber-400 hover:underline text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw size={11} className={loading ? "animate-spin" : ""} /> Sync
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5 custom-scrollbar">
          {NAV_ITEMS.map((item) => {
            if (!hasAccess(item.key) && currentUser?.role !== "super_admin") return null;
            const isActive = activeTab === item.key;
            return (
              <button
                key={item.key}
                onClick={() => {
                  setActiveTab(item.key);
                  setMobileSidebarOpen(false);
                  if (item.key === "roles") fetchRolesAndUsers();
                }}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs transition-all cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-bold shadow-lg shadow-amber-500/20 scale-[1.01]"
                    : "bg-slate-950/40 text-slate-300 hover:text-white hover:bg-slate-800/80 border border-slate-800/60 font-semibold"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 pr-2">
                  <item.icon size={17} className={`shrink-0 ${isActive ? "text-slate-950" : "text-amber-400/90"}`} />
                  <span className="truncate text-left">{item.label}</span>
                </div>

                {item.key === "bookings" && pendingCount > 0 && (
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
                    isActive ? "bg-slate-950 text-amber-400" : "bg-amber-400 text-slate-950 animate-bounce"
                  }`}>
                    {pendingCount}
                  </span>
                )}

                {item.key === "support" && supportTickets.filter(t => t.status === "Open").length > 0 && (
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
                    isActive ? "bg-slate-950 text-amber-400" : "bg-blue-500 text-white"
                  }`}>
                    {supportTickets.filter(t => t.status === "Open").length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Sidebar Footer: System Chime & Status Controls */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/90 space-y-2">
          <button
            onClick={() => {
              setSoundEnabled(!soundEnabled);
              if (!soundEnabled) playRingSound();
            }}
            className={`w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-bold transition-all text-xs border cursor-pointer ${
              soundEnabled
                ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-400"
                : "bg-slate-800 border-slate-700 text-slate-400"
            }`}
          >
            {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span>{soundEnabled ? "Ring Sound ON" : "Sound Muted"}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Overlay Back-drop */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* MAIN CONTENT COLUMN */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Header Bar for Mobile Toggle, Active Screen & Top Right User Profile Badge */}
        <header className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-6 py-3.5 sticky top-0 z-20 shadow-md flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden bg-slate-800 hover:bg-slate-700 text-white p-2 rounded-xl border border-slate-700 cursor-pointer"
            >
              <Menu size={18} />
            </button>
            <div>
              <h2 className="font-serif text-base sm:text-lg font-bold text-white flex items-center gap-2">
                {activeTab === "analytics" && "Dashboard (Analytics)"}
                {activeTab === "bookings" && "Dispatch & Bookings Desk"}
                {activeTab === "customers" && "Customer Directory & Rider Roster"}
                {activeTab === "drivers" && "Driver Roster & Document Center"}
                {activeTab === "fleet" && "Fleet & Vehicle Pricing Manager"}
                {activeTab === "routes" && "Popular Outstation Routes"}
                {activeTab === "districts" && "District & Destination Manager"}
                {activeTab === "support" && "Customer Support Chat Desk"}
                {activeTab === "roles" && "Roles & RBAC Access Management"}
                {activeTab === "blogs" && "Blog & SEO Knowledge Base"}
                {activeTab === "cms" && "CMS & Legal Policy Manager"}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchAllData}
              disabled={loading}
              className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <RefreshCw size={13} className={loading ? "animate-spin text-amber-400" : ""} />
              <span className="hidden sm:inline">Refresh Data</span>
            </button>

            {/* TOP RIGHT CORNER: USER PROFILE CARD & MODAL TRIGGER */}
            <div className="flex items-center gap-2 border-l border-slate-800 pl-3">
              <button
                onClick={() => openProfileEditor()}
                className="flex items-center gap-2 bg-slate-950/80 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/40 px-3 py-1.5 rounded-2xl transition-all cursor-pointer group"
                title="Click to Edit Admin Profile Settings"
              >
                {currentUser.profilePhoto || currentUser.profilePic ? (
                  <img
                    src={currentUser.profilePhoto || currentUser.profilePic}
                    alt={currentUser.name}
                    className="w-7 h-7 rounded-xl object-cover border border-amber-500/40 shrink-0"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 font-extrabold flex items-center justify-center text-xs shrink-0 shadow-md shadow-amber-500/20">
                    {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : "A"}
                  </div>
                )}
                <div className="text-left hidden md:block min-w-0 pr-1">
                  <span className="font-bold text-white text-xs block truncate leading-tight group-hover:text-amber-400">
                    {currentUser.name}
                  </span>
                  <span className="text-[9px] text-amber-400 uppercase font-mono font-bold tracking-wider block">
                    {currentUser.role === "super_admin" ? "Super Admin" : currentUser.role}
                  </span>
                </div>
                <User size={13} className="text-slate-400 group-hover:text-amber-400 shrink-0" />
              </button>

              <button
                onClick={handleLogout}
                title="Logout System"
                className="text-slate-400 hover:text-red-400 p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 transition-colors shrink-0 cursor-pointer"
              >
                <LogOut size={15} />
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="p-6 max-w-7xl w-full mx-auto space-y-6 flex-1">

        {/* TAB 1: ANALYTICAL DASHBOARD */}
        {activeTab === "analytics" && hasAccess("analytics") && (
          <div className="space-y-8 animate-fade-in">
            
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-3xl space-y-1 shadow-lg">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-[10px] uppercase font-bold tracking-wider">Gross Revenue</span>
                  <DollarSign size={16} className="text-amber-400" />
                </div>
                <div className="text-2xl font-bold font-serif text-white">₹{totalRevenue.toLocaleString()}</div>
                <span className="text-[10px] text-emerald-400 font-medium">All completed &amp; active trips</span>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-5 rounded-3xl space-y-1 shadow-lg">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-[10px] uppercase font-bold tracking-wider">Pending Call Requests</span>
                  <PhoneCall size={16} className="text-amber-400" />
                </div>
                <div className="text-2xl font-bold font-serif text-amber-400">{pendingCount}</div>
                <span className="text-[10px] text-amber-300 font-medium">Requires dispatch confirmation</span>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-5 rounded-3xl space-y-1 shadow-lg">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-[10px] uppercase font-bold tracking-wider">Confirmed Cabs</span>
                  <CheckCircle2 size={16} className="text-emerald-400" />
                </div>
                <div className="text-2xl font-bold font-serif text-emerald-400">{confirmedCount}</div>
                <span className="text-[10px] text-slate-400 font-medium">Driver assigned &amp; en route</span>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-5 rounded-3xl space-y-1 shadow-lg">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-[10px] uppercase font-bold tracking-wider">Completed Trips</span>
                  <Award size={16} className="text-blue-400" />
                </div>
                <div className="text-2xl font-bold font-serif text-blue-400">{completedCount}</div>
                <span className="text-[10px] text-slate-400 font-medium">Successful trip dropoffs</span>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-5 rounded-3xl space-y-1 shadow-lg">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-[10px] uppercase font-bold tracking-wider">Cancelled Trips</span>
                  <AlertCircle size={16} className="text-red-400" />
                </div>
                <div className="text-2xl font-bold font-serif text-red-400">{cancelledCount}</div>
                <span className="text-[10px] text-slate-400 font-medium">Cancelled by rider/admin</span>
              </div>
            </div>

            {/* Peak Hour Visual Line Chart */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <TrendingUp size={18} className="text-amber-400" />
                  <h3 className="font-serif text-lg font-bold text-white">Peak Hour Demand Analysis</h3>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">24-Hour Trend</span>
              </div>

              <div className="relative pt-4">
                <svg className="w-full h-44 overflow-visible" viewBox="0 0 1000 120">
                  <defs>
                    <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 0 100 Q 200 90 400 40 T 800 20 T 1000 70 L 1000 120 L 0 120 Z"
                    fill="url(#areaGradient)"
                  />
                  <path
                    d="M 0 100 Q 200 90 400 40 T 800 20 T 1000 70"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="3"
                  />
                  <g>
                    <circle cx="400" cy="40" r="6" fill="#F59E0B" />
                    <circle cx="400" cy="40" r="3.5" fill="#FFF" />
                    <circle cx="800" cy="20" r="7" fill="#10B981" />
                    <circle cx="800" cy="20" r="4" fill="#FFF" />
                  </g>
                </svg>

                <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-3 px-2">
                  <span>06:00 AM</span>
                  <span>09:00 AM</span>
                  <span>12:00 PM (Peak)</span>
                  <span>03:00 PM</span>
                  <span>06:00 PM</span>
                  <span>09:00 PM (Current)</span>
                </div>
              </div>
            </div>

            {/* High Booking Routes & Fleet Share Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <RouteIcon size={18} className="text-amber-400" />
                    <h3 className="font-serif text-lg font-bold text-white">Top High-Booking Travel Routes</h3>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Route Graph</span>
                </div>

                {sortedRoutes.length === 0 ? (
                  <div className="text-center py-8 text-slate-400 text-xs">No route analytics yet.</div>
                ) : (
                  <div className="space-y-4">
                    {sortedRoutes.map(([route, stats], idx) => {
                      const maxCount = sortedRoutes[0][1].count || 1;
                      const percentage = Math.round((stats.count / maxCount) * 100);
                      return (
                        <div key={route} className="space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-white font-serif flex items-center gap-2">
                              <span className="w-5 h-5 rounded bg-amber-500/20 text-amber-400 text-[10px] font-bold flex items-center justify-center">
                                #{idx + 1}
                              </span>
                              {route}
                            </span>
                            <span className="text-amber-400 font-mono">₹{stats.revenue.toLocaleString()} ({stats.count} trips)</span>
                          </div>
                          <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800">
                            <div
                              className="bg-gradient-to-r from-amber-500 to-amber-300 h-full rounded-full transition-all duration-700"
                              style={{ width: `${Math.max(percentage, 15)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <BarChart3 size={18} className="text-amber-400" />
                    <h3 className="font-serif text-lg font-bold text-white">White Fleet Category Share</h3>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Category Share</span>
                </div>

                {Object.keys(vehicleStats).length === 0 ? (
                  <div className="text-center py-8 text-slate-400 text-xs">No vehicle data available.</div>
                ) : (
                  <div className="flex flex-col sm:flex-row items-center gap-6 py-2">
                    <div className="relative w-36 h-36 shrink-0">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#1E293B"
                          strokeWidth="3.8"
                        />
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#F59E0B"
                          strokeWidth="3.8"
                          strokeDasharray="75, 100"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-xl font-bold font-serif text-white">{bookings.length}</span>
                        <span className="text-[9px] uppercase font-bold text-slate-400">Total Bookings</span>
                      </div>
                    </div>

                    <div className="space-y-3 flex-1 w-full">
                      {Object.entries(vehicleStats).map(([vName, count], idx) => {
                        const colors = ["bg-amber-400", "bg-emerald-400", "bg-blue-400", "bg-purple-400"];
                        const percent = Math.round((count / (bookings.length || 1)) * 100);
                        return (
                          <div key={vName} className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <span className={`w-3 h-3 rounded-full ${colors[idx % colors.length]}`} />
                              <span className="text-white font-medium">{vName}</span>
                            </div>
                            <span className="font-mono font-bold text-slate-300">{count} cabs ({percent}%)</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Customer Directory */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Users size={18} className="text-amber-400" />
                  <h3 className="font-serif text-lg font-bold text-white">Regular &amp; Frequent Customer Directory</h3>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Auto Detected</span>
              </div>

              {regularCustomers.length === 0 ? (
                <div className="text-center py-8 text-slate-400 text-xs">No customer directory data available.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {regularCustomers.map((cust) => (
                    <div key={cust.phone} className="bg-slate-950/60 border border-slate-800 p-4 rounded-2xl space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-serif font-bold text-sm text-white block">{cust.name}</span>
                          <span className="font-mono text-xs text-amber-400">{cust.phone}</span>
                        </div>
                        {cust.count > 1 ? (
                          <span className="text-[9px] uppercase font-bold bg-amber-500 text-slate-950 px-2 py-0.5 rounded shadow">
                            VIP Regular
                          </span>
                        ) : (
                          <span className="text-[9px] uppercase font-bold bg-slate-800 text-slate-300 px-2 py-0.5 rounded">
                            New Rider
                          </span>
                        )}
                      </div>

                      <div className="flex justify-between text-xs pt-2 border-t border-slate-800/80 text-slate-400">
                        <span>{cust.count} Cab Bookings</span>
                        <span className="font-bold text-white">Total ₹{cust.totalSpent.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 2: FULL BOOKING MANAGEMENT & DISPATCH DESK */}
        {activeTab === "bookings" && hasAccess("bookings") && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white">Full Booking Management &amp; Dispatch Desk</h2>
                <p className="text-xs text-slate-400">Full admin access to edit every detail of any booking.</p>
              </div>
              <button
                onClick={fetchAllData}
                className="text-xs font-bold text-amber-400 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl flex items-center gap-2"
              >
                <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh Live Desk
              </button>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-slate-400 uppercase tracking-widest text-[9px] border-b border-slate-800">
                    <tr>
                      <th className="p-4">Booking Ref</th>
                      <th className="p-4">Customer Info</th>
                      <th className="p-4">Travel Route</th>
                      <th className="p-4">Assigned Vehicle</th>
                      <th className="p-4">Est. Distance &amp; Fare</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-center">Admin Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {bookings.map((b) => (
                      <tr key={b.bookingId || b._id} className="hover:bg-slate-800/40 transition-colors">
                        
                        <td className="p-4 font-mono font-bold text-amber-400">
                          {b.bookingId}
                          <span className="block text-[9px] font-normal text-slate-500">
                            {b.createdAt ? new Date(b.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                          </span>
                        </td>

                        <td className="p-4">
                          <span className="font-bold text-white text-sm block">{b.customerName}</span>
                          <span className="font-mono text-amber-300 font-semibold">{b.phone}</span>
                        </td>

                        <td className="p-4">
                          <span className="font-semibold text-white block">{b.pickupCity} &rarr; {b.dropCity}</span>
                          <span className="text-slate-400">{b.pickupDate} at {b.pickupTime} ({b.tripType})</span>
                        </td>

                        {/* Assigned Vehicle Column — Streamlined with inline vehicle name */}
                        <td className="p-4">
                          <span className="font-semibold text-slate-200 block">{b.vehicleName}</span>
                        </td>

                        <td className="p-4">
                          <span className="font-serif font-bold text-amber-400 text-sm block">₹{b.totalFare}</span>
                          <span className="text-[10px] text-slate-400">{b.estimatedDistanceKm || 150} km estimated</span>
                        </td>

                        <td className="p-4">
                          <span
                            className={`text-[9px] font-bold uppercase px-2.5 py-1 rounded-full border ${
                              b.status === "Confirmed"
                                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                                : b.status === "Completed"
                                ? "bg-blue-500/10 text-blue-400 border-blue-500/30"
                                : b.status === "Cancelled"
                                ? "bg-red-500/10 text-red-400 border-red-500/30"
                                : "bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse"
                            }`}
                          >
                            {b.status}
                          </span>
                        </td>

                        <td className="p-4">
                          <div className="flex items-center justify-center gap-2">
                            
                            {/* FULL EDIT BOOKING BUTTON */}
                            <button
                              onClick={() => setEditingBooking(b)}
                              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 shadow-sm cursor-pointer"
                              title="Edit Full Booking Details"
                            >
                              <Edit size={13} />
                              <span>Edit Full Booking</span>
                            </button>

                            <a
                              href={`tel:${b.phone}`}
                              className="bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-400 p-2 rounded-xl text-xs font-bold flex items-center gap-1 shadow-sm"
                              title="Call Customer"
                            >
                              <PhoneCall size={14} />
                            </a>

                            <a
                              href={`https://wa.me/91${b.phone.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(b.customerName)},%20this%20is%20Aurelle%20Cabs.%20Regarding%20your%20cab%20booking%20${b.bookingId}...`}
                              target="_blank"
                              rel="noreferrer"
                              className="bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 p-2 rounded-xl text-xs font-bold flex items-center gap-1"
                              title="WhatsApp Customer"
                            >
                              <MessageSquare size={14} />
                            </a>

                          </div>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {bookings.length === 0 && (
                <div className="text-center py-12 text-slate-400 text-xs">
                  No bookings received yet. Bookings made on Customer App (`http://localhost:3000`) will ring &amp; appear here live!
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: WHITE FLEET & PRICING */}
        {activeTab === "fleet" && hasAccess("fleet") && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white">White Cab Fleet Manager</h2>
                <p className="text-xs text-slate-400">Manage white fleet cabs, seating specs, and per-km pricing.</p>
              </div>
              <button
                onClick={() =>
                  openVehicleEdit({
                    id: `cab-${Date.now().toString().slice(-4)}`,
                    name: "",
                    category: "Sedan",
                    tagline: "Pristine White Luxury Cab",
                    description: "Clean, AC white cab with professional driver.",
                    color: "Pristine White",
                    images: [],
                    ratePerKm: 14,
                    driverBattaPerDay: 400,
                    minKmPerDay: 250,
                    seatingCapacity: 4,
                    baggageCapacity: 3,
                    features: ["White Exterior Guarantee", "AC & Clean Interiors"],
                  })
                }
                className="bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-md hover:scale-[1.02] transition-transform"
              >
                <Plus size={16} /> Create New Vehicle Tier
              </button>
            </div>

            {/* Fleet Form */}
            {editingVehicle && (
              <form
                ref={fleetEditRef}
                onSubmit={handleSaveVehicle}
                className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 space-y-4 shadow-2xl"
              >
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h3 className="font-serif text-lg font-bold text-white">
                    {editingVehicle._id ? "Edit Vehicle Specs & Tier" : "Create New Vehicle Tier"}
                  </h3>
                  <button type="button" onClick={() => setEditingVehicle(null)} className="text-slate-400 hover:text-white">
                    <X size={18} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Cab Model Name</label>
                    <input
                      type="text"
                      value={editingVehicle.name || ""}
                      onChange={(e) => setEditingVehicle({ ...editingVehicle, name: e.target.value })}
                      placeholder="e.g. Swift Dzire White Edition"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Category</label>
                    <select
                      value={editingVehicle.category || "Sedan"}
                      onChange={(e) => setEditingVehicle({ ...editingVehicle, category: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                    >
                      <option value="Hatchback">Hatchback (4 Seats)</option>
                      <option value="Sedan">Sedan (4 Seats)</option>
                      <option value="SUV">SUV (6-7 Seats)</option>
                      <option value="Premium">Premium Luxury (7+ Seats)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Rate Per KM (₹)</label>
                    <input
                      type="number"
                      value={editingVehicle.ratePerKm || 14}
                      onChange={(e) => setEditingVehicle({ ...editingVehicle, ratePerKm: Number(e.target.value) })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-amber-400 font-bold outline-none focus:border-amber-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Driver Batta / Day (₹)</label>
                    <input
                      type="number"
                      value={editingVehicle.driverBattaPerDay || 400}
                      onChange={(e) => setEditingVehicle({ ...editingVehicle, driverBattaPerDay: Number(e.target.value) })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Seating Capacity</label>
                    <input
                      type="number"
                      value={editingVehicle.seatingCapacity || 4}
                      onChange={(e) => setEditingVehicle({ ...editingVehicle, seatingCapacity: Number(e.target.value) })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Baggage Capacity</label>
                    <input
                      type="number"
                      value={editingVehicle.baggageCapacity || 3}
                      onChange={(e) => setEditingVehicle({ ...editingVehicle, baggageCapacity: Number(e.target.value) })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                      required
                    />
                  </div>
                </div>

                {/* Upload Image Section */}
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Vehicle Image</span>
                    <label className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-400 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5">
                      <Upload size={14} /> Upload Image
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(e, (base64) =>
                            setEditingVehicle({ ...editingVehicle, images: [base64] })
                          )
                        }
                      />
                    </label>
                  </div>

                  {editingVehicle.images?.[0] && (
                    <div className="flex items-center gap-4 bg-slate-950 p-3 rounded-2xl border border-slate-800">
                      <img src={editingVehicle.images[0]} alt="" className="w-24 h-16 object-cover rounded-xl border border-amber-500/30" />
                      <div className="text-xs space-y-1">
                        <span className="text-emerald-400 font-semibold block">Image Preview</span>
                        <span className="text-[10px] text-slate-400 block">Uploaded and ready to save</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingVehicle(null)}
                    className="px-4 py-2 rounded-xl border border-slate-700 text-xs text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-amber-500 text-slate-950 font-bold px-5 py-2 rounded-xl text-xs flex items-center gap-1.5"
                  >
                    <Save size={14} /> Save Vehicle Details
                  </button>
                </div>
              </form>
            )}

            {/* Fleet Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {fleet.map((v) => (
                <div key={v.id || v._id} className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 shadow-xl flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="h-40 w-full rounded-2xl overflow-hidden bg-slate-950 relative border border-slate-800">
                      <img src={v.images?.[0]} alt={v.name} className="w-full h-full object-cover" />
                      <span className="absolute top-2 right-2 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-xl text-[10px] font-bold text-amber-400 border border-amber-500/30">
                        ₹{v.ratePerKm}/km
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif font-bold text-lg text-white">{v.name}</h3>
                      <p className="text-xs text-slate-400">{v.seatingCapacity} Seats &bull; {v.baggageCapacity} Bags &bull; Driver Batta ₹{v.driverBattaPerDay}/day</p>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                    <button
                      onClick={() => openVehicleEdit(v)}
                      className="bg-slate-800 text-amber-400 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-slate-700"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteVehicle(v.id || v._id)}
                      className="bg-red-500/10 text-red-400 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-red-500/20"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: CHAUFFEUR FLEET, DRIVERS & DOCUMENT MANAGEMENT */}
        {activeTab === "drivers" && (hasAccess("drivers") || hasAccess("fleet") || currentUser?.role === "super_admin") && (
          <div className="space-y-6 animate-fade-in">
            {/* Section Header with Sub-tab Switcher */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white flex items-center gap-2">
                  <UserCheck size={24} className="text-amber-400" /> Driver &amp; Chauffeur Fleet Management
                </h2>
                <p className="text-xs text-slate-400">
                  Manage chauffeur roster, document compliance, fleet owners, and vehicle assignments.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {/* Sub-Tab Switcher */}
                <div className="flex gap-1 bg-slate-900 border border-slate-800 rounded-2xl p-1.5">
                  <button
                    onClick={() => setDriverSubTab("roster")}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${driverSubTab === "roster" ? "bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-md" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}
                  >
                    👥 Roster
                  </button>
                  <button
                    onClick={() => setDriverSubTab("documents")}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${driverSubTab === "documents" ? "bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-md" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}
                  >
                    📄 Documents
                  </button>
                </div>

                {driverSubTab === "roster" && (
                  <button
                    onClick={() => {
                      setRegModalTab("driver");
                      setEditingDriver({ id: "", name: "", phone: "", licenseNumber: "", assignedCabNumber: "", vehicleCategory: "Sedan", vehicleModelName: "Executive White Sedan", experienceYears: 5, rating: 4.8, status: "Available", districtLocation: "Chennai", photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80", totalTripsCompleted: 0 });
                      setDriverForm({
                        name: "", phone: "", licenseNumber: "", badgeNumber: "", badgeExpiryDate: "",
                        assignedCabNumber: "", isYellowBoard: true, chassisNumber: "", engineNumber: "", roadTaxExpiryDate: "",
                        vehicleCategory: "Sedan", vehicleModelName: "Executive White Sedan", experienceYears: 5, rating: 4.8,
                        status: "Available", districtLocation: "Chennai", address: "", isOwnerDriver: true,
                        ownerName: "", ownerPhone: "", ownerEmail: "", ownerIdProofType: "Aadhar Card", gstNumber: "",
                        bankAccountNo: "", bankIfsc: "", photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80", totalTripsCompleted: 0,
                      });
                    }}
                    className="bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md hover:scale-[1.02] transition-transform cursor-pointer"
                  >
                    <UserPlus size={16} /> Register New Chauffeur
                  </button>
                )}
              </div>
            </div>

            {/* ── ROSTER SUB-TAB CONTENT ── */}
            {driverSubTab === "roster" && (
              <div className="space-y-6">
                {/* Metrics Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Drivers</span>
                    <span className="font-serif text-2xl font-bold text-white">{driversList.length}</span>
                    <span className="text-[10px] text-amber-400 block font-medium">Registered Chauffeurs</span>
                  </div>

                  <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-4 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-emerald-400 block">Available Now</span>
                    <span className="font-serif text-2xl font-bold text-emerald-400">
                      {driversList.filter((d) => d.status === "Available").length}
                    </span>
                    <span className="text-[10px] text-emerald-300 block font-medium">Ready for Dispatch</span>
                  </div>

                  <div className="bg-slate-900 border border-blue-500/30 rounded-2xl p-4 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-blue-400 block">On Duty (In Trip)</span>
                    <span className="font-serif text-2xl font-bold text-blue-400">
                      {driversList.filter((d) => d.status === "On Duty").length}
                    </span>
                    <span className="text-[10px] text-blue-300 block font-medium">Active Rides</span>
                  </div>

                  <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-4 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-amber-400 block">Avg Chauffeur Rating</span>
                    <span className="font-serif text-2xl font-bold text-amber-400">4.9 ★</span>
                    <span className="text-[10px] text-amber-300 block font-medium">Top Rated Fleet</span>
                  </div>
                </div>

                {/* Driver Roster Table */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-950 border-b border-slate-800 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                          <th className="p-4">Chauffeur &amp; Contact</th>
                          <th className="p-4">Assigned Vehicle</th>
                          <th className="p-4">License &amp; Badge</th>
                          <th className="p-4">Base City</th>
                          <th className="p-4">Experience</th>
                          <th className="p-4">Duty Status</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {driversList.length === 0 ? (
                          <tr><td colSpan={7} className="p-8 text-center text-slate-500">No chauffeurs registered yet. Click &quot;Register New Chauffeur&quot; above to add one.</td></tr>
                        ) : driversList.map((d) => (
                          <tr key={d.id || d._id} className="hover:bg-slate-800/40 transition-colors">
                            <td className="p-4">
                              <div className="flex items-center gap-3">
                                {d.photo ? (
                                  <img src={d.photo} alt={d.name} className="w-9 h-9 rounded-full object-cover border border-amber-500/50" />
                                ) : (
                                  <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-amber-400 font-bold">
                                    {d.name?.slice(0, 2).toUpperCase()}
                                  </div>
                                )}
                                <div>
                                  <span className="font-bold text-white block">{d.name}</span>
                                  <span className="text-amber-300 font-mono text-[11px]">{d.phone}</span>
                                </div>
                              </div>
                            </td>
                            <td className="p-4">
                              <span className="font-semibold text-slate-200 block">{d.assignedCabNumber || "Unassigned"}</span>
                              <span className="text-[10px] text-slate-400">{d.vehicleModelName || d.vehicleCategory}</span>
                            </td>
                            <td className="p-4">
                              <span className="font-mono text-slate-300 block">{d.licenseNumber}</span>
                              {d.badgeNumber && <span className="text-[9px] text-amber-400 font-bold block">Badge: {d.badgeNumber}</span>}
                            </td>
                            <td className="p-4 text-slate-300 font-semibold">{d.districtLocation || "Chennai"}</td>
                            <td className="p-4 text-slate-300">{d.experienceYears} Years</td>
                            <td className="p-4">
                              <span className={`text-[9px] font-bold uppercase px-2.5 py-1 rounded-full border ${
                                d.status === "Available" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" :
                                d.status === "On Duty" ? "bg-blue-500/10 text-blue-400 border-blue-500/30" :
                                "bg-slate-800 text-slate-400 border-slate-700"
                              }`}>
                                {d.status}
                              </span>
                            </td>
                            <td className="p-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  onClick={() => handleToggleDriverStatus(d)}
                                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 px-2.5 py-1.5 rounded-xl text-[10px] font-bold cursor-pointer"
                                >
                                  Toggle Duty
                                </button>
                                <button
                                  onClick={() => {
                                    setRegModalTab("driver");
                                    setEditingDriver(d);
                                    setDriverForm({
                                      name: d.name || "", phone: d.phone || "", licenseNumber: d.licenseNumber || "",
                                      badgeNumber: d.badgeNumber || "", badgeExpiryDate: d.badgeExpiryDate || "",
                                      assignedCabNumber: d.assignedCabNumber || "", isYellowBoard: d.isYellowBoard ?? true,
                                      chassisNumber: d.chassisNumber || "", engineNumber: d.engineNumber || "",
                                      roadTaxExpiryDate: d.roadTaxExpiryDate || "", vehicleCategory: d.vehicleCategory || "Sedan",
                                      vehicleModelName: d.vehicleModelName || "Executive White Sedan", experienceYears: d.experienceYears || 5,
                                      rating: d.rating || 4.8, status: d.status || "Available", districtLocation: d.districtLocation || "Chennai",
                                      address: d.address || "", isOwnerDriver: d.isOwnerDriver ?? true, ownerName: d.ownerName || "",
                                      ownerPhone: d.ownerPhone || "", ownerEmail: d.ownerEmail || "", ownerIdProofType: d.ownerIdProofType || "Aadhar Card",
                                      gstNumber: d.gstNumber || "", bankAccountNo: d.bankAccountNo || "", bankIfsc: d.bankIfsc || "", photo: d.photo || "",
                                      totalTripsCompleted: d.totalTripsCompleted || 0,
                                    });
                                  }}
                                  className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 p-2 rounded-xl text-xs font-bold cursor-pointer"
                                  title="Edit Driver Profile"
                                >
                                  <Edit size={14} />
                                </button>
                                <button
                                  onClick={() => handleDeleteDriver(d.id || d._id)}
                                  className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 p-2 rounded-xl text-xs font-bold cursor-pointer"
                                  title="Delete Driver"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ── DOCUMENTS SUB-TAB CONTENT ── */}
            {driverSubTab === "documents" && (
              <DriverDocumentManagement
                drivers={driversList}
                showToast={showToast}
                currentUserName={currentUser?.name || "Admin"}
              />
            )}
          </div>
        )}

                {/* TAB 4: DISTRICTS & LANDMARK DESTINATIONS MANAGER */}
        {activeTab === "districts" && (hasAccess("districts") || currentUser?.role === "super_admin") && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white flex items-center gap-2">
                  <MapPin className="text-amber-400" size={24} /> Districts &amp; Travel Blog Destinations Manager
                </h2>
                <p className="text-xs text-slate-400">Manage 38 district travel blogs, cover photos, popular tourist places, descriptions, and Google SEO keywords.</p>
              </div>
              <button
                onClick={() =>
                  openDistrictEdit({
                    id: `dist-${Date.now().toString().slice(-4)}`,
                    name: "",
                    region: "North Tamil Nadu",
                    tagline: "Iconic Destination & Outstation Hub",
                    famousFor: "Historical landmarks, spiritual temples, and scenic travel spots.",
                    landmarkName: "",
                    heroImage: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
                    seoKeywords: ["outstation cab", "one way taxi"],
                    popularPlaces: [],
                  })
                }
                className="bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md cursor-pointer shrink-0"
              >
                <Plus size={16} /> Create New District Blog
              </button>
            </div>

            {/* Rich District Travel Blog & SEO Form */}
            {editingDistrict && (
              <form
                ref={districtEditRef}
                onSubmit={handleSaveDistrict}
                className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 space-y-6 shadow-2xl animate-fade-in"
              >
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                    <Sparkles className="text-amber-400" size={18} />
                    {editingDistrict._id || editingDistrict.id ? `Edit ${editingDistrict.name} District Travel Blog` : "Create New District Destination Blog"}
                  </h3>
                  <button type="button" onClick={() => setEditingDistrict(null)} className="text-slate-400 hover:text-white p-1">
                    <X size={18} />
                  </button>
                </div>

                {/* Section 1: Basic Information */}
                <div className="space-y-3">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-amber-400 flex items-center gap-1.5">
                    <Landmark size={14} /> 1. District Profile &amp; Hero Cover Header
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">District Name *</label>
                      <input
                        type="text"
                        value={editingDistrict.name || ""}
                        onChange={(e) => setEditingDistrict({ ...editingDistrict, name: e.target.value })}
                        placeholder="e.g. Tiruvannamalai, Madurai"
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500 font-bold"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Region Zone *</label>
                      <select
                        value={editingDistrict.region || "South Tamil Nadu"}
                        onChange={(e) => setEditingDistrict({ ...editingDistrict, region: e.target.value })}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                      >
                        <option value="Northern Pilgrimage">Northern Pilgrimage</option>
                        <option value="North Tamil Nadu">North Tamil Nadu</option>
                        <option value="South Tamil Nadu">South Tamil Nadu</option>
                        <option value="Southern Region">Southern Region</option>
                        <option value="Central Tamil Nadu">Central Tamil Nadu</option>
                        <option value="Western Tamil Nadu">Western Tamil Nadu</option>
                        <option value="Kongu Nadu">Kongu Nadu</option>
                        <option value="Western Ghats">Western Ghats</option>
                        <option value="Coastal / Delta">Coastal / Delta</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Main Iconic Landmark *</label>
                      <input
                        type="text"
                        value={editingDistrict.landmarkName || ""}
                        onChange={(e) => setEditingDistrict({ ...editingDistrict, landmarkName: e.target.value })}
                        placeholder="e.g. Arulmigu Annamalaiyar Temple Gopuram"
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-amber-300 font-bold outline-none focus:border-amber-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Catchy Tagline / Blog Subtitle *</label>
                    <input
                      type="text"
                      value={editingDistrict.tagline || ""}
                      onChange={(e) => setEditingDistrict({ ...editingDistrict, tagline: e.target.value })}
                      placeholder="e.g. Holy Mountain of Agni &amp; Spiritual Capital"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Editorial Heritage Overview / What Makes it Famous *</label>
                    <textarea
                      rows={3}
                      value={editingDistrict.famousFor || ""}
                      onChange={(e) => setEditingDistrict({ ...editingDistrict, famousFor: e.target.value })}
                      placeholder="Full editorial blog introduction about heritage, culture, temple history..."
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none focus:border-amber-500 resize-none font-sans"
                      required
                    />
                  </div>

                  {/* Upload Hero Image */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold text-white block">District Cover Image (Hero Image)</span>
                        <span className="text-[10px] text-slate-400 block">Displayed as hero background banner on customer district blog page</span>
                      </div>
                      <label className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-400 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shrink-0">
                        <Upload size={14} /> Upload Cover Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e, (base64) =>
                              setEditingDistrict({ ...editingDistrict, heroImage: base64 })
                            )
                          }
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                      <input
                        type="text"
                        value={editingDistrict.heroImage || ""}
                        onChange={(e) => setEditingDistrict({ ...editingDistrict, heroImage: e.target.value })}
                        placeholder="Image URL: https://images.unsplash.com/..."
                        className="sm:col-span-8 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 outline-none focus:border-amber-500"
                      />
                      {editingDistrict.heroImage && (
                        <div className="sm:col-span-4 h-16 w-full rounded-xl overflow-hidden bg-slate-900 border border-amber-500/30">
                          <img src={editingDistrict.heroImage} alt="" className="w-full h-full object-cover" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Section 2: Google SEO Keywords Manager */}
                <div className="space-y-3 pt-3 border-t border-slate-800">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-amber-400 flex items-center gap-1.5">
                    <Tag size={14} /> 2. Google SEO Search Keywords (Comma Separated)
                  </h4>
                  <p className="text-[11px] text-slate-400">These search keywords are embedded into meta tags &amp; JSON-LD schemas so Google search crawlers rank this website when users search for cabs or travel guides.</p>
                  
                  <input
                    type="text"
                    value={
                      Array.isArray(editingDistrict.seoKeywords)
                        ? editingDistrict.seoKeywords.join(", ")
                        : editingDistrict.seoKeywords || ""
                    }
                    onChange={(e) => setEditingDistrict({ ...editingDistrict, seoKeywords: e.target.value })}
                    placeholder="e.g. Tiruvannamalai outstation cab, Chennai to Tiruvannamalai taxi, Girivalam drop taxi fare"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-amber-300 font-mono outline-none focus:border-amber-500"
                  />
                  
                  <div className="flex flex-wrap gap-1.5">
                    {(Array.isArray(editingDistrict.seoKeywords)
                      ? editingDistrict.seoKeywords
                      : (editingDistrict.seoKeywords || "").split(",")
                    )
                      .filter(Boolean)
                      .map((kw: string, i: number) => (
                        <span key={i} className="text-[10px] bg-amber-500/10 text-amber-300 border border-amber-500/30 px-2.5 py-0.5 rounded-full font-mono">
                          🔍 {kw.trim()}
                        </span>
                      ))}
                  </div>
                </div>

                {/* Section 3: Popular Tourist Places List Manager */}
                <div className="space-y-4 pt-4 border-t border-slate-800">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="text-xs uppercase tracking-wider font-bold text-amber-400 flex items-center gap-1.5">
                        <Compass size={14} /> 3. Popular Tourist Places &amp; Landmark Attractions ({editingDistrict.popularPlaces?.length || 0} Spots)
                      </h4>
                      <p className="text-[11px] text-slate-400">Configure tourist places with spot photos, descriptions, and keywords for the rider blog page.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const currentPlaces = Array.isArray(editingDistrict.popularPlaces)
                          ? [...editingDistrict.popularPlaces]
                          : [];
                        currentPlaces.push({
                          name: `Tourist Spot #${currentPlaces.length + 1}`,
                          description: "Detailed description of this iconic tourist destination...",
                          images: ["https://images.unsplash.com/photo-1600100397608-f090742f4955?auto=format&fit=crop&w=800&q=80"],
                          keywords: ["tourist spot", "travel guide"],
                        });
                        setEditingDistrict({ ...editingDistrict, popularPlaces: currentPlaces });
                      }}
                      className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-400 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      <Plus size={14} /> Add Popular Place
                    </button>
                  </div>

                  <div className="space-y-4">
                    {(editingDistrict.popularPlaces || []).map((place: any, pIdx: number) => {
                      const placeObj = typeof place === "string"
                        ? { name: place, description: "", images: [], keywords: [] }
                        : place;

                      return (
                        <div key={pIdx} className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3 relative">
                          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                            <span className="font-serif font-bold text-xs text-amber-400 flex items-center gap-1.5">
                              <span>Spot #{pIdx + 1}:</span>
                              <input
                                type="text"
                                value={placeObj.name || ""}
                                onChange={(e) => {
                                  const updated = [...editingDistrict.popularPlaces];
                                  updated[pIdx] = { ...placeObj, name: e.target.value };
                                  setEditingDistrict({ ...editingDistrict, popularPlaces: updated });
                                }}
                                placeholder="Place Name (e.g. Arulmigu Annamalaiyar Temple)"
                                className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white outline-none focus:border-amber-500 font-bold"
                              />
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                const updated = editingDistrict.popularPlaces.filter((_: any, idx: number) => idx !== pIdx);
                                setEditingDistrict({ ...editingDistrict, popularPlaces: updated });
                              }}
                              className="text-red-400 hover:text-red-300 text-xs font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 size={13} /> Remove
                            </button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Spot Travel Guide / Description</label>
                              <textarea
                                rows={2}
                                value={placeObj.description || ""}
                                onChange={(e) => {
                                  const updated = [...editingDistrict.popularPlaces];
                                  updated[pIdx] = { ...placeObj, description: e.target.value };
                                  setEditingDistrict({ ...editingDistrict, popularPlaces: updated });
                                }}
                                placeholder="Detailed travel blog explanation for this attraction..."
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 outline-none focus:border-amber-500 resize-none font-sans"
                              />
                            </div>

                            <div>
                              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Spot Image URL</label>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={Array.isArray(placeObj.images) ? placeObj.images[0] || "" : placeObj.images || ""}
                                  onChange={(e) => {
                                    const updated = [...editingDistrict.popularPlaces];
                                    updated[pIdx] = { ...placeObj, images: [e.target.value] };
                                    setEditingDistrict({ ...editingDistrict, popularPlaces: updated });
                                  }}
                                  placeholder="Photo URL: https://images.unsplash.com/..."
                                  className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 outline-none focus:border-amber-500"
                                />
                                <label className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-400 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1 shrink-0">
                                  <Upload size={13} /> Upload
                                  <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) =>
                                      handleFileUpload(e, (base64) => {
                                        const updated = [...editingDistrict.popularPlaces];
                                        updated[pIdx] = { ...placeObj, images: [base64] };
                                        setEditingDistrict({ ...editingDistrict, popularPlaces: updated });
                                      })
                                    }
                                  />
                                </label>
                              </div>

                              {/* Spot Image Live Preview */}
                              {(Array.isArray(placeObj.images) ? placeObj.images[0] : placeObj.images) && (
                                <div className="mt-2.5 flex items-center gap-3 bg-slate-900 p-2.5 rounded-xl border border-amber-500/30 animate-fade-in">
                                  <img
                                    src={Array.isArray(placeObj.images) ? placeObj.images[0] : placeObj.images}
                                    alt={placeObj.name}
                                    className="w-20 h-14 object-cover rounded-lg border border-amber-500/40 shrink-0"
                                  />
                                  <div className="text-[11px] space-y-0.5 min-w-0">
                                    <span className="text-emerald-400 font-bold block flex items-center gap-1">
                                      <CheckCircle2 size={12} /> Spot Photo Preview Active
                                    </span>
                                    <span className="text-[10px] text-slate-400 block truncate">
                                      Ready for Customer Blog Page
                                    </span>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setEditingDistrict(null)}
                    className="px-4 py-2 rounded-xl border border-slate-700 text-xs text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-amber-500 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <Save size={15} /> Save District Travel Blog &amp; SEO
                  </button>
                </div>
              </form>
            )}

            {/* Districts List Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {districts.map((d) => (
                <div key={d.id || d._id} className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden flex flex-col justify-between shadow-xl hover:border-amber-500/40 transition-colors">
                  <div className="relative h-44 w-full bg-slate-950">
                    <img src={d.heroImage} alt={d.landmarkName} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                    
                    <span className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-xl text-[9px] font-bold text-amber-400 border border-amber-500/30">
                      📍 {d.region}
                    </span>

                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <h4 className="font-serif font-bold text-lg leading-tight">{d.name}</h4>
                      <p className="text-xs text-amber-300 font-semibold truncate mt-0.5">🏛️ {d.landmarkName}</p>
                    </div>
                  </div>

                  <div className="p-4 text-xs space-y-3 flex-1 flex flex-col justify-between">
                    <p className="text-slate-300 text-xs line-clamp-2 leading-relaxed">{d.famousFor}</p>

                    <div className="space-y-2 pt-2 border-t border-slate-800">
                      <div className="flex justify-between text-[10px] text-slate-400">
                        <span>Popular Tourist Spots:</span>
                        <span className="font-bold text-amber-400">{d.popularPlaces?.length || 0} Places</span>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {(d.popularPlaces || []).slice(0, 3).map((p: any, i: number) => (
                          <span key={i} className="text-[9px] bg-slate-950 text-slate-300 px-2 py-0.5 rounded-lg border border-slate-800">
                            {typeof p === "string" ? p : p.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-3 border-t border-slate-800">
                      <a
                        href={`/district/${d.id || d._id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[10px] font-bold text-amber-400 hover:underline flex items-center gap-1"
                      >
                        <ExternalLink size={12} /> View Customer Blog Page
                      </a>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openDistrictEdit(d)}
                          className="bg-slate-800 text-amber-400 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-slate-700 cursor-pointer"
                        >
                          Edit Blog &amp; SEO
                        </button>
                        <button
                          onClick={() => handleDeleteDistrict(d.id || d._id)}
                          className="bg-red-500/10 text-red-400 px-2.5 py-1.5 rounded-xl text-xs font-bold hover:bg-red-500/20 cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {/* TAB 5: TRAVEL ROUTES */}
        {activeTab === "routes" && (hasAccess("routes") || currentUser?.role === "super_admin") && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="font-serif text-2xl font-bold text-white">Popular Travel Routes</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {routes.map((r) => (
                <div key={r.id || r._id} className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-1 text-xs">
                  <div className="flex justify-between font-bold text-white">
                    <span>{r.from} &rarr; {r.to}</span>
                    <span className="text-amber-400">{r.distanceKm} km</span>
                  </div>
                  <p className="text-slate-400 text-[10px]">{r.approxDuration} &bull; {r.popularFor}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: CUSTOMER DIRECTORY & LOYALTY */}
        {activeTab === "customers" && (hasAccess("customers") || currentUser?.role === "super_admin") && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white flex items-center gap-2">
                  <Users className="text-amber-400" size={24} /> Customer Directory &amp; Rider Roster
                </h2>
                <p className="text-xs text-slate-400">View registered riders, trip frequencies, total expenditures, and rider status.</p>
              </div>
              <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-2xl">
                <span className="text-[10px] uppercase font-bold text-slate-400">Total Unique Riders:</span>
                <span className="font-serif text-amber-400 font-bold text-sm">{regularCustomers.length}</span>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
              {regularCustomers.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">No customer directory records yet. Bookings made will auto-populate customer profiles here.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {regularCustomers.map((cust) => (
                    <div key={cust.phone} className="bg-slate-950 border border-slate-800 p-5 rounded-2xl space-y-3 hover:border-amber-500/40 transition-colors">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-serif font-bold text-base text-white block">{cust.name}</span>
                          <span className="font-mono text-xs text-amber-400">{cust.phone}</span>
                        </div>
                        {cust.count > 1 ? (
                          <span className="text-[9px] uppercase font-bold bg-amber-500 text-slate-950 px-2.5 py-0.5 rounded-full shadow">
                            ★ VIP Regular ({cust.count} Rides)
                          </span>
                        ) : (
                          <span className="text-[9px] uppercase font-bold bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full">
                            New Rider (1 Ride)
                          </span>
                        )}
                      </div>

                      <div className="flex justify-between text-xs pt-3 border-t border-slate-800/80 text-slate-400">
                        <span>Total Trips Booked:</span>
                        <span className="font-bold text-amber-300">{cust.count} Trips</span>
                      </div>

                      <div className="flex justify-between text-xs text-slate-400">
                        <span>Total Expenditure:</span>
                        <span className="font-serif font-bold text-white text-sm">₹{cust.totalSpent.toLocaleString()}</span>
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t border-slate-800/60">
                        <a
                          href={`tel:${cust.phone}`}
                          className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-center py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1"
                        >
                          <PhoneCall size={12} className="text-amber-400" /> Call Rider
                        </a>
                        <a
                          href={`https://wa.me/91${cust.phone.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(cust.name)},%20this%20is%20Aurelle%20Cabs%20Support...`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-300 text-center py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1"
                        >
                          <MessageSquare size={12} /> WhatsApp
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB: SUPPORT CHAT & CUSTOMER DESK */}
        {activeTab === "support" && (hasAccess("support") || currentUser?.role === "super_admin") && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white flex items-center gap-2">
                  <Headphones className="text-amber-400" size={24} /> Customer Support Chat Desk
                </h2>
                <p className="text-xs text-slate-400">Live conversation desk to communicate with riders and resolve help tickets.</p>
              </div>
              <button
                onClick={fetchAllData}
                className="text-xs font-bold text-amber-400 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl flex items-center gap-2 shrink-0 cursor-pointer"
              >
                <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh Chat Tickets
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[500px]">
              {/* Ticket List Column */}
              <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="font-serif font-bold text-sm text-white border-b border-slate-800 pb-2 flex items-center justify-between">
                    <span>Help Tickets ({supportTickets.length})</span>
                    <span className="text-[10px] text-amber-400 uppercase font-bold">{supportTickets.filter(t => t.status === "Open").length} Open</span>
                  </h3>

                  {supportTickets.length === 0 ? (
                    <div className="text-center py-12 text-slate-500 text-xs">No support tickets submitted yet.</div>
                  ) : (
                    <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
                      {supportTickets.map((t) => (
                        <div
                          key={t.ticketId || t._id}
                          onClick={() => setActiveTicket(t)}
                          className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                            (activeTicket?.ticketId === t.ticketId || activeTicket?._id === t._id)
                              ? "bg-slate-800 border-amber-500/60 shadow-md"
                              : "bg-slate-950/70 border-slate-800 hover:border-slate-700"
                          }`}
                        >
                          <div className="flex justify-between items-start mb-1">
                            <span className="font-mono text-xs font-bold text-amber-400">{t.ticketId}</span>
                            <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                              t.status === "Open" ? "bg-amber-500/20 text-amber-300 border-amber-500/40" :
                              t.status === "In Progress" ? "bg-blue-500/20 text-blue-300 border-blue-500/40" :
                              "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                            }`}>
                              {t.status}
                            </span>
                          </div>
                          <h4 className="font-semibold text-xs text-white line-clamp-1">{t.subject}</h4>
                          <div className="flex justify-between text-[10px] text-slate-400 mt-2">
                            <span>👤 {t.customerName} ({t.customerPhone})</span>
                            <span className="font-mono">{t.bookingId ? `Ref: ${t.bookingId}` : ""}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Conversation Area Column */}
              <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-5 flex flex-col justify-between">
                {activeTicket ? (
                  <div className="flex flex-col h-full justify-between space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-bold text-amber-400">{activeTicket.ticketId}</span>
                          <h3 className="font-serif font-bold text-white text-base">{activeTicket.subject}</h3>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">Rider: {activeTicket.customerName} &bull; {activeTicket.customerPhone}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={activeTicket.status}
                          onChange={(e) => handleUpdateTicketStatus(activeTicket.ticketId, e.target.value)}
                          className="bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1 text-xs text-amber-400 font-bold outline-none"
                        >
                          <option value="Open">Open</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </div>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 min-h-[260px] max-h-[320px] overflow-y-auto space-y-3 p-3 bg-slate-950/60 rounded-2xl border border-slate-800/80">
                      {(activeTicket.messages || []).map((msg: any, idx: number) => {
                        const isAdmin = msg.sender === "admin";
                        return (
                          <div key={idx} className={`flex flex-col ${isAdmin ? "items-end" : "items-start"}`}>
                            <div className="text-[9px] text-slate-500 mb-0.5 px-1 font-mono">
                              {msg.senderName} &bull; {msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                            </div>
                            <div className={`p-3 rounded-2xl max-w-[85%] text-xs ${
                              isAdmin ? "bg-amber-500 text-slate-950 font-medium rounded-tr-none" : "bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700"
                            }`}>
                              {msg.text}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Chat Reply Form */}
                    <div className="flex gap-2 pt-2">
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSendSupportMessage(activeTicket.ticketId)}
                        placeholder="Type reply to customer..."
                        className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-amber-500"
                      />
                      <button
                        onClick={() => handleSendSupportMessage(activeTicket.ticketId)}
                        className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                      >
                        <Send size={14} /> Reply
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 py-20 space-y-2">
                    <MessageSquare size={36} className="text-slate-700" />
                    <p className="text-xs font-semibold">Select a customer ticket on the left to view the live conversation.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB: BLOG & SEO MANAGER */}
        {activeTab === "blogs" && (hasAccess("blogs") || currentUser?.role === "super_admin") && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white flex items-center gap-2">
                  <BookOpen className="text-amber-400" size={24} /> Blog &amp; Travel SEO Knowledge Base
                </h2>
                <p className="text-xs text-slate-400">Publish outstation travel guides, highway tips, and district SEO articles.</p>
              </div>
              <button
                onClick={() =>
                  setEditingBlog({
                    title: "",
                    slug: "",
                    excerpt: "",
                    content: "",
                    category: "Highway Travel",
                    coverImage: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=800&q=80",
                    author: "Aurelle Editorial",
                    readTime: "5 min read",
                    isPublished: true,
                    tags: ["Outstation Cabs", "Tamil Nadu Highways"],
                    seoKeywords: ["Tamil Nadu Cabs", "One Way Cab"],
                  })
                }
                className="bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md shrink-0 cursor-pointer"
              >
                <Plus size={16} /> Publish New Blog Article
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogsList.map((blog) => (
                <div key={blog.slug || blog._id} className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 shadow-xl flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="h-40 w-full rounded-2xl overflow-hidden bg-slate-950 relative border border-slate-800">
                      <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover" />
                      <span className="absolute top-2 left-2 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-xl text-[9px] font-bold text-amber-400 border border-amber-500/30">
                        {blog.category}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif font-bold text-base text-white line-clamp-2">{blog.title}</h3>
                      <p className="text-xs text-slate-400 line-clamp-2 mt-1">{blog.excerpt}</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t border-slate-800 text-xs">
                    <span className="text-[10px] text-slate-500">{blog.readTime || "4 min read"}</span>
                    <button
                      onClick={() => setEditingBlog(blog)}
                      className="bg-slate-800 text-amber-400 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-slate-700 cursor-pointer"
                    >
                      Edit Post
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: CMS & LEGAL */}
        {activeTab === "cms" && (hasAccess("cms") || currentUser?.role === "super_admin") && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white flex items-center gap-2">
                  <FileText className="text-amber-400" size={24} /> CMS &amp; Legal Policy Content Manager
                </h2>
                <p className="text-xs text-slate-400">Manage FAQs, Privacy Policy, and Terms &amp; Conditions displayed on the rider website.</p>
              </div>
              <button
                onClick={() =>
                  setEditingCmsItem({
                    type: cmsActiveTab,
                    title: "",
                    content: "",
                    category: "General",
                    sortOrder: cmsItems.length + 1,
                  })
                }
                className="bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md shrink-0 cursor-pointer"
              >
                <Plus size={16} /> Add CMS Entry
              </button>
            </div>

            {/* Sub-tab Filter */}
            <div className="flex gap-2 border-b border-slate-800 pb-3">
              {(["faq", "privacy_policy", "terms_conditions"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setCmsActiveTab(t)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
                    cmsActiveTab === t
                      ? "bg-amber-500 text-slate-950 shadow-md"
                      : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                  }`}
                >
                  {t === "faq" ? "❓ FAQs" : t === "privacy_policy" ? "🔒 Privacy Policy" : "📜 Terms & Conditions"}
                </button>
              ))}
            </div>

            {/* CMS Entries List */}
            <div className="space-y-4">
              {cmsItems.filter(i => i.type === cmsActiveTab).length === 0 ? (
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center text-slate-500 text-xs">
                  No CMS content entries found for this category. Click &quot;Add CMS Entry&quot; above to add one.
                </div>
              ) : (
                cmsItems.filter(i => i.type === cmsActiveTab).map((item) => (
                  <div key={item._id || item.id} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2 flex justify-between items-start">
                    <div className="space-y-1 max-w-3xl">
                      <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        {item.category || item.type}
                      </span>
                      <h3 className="font-serif font-bold text-base text-white">{item.title}</h3>
                      <p className="text-xs text-slate-300 whitespace-pre-wrap leading-relaxed">{item.content}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => setEditingCmsItem(item)}
                        className="bg-slate-800 text-amber-400 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-slate-700 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCmsItem(item._id || item.id)}
                        className="bg-red-500/10 text-red-400 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-red-500/20 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 6: ROLE & USER ACCESS MANAGEMENT (SUPER ADMIN CONTROL) */}
        {activeTab === "roles" && hasAccess("roles") && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="text-amber-400" /> Role &amp; User Access Management
                </h2>
                <p className="text-xs text-slate-400">Super Admin center: Create custom staff roles, toggle feature screens, and manage admin users.</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() =>
                    setEditingRole({
                      name: "",
                      key: "",
                      description: "",
                      permissions: ["analytics", "bookings"],
                    })
                  }
                  className="bg-amber-500 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-md"
                >
                  <Plus size={15} /> Create Custom Role
                </button>

                <button
                  onClick={() =>
                    setEditingUser({
                      name: "",
                      email: "",
                      password: "",
                      role: rolesList[0]?.key || "dispatch_admin",
                      isActive: true,
                    })
                  }
                  className="bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/30 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <UserPlus size={15} /> Create Admin User
                </button>
              </div>
            </div>

            {/* ROLE EDITOR FORM */}
            {editingRole && (
              <form onSubmit={handleSaveRole} className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 space-y-4 shadow-2xl">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                    <Key size={18} className="text-amber-400" />
                    {editingRole._id ? `Edit Role: ${editingRole.name}` : "Create New Custom Role"}
                  </h3>
                  <button type="button" onClick={() => setEditingRole(null)} className="text-slate-400 hover:text-white">
                    <X size={18} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Role Title</label>
                    <input
                      type="text"
                      value={editingRole.name || ""}
                      onChange={(e) => {
                        const val = e.target.value;
                        setEditingRole({
                          ...editingRole,
                          name: val,
                          key: editingRole._id ? editingRole.key : val.toLowerCase().replace(/[^a-z0-9_]/g, "_"),
                        });
                      }}
                      placeholder="e.g. Night Dispatcher"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Role Key (Identifier)</label>
                    <input
                      type="text"
                      value={editingRole.key || ""}
                      onChange={(e) => setEditingRole({ ...editingRole, key: e.target.value })}
                      placeholder="night_dispatcher"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-amber-400 font-mono outline-none focus:border-amber-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Description</label>
                    <input
                      type="text"
                      value={editingRole.description || ""}
                      onChange={(e) => setEditingRole({ ...editingRole, description: e.target.value })}
                      placeholder="Brief role responsibilities"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Granular Permission Matrix */}
                <div className="space-y-3 pt-3 border-t border-slate-800">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Allowed Feature Screens &amp; Privileges</span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                    {[
                      { key: "analytics", label: "Analytics & Reports" },
                      { key: "bookings", label: "Dispatch & Bookings" },
                      { key: "fleet", label: "White Fleet Manager" },
                      { key: "districts", label: "Districts & Places" },
                      { key: "routes", label: "Travel Routes" },
                      { key: "roles", label: "Roles & Admin Users" },
                    ].map((perm) => {
                      const isChecked = (editingRole.permissions || []).includes(perm.key);
                      return (
                        <label
                          key={perm.key}
                          className={`p-3 rounded-2xl border text-xs font-semibold cursor-pointer transition-all flex items-center gap-2 ${
                            isChecked
                              ? "bg-amber-500/10 border-amber-500/50 text-amber-300"
                              : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => {
                              const curr = editingRole.permissions || [];
                              if (e.target.checked) {
                                setEditingRole({ ...editingRole, permissions: [...curr, perm.key] });
                              } else {
                                setEditingRole({ ...editingRole, permissions: curr.filter((p: string) => p !== perm.key) });
                              }
                            }}
                            className="rounded accent-amber-500"
                          />
                          <span>{perm.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setEditingRole(null)}
                    className="px-4 py-2 rounded-xl border border-slate-700 text-xs text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="bg-amber-500 text-slate-950 font-bold px-5 py-2 rounded-xl text-xs flex items-center gap-1.5">
                    <Save size={14} /> Save Role Configuration
                  </button>
                </div>
              </form>
            )}

            {/* USER EDITOR FORM */}
            {editingUser && (
              <form onSubmit={handleSaveUser} className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 space-y-4 shadow-2xl">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                    <UserPlus size={18} className="text-amber-400" />
                    {editingUser._id ? `Edit Admin Account: ${editingUser.name}` : "Create New Admin Staff Account"}
                  </h3>
                  <button type="button" onClick={() => setEditingUser(null)} className="text-slate-400 hover:text-white">
                    <X size={18} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Full Name</label>
                    <input
                      type="text"
                      value={editingUser.name || ""}
                      onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Email Address</label>
                    <input
                      type="email"
                      value={editingUser.email || ""}
                      onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                      placeholder="ramesh@aurellecabs.com"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                      Password {editingUser._id && "(Leave blank to keep unchanged)"}
                    </label>
                    <input
                      type="password"
                      value={editingUser.password || ""}
                      onChange={(e) => setEditingUser({ ...editingUser, password: e.target.value })}
                      placeholder="••••••••"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                      required={!editingUser._id}
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Assigned Role</label>
                    <select
                      value={editingUser.role || "dispatch_admin"}
                      onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-amber-400 font-bold outline-none focus:border-amber-500"
                    >
                      {rolesList.map((r) => (
                        <option key={r.key} value={r.key}>{r.name} ({r.key})</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setEditingUser(null)}
                    className="px-4 py-2 rounded-xl border border-slate-700 text-xs text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="bg-amber-500 text-slate-950 font-bold px-5 py-2 rounded-xl text-xs flex items-center gap-1.5">
                    <Save size={14} /> Save Admin Account
                  </button>
                </div>
              </form>
            )}

            {/* ROLES & USERS DIRECTORY TABLES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Roles Directory */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                    <Key size={18} className="text-amber-400" /> Configured Staff Roles
                  </h3>
                  <span className="text-[10px] uppercase font-bold text-slate-400">{rolesList.length} Roles</span>
                </div>

                <div className="space-y-3">
                  {rolesList.map((role) => (
                    <div key={role.key} className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-white">{role.name}</span>
                            <span className="text-[9px] font-mono bg-slate-800 text-amber-400 px-2 py-0.5 rounded border border-slate-700">
                              {role.key}
                            </span>
                            {role.isSystem && (
                              <span className="text-[9px] font-bold uppercase bg-amber-500/10 border border-amber-500/30 text-amber-400 px-2 py-0.5 rounded">
                                System Protected
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5">{role.description}</p>
                        </div>

                        {!role.isSystem && (
                          <div className="flex items-center gap-2 shrink-0">
                            <button onClick={() => setEditingRole(role)} className="text-amber-400 hover:underline text-xs font-bold">
                              Edit
                            </button>
                            <button onClick={() => handleDeleteRole(role._id)} className="text-red-400 hover:underline text-xs font-bold">
                              Delete
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1 pt-1 border-t border-slate-800/80">
                        {(role.permissions || []).map((p: string) => (
                          <span key={p} className="text-[9px] bg-slate-900 text-emerald-400 px-2 py-0.5 rounded font-mono border border-slate-800">
                            ✓ {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Admin Users Directory */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                    <Users size={18} className="text-amber-400" /> Admin Users Directory
                  </h3>
                  <span className="text-[10px] uppercase font-bold text-slate-400">{usersList.length} Active Accounts</span>
                </div>

                <div className="space-y-3">
                  {usersList.map((usr) => (
                    <div key={usr.email} className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-white">{usr.name}</span>
                          <span className="text-[9px] uppercase font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded font-mono">
                            {usr.role}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-slate-400 block">{usr.email}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button onClick={() => setEditingUser(usr)} className="text-amber-400 hover:underline text-xs font-bold">
                          Edit
                        </button>
                        {usr.email !== "ilaiyaraja.dt@gmail.com" && (
                          <button onClick={() => handleDeleteUser(usr._id)} className="text-red-400 hover:underline text-xs font-bold">
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        </main>
      </div>

      {/* FULL BOOKING EDIT MODAL */}
      {editingBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <form onSubmit={handleSaveBookingFull} className="bg-slate-900 border border-amber-500/40 rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                  <Edit size={18} className="text-amber-400" /> Full Booking Editor
                </h3>
                <span className="text-xs font-mono text-amber-400">Ref: {editingBooking.bookingId}</span>
              </div>
              <button type="button" onClick={() => setEditingBooking(null)} className="text-slate-400 hover:text-white p-1">
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Customer Full Name</label>
                <input
                  type="text"
                  value={editingBooking.customerName || ""}
                  onChange={(e) => setEditingBooking({ ...editingBooking, customerName: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500 font-bold"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Phone Number</label>
                <input
                  type="text"
                  value={editingBooking.phone || ""}
                  onChange={(e) => setEditingBooking({ ...editingBooking, phone: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-amber-300 outline-none focus:border-amber-500 font-mono"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Pickup District / City</label>
                <select
                  value={editingBooking.pickupCity || ""}
                  onChange={(e) => setEditingBooking({ ...editingBooking, pickupCity: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                >
                  {districts.map((d) => (
                    <option key={d.name} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Drop District / Destination</label>
                <select
                  value={editingBooking.dropCity || ""}
                  onChange={(e) => setEditingBooking({ ...editingBooking, dropCity: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                >
                  {districts.map((d) => (
                    <option key={d.name} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Pickup Date</label>
                <input
                  type="date"
                  value={editingBooking.pickupDate || ""}
                  onChange={(e) => setEditingBooking({ ...editingBooking, pickupDate: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Pickup Time</label>
                <input
                  type="text"
                  value={editingBooking.pickupTime || ""}
                  onChange={(e) => setEditingBooking({ ...editingBooking, pickupTime: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Trip Type</label>
                <select
                  value={editingBooking.tripType || "one-way"}
                  onChange={(e) => setEditingBooking({ ...editingBooking, tripType: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                >
                  <option value="one-way">One Way</option>
                  <option value="round-trip">Round Trip</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Assigned Vehicle Tier</label>
                <select
                  value={editingBooking.vehicleId || ""}
                  onChange={(e) => {
                    const selVehicle = fleet.find(v => v.id === e.target.value || v._id === e.target.value);
                    setEditingBooking({
                      ...editingBooking,
                      vehicleId: e.target.value,
                      vehicleName: selVehicle ? selVehicle.name : editingBooking.vehicleName,
                    });
                  }}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                >
                  {fleet.map((v) => (
                    <option key={v.id || v._id} value={v.id || v._id}>{v.name} (₹{v.ratePerKm}/km)</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Est. Distance (KM)</label>
                <input
                  type="number"
                  value={editingBooking.estimatedDistanceKm || 150}
                  onChange={(e) => setEditingBooking({ ...editingBooking, estimatedDistanceKm: Number(e.target.value) })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500 font-bold"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-amber-400 block mb-1">Total Fare (₹)</label>
                <input
                  type="number"
                  value={editingBooking.totalFare || 0}
                  onChange={(e) => setEditingBooking({ ...editingBooking, totalFare: Number(e.target.value) })}
                  className="w-full bg-slate-800 border border-amber-500/50 rounded-xl px-3 py-2 text-xs text-amber-400 font-bold text-sm outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Booking Status</label>
                <select
                  value={editingBooking.status || "Pending"}
                  onChange={(e) => setEditingBooking({ ...editingBooking, status: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500 font-bold"
                >
                  <option value="Pending">Pending Call Approval</option>
                  <option value="Confirmed">Confirmed (Driver Dispatched)</option>
                  <option value="Completed">Completed Trip</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingBooking(null)}
                className="px-4 py-2 rounded-xl border border-slate-700 text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-amber-500 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md"
              >
                <Save size={15} /> Save Booking Changes
              </button>
            </div>

          </form>
        </div>
      )}

      {/* ── CHAUFFEUR REGISTRATION MODAL ── */}
      {editingDriver !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-slate-950 border border-amber-500/30 rounded-3xl shadow-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto">

            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-800 sticky top-0 bg-slate-950 z-10">
              <div>
                <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                  <UserCheck size={22} className="text-amber-400" />
                  {editingDriver?.id ? "Edit Chauffeur Profile" : "Register New Commercial Chauffeur"}
                </h2>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Fill all 4 sections: Driver Info → Vehicle Specs → Owner & Bank → Document Uploads
                </p>
              </div>
              <button onClick={() => setEditingDriver(null)} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer">
                <X size={18} />
              </button>
            </div>

            {/* Step Tab Switcher */}
            <div className="flex gap-1 p-4 border-b border-slate-800 bg-slate-900/50">
              {(["driver", "vehicle", "owner", "attachments"] as const).map((tab, i) => (
                <button
                  key={tab}
                  onClick={() => setRegModalTab(tab)}
                  className={`flex-1 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wide transition-all cursor-pointer ${
                    regModalTab === tab
                      ? "bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-md"
                      : "text-slate-400 hover:text-white hover:bg-slate-800"
                  }`}
                >
                  {i + 1}. {tab === "driver" ? "Driver Info" : tab === "vehicle" ? "Vehicle Specs" : tab === "owner" ? "Owner & Bank" : "Documents"}
                </button>
              ))}
            </div>

            <form onSubmit={handleSaveDriver} className="p-6 space-y-5">

              {/* ── STEP 1: DRIVER INFO ── */}
              {regModalTab === "driver" && (
                <div className="space-y-5">
                  <h3 className="font-serif font-bold text-white border-b border-slate-800 pb-2">🪪 Driver Personal & License Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Full Name *</label>
                      <input type="text" required value={driverForm.name} onChange={e => setDriverForm({...driverForm, name: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500" placeholder="e.g. Rajesh Kumar" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Mobile Number *</label>
                      <input type="tel" required value={driverForm.phone} onChange={e => setDriverForm({...driverForm, phone: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500" placeholder="+91 98765 43210" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Driving License No. *</label>
                      <input type="text" required value={driverForm.licenseNumber} onChange={e => setDriverForm({...driverForm, licenseNumber: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500" placeholder="TN0520XX000000" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Transport Badge Number *</label>
                      <input type="text" required value={driverForm.badgeNumber} onChange={e => setDriverForm({...driverForm, badgeNumber: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500" placeholder="Commercial Badge No." />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Badge Expiry Date</label>
                      <input type="date" value={driverForm.badgeExpiryDate} onChange={e => setDriverForm({...driverForm, badgeExpiryDate: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Base City / District</label>
                      <input type="text" value={driverForm.districtLocation} onChange={e => setDriverForm({...driverForm, districtLocation: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500" placeholder="Chennai" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Years of Experience</label>
                      <input type="number" min={0} max={40} value={driverForm.experienceYears} onChange={e => setDriverForm({...driverForm, experienceYears: +e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Initial Duty Status</label>
                      <select value={driverForm.status} onChange={e => setDriverForm({...driverForm, status: e.target.value as any})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500">
                        <option value="Available">Available</option>
                        <option value="On Duty">On Duty</option>
                        <option value="Off Duty">Off Duty</option>
                        <option value="Suspended">Suspended</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Full Residential Address</label>
                      <textarea value={driverForm.address} onChange={e => setDriverForm({...driverForm, address: e.target.value})}
                        rows={2} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500 resize-none"
                        placeholder="Door No., Street, City, Pincode" />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button type="button" onClick={() => setRegModalTab("vehicle")} className="bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold px-5 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer hover:bg-amber-500/30">
                      Next: Vehicle Specs <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              )}

              {/* ── STEP 2: VEHICLE SPECS ── */}
              {regModalTab === "vehicle" && (
                <div className="space-y-5">
                  <h3 className="font-serif font-bold text-white border-b border-slate-800 pb-2">🚖 Commercial Vehicle Information (Yellow Board)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Vehicle Category *</label>
                      <select value={driverForm.vehicleCategory} onChange={e => setDriverForm({...driverForm, vehicleCategory: e.target.value as any})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500">
                        <option value="Sedan">Sedan (4 Seats)</option>
                        <option value="SUV">SUV (6-7 Seats)</option>
                        <option value="Innova">Innova Crysta (7 Seats)</option>
                        <option value="Hatchback">Hatchback (4 Seats)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Vehicle Model Name *</label>
                      <input type="text" required value={driverForm.vehicleModelName} onChange={e => setDriverForm({...driverForm, vehicleModelName: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500" placeholder="e.g. Toyota Innova Crysta 2023" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Registration / Cab Number *</label>
                      <input type="text" required value={driverForm.assignedCabNumber} onChange={e => setDriverForm({...driverForm, assignedCabNumber: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500 font-mono" placeholder="TN 01 AB 1234" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Chassis Number</label>
                      <input type="text" value={driverForm.chassisNumber} onChange={e => setDriverForm({...driverForm, chassisNumber: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500 font-mono" placeholder="Chassis No. from RC" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Engine Number</label>
                      <input type="text" value={driverForm.engineNumber} onChange={e => setDriverForm({...driverForm, engineNumber: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500 font-mono" placeholder="Engine No. from RC" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Road Tax Expiry Date</label>
                      <input type="date" value={driverForm.roadTaxExpiryDate} onChange={e => setDriverForm({...driverForm, roadTaxExpiryDate: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" checked={driverForm.isYellowBoard} onChange={e => setDriverForm({...driverForm, isYellowBoard: e.target.checked})}
                          className="w-4 h-4 rounded accent-amber-500" />
                        <span className="text-xs text-white font-bold">
                          ✅ Confirmed Yellow Board (Commercial RC) — Registered as Taxi/Tourist Vehicle
                        </span>
                      </label>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <button type="button" onClick={() => setRegModalTab("driver")} className="bg-slate-800 border border-slate-700 text-slate-300 font-bold px-5 py-2 rounded-xl text-xs cursor-pointer hover:bg-slate-700">
                      ← Back
                    </button>
                    <button type="button" onClick={() => setRegModalTab("owner")} className="bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold px-5 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer hover:bg-amber-500/30">
                      Next: Owner & Bank <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              )}

              {/* ── STEP 3: OWNER & BANK ── */}
              {regModalTab === "owner" && (
                <div className="space-y-5">
                  <h3 className="font-serif font-bold text-white border-b border-slate-800 pb-2">🏦 Fleet Owner & Bank Settlement Details</h3>

                  <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" checked={driverForm.isOwnerDriver} onChange={e => setDriverForm({...driverForm, isOwnerDriver: e.target.checked})}
                        className="w-4 h-4 rounded accent-amber-500" />
                      <div>
                        <span className="text-xs text-amber-300 font-bold block">Owner-Driver (Single Person Owns & Drives the Vehicle)</span>
                        <span className="text-[10px] text-amber-400/70">Uncheck if the vehicle belongs to a separate fleet owner with an assigned driver</span>
                      </div>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Owner Full Name *</label>
                      <input type="text" value={driverForm.ownerName} onChange={e => setDriverForm({...driverForm, ownerName: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500" placeholder="Owner Name" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Owner Phone</label>
                      <input type="tel" value={driverForm.ownerPhone} onChange={e => setDriverForm({...driverForm, ownerPhone: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500" placeholder="+91 98765 43210" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Owner Email</label>
                      <input type="email" value={driverForm.ownerEmail} onChange={e => setDriverForm({...driverForm, ownerEmail: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500" placeholder="owner@email.com" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Owner ID Proof Type</label>
                      <select value={driverForm.ownerIdProofType} onChange={e => setDriverForm({...driverForm, ownerIdProofType: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500">
                        <option>Aadhar Card</option>
                        <option>PAN Card</option>
                        <option>Voter ID</option>
                        <option>Passport</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">GSTIN (if applicable)</label>
                      <input type="text" value={driverForm.gstNumber} onChange={e => setDriverForm({...driverForm, gstNumber: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500 font-mono" placeholder="29ABCDE1234F1ZX" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Bank Account Number</label>
                      <input type="text" value={driverForm.bankAccountNo} onChange={e => setDriverForm({...driverForm, bankAccountNo: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500 font-mono" placeholder="XXXX XXXX XXXX" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">IFSC Code</label>
                      <input type="text" value={driverForm.bankIfsc} onChange={e => setDriverForm({...driverForm, bankIfsc: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500 font-mono" placeholder="SBIN0001234" />
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <button type="button" onClick={() => setRegModalTab("vehicle")} className="bg-slate-800 border border-slate-700 text-slate-300 font-bold px-5 py-2 rounded-xl text-xs cursor-pointer hover:bg-slate-700">
                      ← Back
                    </button>
                    <button type="button" onClick={() => setRegModalTab("attachments")} className="bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold px-5 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer hover:bg-amber-500/30">
                      Next: Documents <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              )}

              {/* ── STEP 4: DOCUMENT ATTACHMENTS ── */}
              {regModalTab === "attachments" && (
                <div className="space-y-5">
                  <h3 className="font-serif font-bold text-white border-b border-slate-800 pb-2">📎 Mandatory Document Checklist & Uploads</h3>
                  <p className="text-xs text-slate-400">The following documents are required for commercial vehicle compliance. Please collect and upload scanned copies or photos.</p>

                  <div className="space-y-3">
                    {[
                      { label: "Commercial RC (Yellow Board)", sublabel: "Vehicle Registration Certificate — must be Taxi/Tourist category", required: true },
                      { label: "Commercial Vehicle Insurance", sublabel: "Comprehensive with Passenger Cover — valid & not expired", required: true },
                      { label: "Fitness Certificate (FC)", sublabel: "Mandatory for commercial vehicles, periodically renewed", required: true },
                      { label: "Permit (State / All India Tourist Permit)", sublabel: "Contract Carriage or Tourist Permit depending on route", required: true },
                      { label: "PUC Certificate", sublabel: "Pollution Under Control — within validity period", required: true },
                      { label: "Road Tax Receipt", sublabel: "Proof of paid commercial road tax", required: true },
                      { label: "Vehicle Photos (Front, Back, Sides, Interior)", sublabel: "Dashboard & passenger seats photos required", required: true },
                      { label: "Driver DL with Transport Badge (Front & Back)", sublabel: "Must have commercial transport badge endorsement", required: true },
                      { label: "Driver Aadhar Card / ID Proof", sublabel: "Government-issued identity proof of chauffeur", required: true },
                      { label: "Police Verification Certificate", sublabel: "Character verification from local police station", required: false },
                      { label: "Owner ID Proof (Aadhar/PAN/Voter ID)", sublabel: "Government-issued ID of vehicle owner", required: false },
                      { label: "Owner Bank Passbook / Cancelled Cheque", sublabel: "For payment & commission settlement reference", required: false },
                      { label: "GST Certificate", sublabel: "If owner is GST-registered operator", required: false },
                    ].map((doc, i) => (
                      <div key={i} className="flex items-start gap-3 bg-slate-900 border border-slate-800 rounded-xl p-3">
                        <div className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 ${doc.required ? "border-amber-500 bg-amber-500/10" : "border-slate-600"}`}>
                          {doc.required && <span className="text-amber-400 text-[10px] font-bold">*</span>}
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-xs font-bold text-white block">{doc.label}</span>
                          <span className="text-[10px] text-slate-400">{doc.sublabel}</span>
                        </div>
                        <label className="shrink-0 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-[10px] font-bold px-3 py-1.5 rounded-lg cursor-pointer flex items-center gap-1.5 transition-colors">
                          <Upload size={11} /> Upload
                          <input type="file" accept="image/*,application/pdf" className="hidden" />
                        </label>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between pt-2">
                    <button type="button" onClick={() => setRegModalTab("owner")} className="bg-slate-800 border border-slate-700 text-slate-300 font-bold px-5 py-2 rounded-xl text-xs cursor-pointer hover:bg-slate-700">
                      ← Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSavingDriver}
                      className="bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md hover:scale-[1.02] transition-transform cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSavingDriver ? <RefreshCw size={14} className="animate-spin" /> : <Save size={14} />}
                      {editingDriver?.id ? "Update Chauffeur Profile" : "Register Chauffeur"}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* BLOG EDITOR MODAL */}
      {editingBlog !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <form onSubmit={handleSaveBlog} className="bg-slate-900 border border-amber-500/40 rounded-3xl max-w-3xl w-full p-6 space-y-4 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                <BookOpen size={20} className="text-amber-400" />
                {editingBlog._id ? "Edit Blog Article" : "Publish New Blog Article"}
              </h3>
              <button type="button" onClick={() => setEditingBlog(null)} className="text-slate-400 hover:text-white p-1">
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Article Title *</label>
                <input
                  type="text"
                  required
                  value={editingBlog.title || ""}
                  onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                  placeholder="e.g. Essential Highway Tips for Highway Travel"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500 font-bold"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Category *</label>
                <select
                  value={editingBlog.category || "Highway Travel"}
                  onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                >
                  <option value="Highway Travel">Highway Travel</option>
                  <option value="District Guides">District Guides</option>
                  <option value="Temple Tours">Temple Tours</option>
                  <option value="Hill Station Rides">Hill Station Rides</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Article Excerpt (Summary) *</label>
                <textarea
                  required
                  rows={2}
                  value={editingBlog.excerpt || ""}
                  onChange={(e) => setEditingBlog({ ...editingBlog, excerpt: e.target.value })}
                  placeholder="Short engaging summary for blog listing preview..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500 resize-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Full Article Content *</label>
                <textarea
                  required
                  rows={6}
                  value={editingBlog.content || ""}
                  onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
                  placeholder="Full content of the blog post..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500 resize-none font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Cover Image URL</label>
                <input
                  type="text"
                  value={editingBlog.coverImage || ""}
                  onChange={(e) => setEditingBlog({ ...editingBlog, coverImage: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Author Name</label>
                <input
                  type="text"
                  value={editingBlog.author || "Aurelle Editorial"}
                  onChange={(e) => setEditingBlog({ ...editingBlog, author: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingBlog(null)}
                className="px-4 py-2 rounded-xl border border-slate-700 text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-amber-500 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <Save size={15} /> Save Blog Post
              </button>
            </div>
          </form>
        </div>
      )}

      {/* CMS ITEM EDITOR MODAL */}
      {editingCmsItem !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <form onSubmit={handleSaveCmsItem} className="bg-slate-900 border border-amber-500/40 rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                <FileText size={20} className="text-amber-400" />
                {editingCmsItem._id || editingCmsItem.id ? "Edit CMS Policy Entry" : "Add New CMS Content Entry"}
              </h3>
              <button type="button" onClick={() => setEditingCmsItem(null)} className="text-slate-400 hover:text-white p-1">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Content Type *</label>
                  <select
                    value={editingCmsItem.type || "faq"}
                    onChange={(e) => setEditingCmsItem({ ...editingCmsItem, type: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-amber-400 font-bold outline-none focus:border-amber-500"
                  >
                    <option value="faq">FAQ</option>
                    <option value="privacy_policy">Privacy Policy</option>
                    <option value="terms_conditions">Terms &amp; Conditions</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Category / Topic Tag</label>
                  <input
                    type="text"
                    value={editingCmsItem.category || "General"}
                    onChange={(e) => setEditingCmsItem({ ...editingCmsItem, category: e.target.value })}
                    placeholder="e.g. Payments, Cancellations"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Title / Question *</label>
                <input
                  type="text"
                  required
                  value={editingCmsItem.title || ""}
                  onChange={(e) => setEditingCmsItem({ ...editingCmsItem, title: e.target.value })}
                  placeholder="Title or FAQ Question..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500 font-bold"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Full Content / Policy Text *</label>
                <textarea
                  required
                  rows={6}
                  value={editingCmsItem.content || ""}
                  onChange={(e) => setEditingCmsItem({ ...editingCmsItem, content: e.target.value })}
                  placeholder="Detailed policy text or answer content..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500 resize-none font-sans"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingCmsItem(null)}
                className="px-4 py-2 rounded-xl border border-slate-700 text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-amber-500 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <Save size={15} /> Save CMS Entry
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ADMIN PROFILE & ACCOUNT SETTINGS MODAL */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <form onSubmit={handleSaveProfile} className="bg-slate-900 border border-amber-500/40 rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative max-h-[92vh] overflow-y-auto font-sans">
            
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                  <User size={20} className="text-amber-400" /> Admin Profile Settings
                </h3>
                <p className="text-[11px] text-slate-400">Update your administrator name, photo, date of birth, gender, and security password.</p>
              </div>
              <button type="button" onClick={() => setShowProfileModal(false)} className="text-slate-400 hover:text-white p-1 cursor-pointer">
                <X size={20} />
              </button>
            </div>

            {/* Profile Photo Header Upload */}
            <div className="flex items-center gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div className="relative group shrink-0">
                {profileForm.profilePhoto ? (
                  <img
                    src={profileForm.profilePhoto}
                    alt=""
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-500/40 shadow-lg"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 font-extrabold flex items-center justify-center text-xl shadow-lg">
                    {profileForm.name ? profileForm.name.charAt(0).toUpperCase() : "A"}
                  </div>
                )}
              </div>

              <div className="space-y-1.5 min-w-0 flex-1">
                <span className="text-xs font-bold text-white block">Profile Picture</span>
                <label className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-400 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer inline-flex items-center gap-1.5">
                  <Upload size={13} /> Change Avatar Photo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileUpload(e, (base64) =>
                        setProfileForm((prev: any) => ({ ...prev, profilePhoto: base64 }))
                      )
                    }
                  />
                </label>
              </div>
            </div>

            {/* Editable Fields: Name, DOB, Gender */}
            <div className="space-y-3">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Full Name *</label>
                <input
                  type="text"
                  value={profileForm.name || ""}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  placeholder="Admin Name"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-amber-500 font-bold"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Date of Birth (DOB) *</label>
                  <input
                    type="date"
                    value={profileForm.dob || ""}
                    onChange={(e) => setProfileForm({ ...profileForm, dob: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-amber-500 font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Gender *</label>
                  <select
                    value={profileForm.gender || "Male"}
                    onChange={(e) => setProfileForm({ ...profileForm, gender: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-amber-500 font-semibold"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            {/* NON-EDITABLE / LOCKED FIELDS: Email & Phone Number */}
            <div className="space-y-3 pt-3 border-t border-slate-800/80">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <Lock size={12} /> System Security Locked Credentials (Non-Editable)
              </span>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[10px] uppercase font-bold text-slate-400">Admin Email</label>
                    <span className="text-[8px] bg-red-500/10 text-red-400 px-1.5 py-0.5 rounded font-mono font-bold">Locked</span>
                  </div>
                  <div className="relative">
                    <input
                      type="email"
                      value={profileForm.email || ""}
                      disabled
                      className="w-full bg-slate-950/80 border border-slate-800/80 rounded-xl px-3.5 py-2.5 text-xs text-slate-400 font-mono outline-none cursor-not-allowed opacity-75"
                    />
                    <Lock size={12} className="absolute right-3 top-3 text-slate-500" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[10px] uppercase font-bold text-slate-400">Phone Number</label>
                    <span className="text-[8px] bg-red-500/10 text-red-400 px-1.5 py-0.5 rounded font-mono font-bold">Locked</span>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      value={profileForm.phone || ""}
                      disabled
                      className="w-full bg-slate-950/80 border border-slate-800/80 rounded-xl px-3.5 py-2.5 text-xs text-slate-400 font-mono outline-none cursor-not-allowed opacity-75"
                    />
                    <Lock size={12} className="absolute right-3 top-3 text-slate-500" />
                  </div>
                </div>
              </div>
            </div>

            {/* Change Password Section */}
            <div className="space-y-3 pt-3 border-t border-slate-800/80">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <Key size={12} /> Change Admin Password (Optional)
              </span>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">New Password</label>
                  <input
                    type="password"
                    value={profileForm.newPassword || ""}
                    onChange={(e) => setProfileForm({ ...profileForm, newPassword: e.target.value })}
                    placeholder="••••••••"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Confirm Password</label>
                  <input
                    type="password"
                    value={profileForm.confirmPassword || ""}
                    onChange={(e) => setProfileForm({ ...profileForm, confirmPassword: e.target.value })}
                    placeholder="••••••••"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-amber-500 font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-700 text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-amber-500 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <Save size={15} /> Save Profile Details
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
