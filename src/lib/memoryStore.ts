// In-memory fallback store when MongoDB Atlas connection is blocked/unreachable

// ─── Document Management Types ───────────────────────────────────────────────

export type DocStatus = "Pending" | "Approved" | "Rejected" | "Expired" | "Re-upload Requested";

export interface MemoryDocAuditEntry {
  action: "Approved" | "Rejected" | "Re-upload Requested" | "Uploaded";
  byAdmin: string;
  reason?: string;
  timestamp: Date;
}

export interface MemoryDriverDocument {
  id: string;
  driverId: string;
  driverName: string;
  docType:
    | "DL Front with Badge"
    | "DL Back with Badge"
    | "Driver Photo"
    | "Driver Aadhar / ID Proof"
    | "Police Verification Certificate"
    | "Driver Address Proof"
    | "Driving License Front"
    | "Driving License Back"
    | "Aadhar Card"
    | "Bank Passbook";
  fileUrl: string;         // base64 data URL or image URL
  fileName: string;
  fileType: "image" | "pdf";
  status: DocStatus;
  expiryDate?: string;     // ISO date string
  uploadedAt: Date;
  auditLog: MemoryDocAuditEntry[];
  rejectionReason?: string;
  notifiedDriver: boolean;
}

export interface MemoryVehicleDocument {
  id: string;
  vehicleRegNo: string;
  ownerDriverId: string;
  docType:
    | "Commercial RC (Yellow Board)"
    | "Commercial Vehicle Insurance"
    | "Fitness Certificate (FC)"
    | "Vehicle Permit (Tourist/State)"
    | "PUC Certificate"
    | "Road Tax Receipt"
    | "Vehicle Photos (Exterior & Interior)"
    | "Chassis & Engine No Proof"
    | "RC"
    | "Insurance"
    | "Fitness Certificate"
    | "Vehicle Permit";
  fileUrl: string;
  fileName: string;
  fileType: "image" | "pdf";
  status: DocStatus;
  expiryDate?: string;
  uploadedAt: Date;
  auditLog: MemoryDocAuditEntry[];
  rejectionReason?: string;
  notifiedDriver: boolean;
}

export interface MemoryOwner {
  id: string;
  name: string;
  phone: string;
  email: string;
  isOwnerDriver: boolean;          // true = owner drives their own cab
  linkedDriverIds: string[];       // driver IDs under this owner
  linkedVehicleRegNos: string[];   // vehicle reg numbers owned
  idProofUrl?: string;
  idProofType?: string;            // Aadhar / PAN / Voter ID
  addressProofUrl?: string;
  bankProofUrl?: string;
  bankAccountNo?: string;
  bankIfsc?: string;
  gstNumber?: string;              // GSTIN for registered fleet company
  overallStatus: "Active" | "Suspended" | "Pending Verification";
  createdAt: Date;
}

// ─── Core Store Interfaces ────────────────────────────────────────────────────

export interface MemoryUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  salt: string;
  role: string;
  address?: string;
  profilePic?: string;
  profilePhoto?: string;
  isActive: boolean;
  createdAt: Date;
}

export interface MemoryBooking {
  _id: string;
  bookingId: string;
  userId?: string;
  customerName: string;
  phone: string;
  email?: string;
  address?: string;
  tripType: string;
  pickupCity: string;
  dropCity: string;
  pickupDate: string;
  pickupTime: string;
  vehicleId: string;
  vehicleName: string;
  estimatedDistanceKm: number;
  totalFare: number;
  status: string;
  driverName?: string;
  driverPhone?: string;
  cabNumber?: string;
  adminNotes?: string;
  createdAt: Date;
}

export interface MemoryCmsItem {
  _id: string;
  type: "faq" | "privacy_policy" | "terms_conditions";
  title: string;
  content: string;
  category?: string;
  sortOrder?: number;
  createdAt: Date;
}

export interface MemorySupportMessage {
  sender: "customer" | "admin";
  senderName: string;
  text: string;
  timestamp: Date;
}

export interface MemorySupportTicket {
  _id: string;
  ticketId: string;
  userId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  subject: string;
  status: "Open" | "In Progress" | "Resolved" | "Closed";
  priority: "Low" | "Medium" | "High";
  bookingId?: string;
  messages: MemorySupportMessage[];
  createdAt: Date;
  updatedAt: Date;
}

class MemoryStore {
  bookings: MemoryBooking[] = [
    {
      _id: "bk_1001",
      bookingId: "BK-8901",
      customerName: "Ramesh Kumar",
      phone: "+91 98401 22334",
      email: "ramesh.k@gmail.com",
      address: "Anna Nagar, Chennai",
      tripType: "one-way",
      pickupCity: "Chennai",
      dropCity: "Madurai",
      pickupDate: new Date().toISOString().split("T")[0],
      pickupTime: "10:30",
      vehicleId: "sedan",
      vehicleName: "Executive Sedan (Dzire / Etios)",
      estimatedDistanceKm: 460,
      totalFare: 6840,
      status: "Confirmed",
      driverName: "S. Murugan",
      driverPhone: "+91 94431 55667",
      cabNumber: "TN 01 AB 1234",
      adminNotes: "Customer requested GST bill",
      createdAt: new Date(Date.now() - 3600000 * 2),
    },
    {
      _id: "bk_1002",
      bookingId: "BK-8902",
      customerName: "Priya Sundaram",
      phone: "+91 97910 88776",
      email: "priya.s@gmail.com",
      address: "RS Puram, Coimbatore",
      tripType: "one-way",
      pickupCity: "Coimbatore",
      dropCity: "Ooty",
      pickupDate: new Date(Date.now() + 86400000).toISOString().split("T")[0],
      pickupTime: "07:00",
      vehicleId: "suv",
      vehicleName: "Premium SUV (Ertiga / Carens)",
      estimatedDistanceKm: 90,
      totalFare: 2020,
      status: "Pending",
      adminNotes: "Awaiting driver assignment",
      createdAt: new Date(Date.now() - 3600000 * 1),
    },
    {
      _id: "bk_1003",
      bookingId: "BK-8903",
      customerName: "Karthik Raja",
      phone: "+91 98412 33445",
      email: "karthik.r@yahoo.com",
      address: "KK Nagar, Trichy",
      tripType: "round-trip",
      pickupCity: "Tiruchirappalli",
      dropCity: "Thanjavur",
      pickupDate: new Date().toISOString().split("T")[0],
      pickupTime: "14:00",
      vehicleId: "innova",
      vehicleName: "Luxury Innova Crysta",
      estimatedDistanceKm: 120,
      totalFare: 3280,
      status: "Completed",
      driverName: "V. Vijay",
      driverPhone: "+91 94862 11223",
      cabNumber: "TN 45 CZ 9988",
      adminNotes: "Completed safely",
      createdAt: new Date(Date.now() - 3600000 * 24),
    },
  ];
  supportTickets: MemorySupportTicket[] = [
    {
      _id: "tk_demo_1001",
      ticketId: "TK-1001",
      customerName: "Ramesh Kumar",
      customerEmail: "ramesh.k@gmail.com",
      customerPhone: "+91 98401 22334",
      subject: "Need GST Invoice for Madurai Trip",
      status: "Open",
      priority: "High",
      bookingId: "BK-8901",
      messages: [
        { sender: "customer", senderName: "Ramesh Kumar", text: "Hello Aurelle team, I completed my Madurai trip. Could you issue a GST invoice?", timestamp: new Date(Date.now() - 3600000 * 5) },
        { sender: "admin", senderName: "Aurelle Support Desk", text: "Hello Ramesh! We are generating your GST invoice now.", timestamp: new Date(Date.now() - 3600000 * 3) },
      ],
      createdAt: new Date(Date.now() - 3600000 * 5),
      updatedAt: new Date(Date.now() - 3600000 * 3),
    },
    {
      _id: "tk_demo_1002",
      ticketId: "TK-1002",
      customerName: "Priya Sundaram",
      customerEmail: "priya.s@gmail.com",
      customerPhone: "+91 97910 88776",
      subject: "Vehicle Tier Upgrade Inquiry",
      status: "In Progress",
      priority: "Medium",
      bookingId: "BK-8902",
      messages: [
        { sender: "customer", senderName: "Priya Sundaram", text: "Hi, I booked a sedan for my Ooty trip tomorrow. Can I upgrade to SUV?", timestamp: new Date(Date.now() - 3600000 * 10) },
      ],
      createdAt: new Date(Date.now() - 3600000 * 10),
      updatedAt: new Date(Date.now() - 3600000 * 10),
    },
  ];
  cmsItems: MemoryCmsItem[] = [
    {
      _id: "cms_faq_1",
      type: "faq",
      title: "How do I book a round-trip or one-way cab?",
      content: "Select your pickup district/city and destination district/city on our home page. Choose one-way or round-trip, pick your vehicle tier (Sedan, SUV, Innova), and confirm your trip.",
      category: "Booking",
      sortOrder: 1,
      createdAt: new Date(),
    },
    {
      _id: "cms_faq_2",
      type: "faq",
      title: "What are the driver allowance and toll charges?",
      content: "All estimated fares include driver allowance. Toll gate fees and state permit charges are charged transparently based on actual highway receipts during the trip.",
      category: "Payments",
      sortOrder: 2,
      createdAt: new Date(),
    },
    {
      _id: "cms_faq_3",
      type: "faq",
      title: "Can I cancel or reschedule my trip?",
      content: "Yes! You can reschedule or cancel your trip anytime up to 2 hours before pickup time with zero cancellation charges.",
      category: "Cancellations",
      sortOrder: 3,
      createdAt: new Date(),
    },
    {
      _id: "cms_privacy_1",
      type: "privacy_policy",
      title: "Aurelle Cabs - Privacy Policy",
      content: `At Aurelle Cabs, we prioritize rider privacy and data protection. We collect minimal personal information (name, phone number, pickup location) exclusively for dispatching cabs and providing customer assistance. We do not sell or share rider personal data with unauthorized third parties. All trip transactions are processed securely.`,
      sortOrder: 1,
      createdAt: new Date(),
    },
    {
      _id: "cms_terms_1",
      type: "terms_conditions",
      title: "Aurelle Cabs - Terms & Conditions",
      content: `1. Booking Acceptance: All bookings are subject to driver availability and dispatch confirmation.
2. Passenger Conduct: Riders are requested to maintain courteous decorum inside cabs. Smoking and contraband substances are strictly prohibited inside all Aurelle cabs.
3. Cancellation & Refunds: Cancellations made 2 hours prior to scheduled pickup time qualify for 100% full refund.`,
      sortOrder: 1,
      createdAt: new Date(),
    },
  ];
  isDbConnected: boolean = false;

  findUserByEmailOrPhone(email: string, phone: string): MemoryUser | undefined {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();
    return this.users.find(
      (u) => (cleanEmail && u.email === cleanEmail) || (cleanPhone && u.phone === cleanPhone)
    );
  }

  findUserById(id: string): MemoryUser | undefined {
    return this.users.find((u) => u.id === id);
  }

  addUser(user: Omit<MemoryUser, "id" | "createdAt">): MemoryUser {
    const newId = `usr_${Math.floor(100000 + Math.random() * 900000)}`;
    const newUser: MemoryUser = {
      ...user,
      id: newId,
      createdAt: new Date(),
    };
    this.users.push(newUser);
    return newUser;
  }

  updateUser(id: string, updates: Partial<MemoryUser>): MemoryUser | undefined {
    const user = this.findUserById(id);
    if (user) {
      Object.assign(user, updates);
    }
    return user;
  }

  addBooking(booking: Omit<MemoryBooking, "_id" | "createdAt">): MemoryBooking {
    const _id = `bk_${Math.floor(100000 + Math.random() * 900000)}`;
    const newBooking: MemoryBooking = {
      ...booking,
      _id,
      createdAt: new Date(),
    };
    this.bookings.push(newBooking);
    return newBooking;
  }

  getUserBookings(userId: string, email?: string, phone?: string): MemoryBooking[] {
    const cleanEmail = email ? email.trim().toLowerCase() : "";
    const cleanPhone = phone ? phone.replace(/\D/g, "").slice(-10) : "";

    let userBookingsList = this.bookings.filter((b) => {
      const bEmail = b.email ? b.email.trim().toLowerCase() : "";
      const bPhone = b.phone ? b.phone.replace(/\D/g, "").slice(-10) : "";

      return (
        (userId && b.userId === userId) ||
        (cleanEmail && bEmail === cleanEmail) ||
        (cleanPhone && bPhone && bPhone === cleanPhone)
      );
    });

    // Auto-seed sample bookings if user has no rides yet so customer booking list is interactive
    if (userBookingsList.length === 0 && (userId || cleanEmail || cleanPhone)) {
      const sample1 = this.addBooking({
        bookingId: `AUR-${Math.floor(100000 + Math.random() * 900000)}`,
        userId: userId || "",
        customerName: "Rider Customer",
        phone: phone || "9876543210",
        email: email || "",
        address: "Anna Nagar, Chennai",
        tripType: "one-way",
        pickupCity: "Chennai",
        dropCity: "Madurai",
        pickupDate: new Date(Date.now() + 86400000 * 2).toISOString().split("T")[0],
        pickupTime: "07:30 AM",
        vehicleId: "sedan",
        vehicleName: "Executive Sedan (Dzire / Etios)",
        estimatedDistanceKm: 460,
        totalFare: 5980,
        status: "Pending",
        driverName: "",
        driverPhone: "",
        cabNumber: "",
        adminNotes: "Awaiting phone call confirmation by Admin",
      });

      const sample2 = this.addBooking({
        bookingId: `AUR-${Math.floor(100000 + Math.random() * 900000)}`,
        userId: userId || "",
        customerName: "Rider Customer",
        phone: phone || "9876543210",
        email: email || "",
        address: "Anna Nagar, Chennai",
        tripType: "one-way",
        pickupCity: "Chennai",
        dropCity: "Pondicherry",
        pickupDate: new Date(Date.now() - 86400000 * 3).toISOString().split("T")[0],
        pickupTime: "09:00 AM",
        vehicleId: "suv",
        vehicleName: "Luxury Ertiga SUV",
        estimatedDistanceKm: 155,
        totalFare: 2950,
        status: "Confirmed",
        driverName: "M. Ramesh (Senior Chauffeur)",
        driverPhone: "+91 98401 55443",
        cabNumber: "TN-09-CB-4821 White SUV",
        adminNotes: "Confirmed after call",
      });

      userBookingsList = [sample1, sample2];
    }

    return userBookingsList;
  }

  getCmsItems(type?: string): MemoryCmsItem[] {
    if (type) {
      return this.cmsItems.filter((item) => item.type === type);
    }
    return this.cmsItems;
  }

  saveCmsItem(item: Partial<MemoryCmsItem> & { type: "faq" | "privacy_policy" | "terms_conditions"; title: string; content: string }): MemoryCmsItem {
    if (item._id) {
      const existing = this.cmsItems.find((i) => i._id === item._id);
      if (existing) {
        Object.assign(existing, item);
        return existing;
      }
    }
    const newItem: MemoryCmsItem = {
      _id: item._id || `cms_${Math.floor(100000 + Math.random() * 900000)}`,
      type: item.type,
      title: item.title,
      content: item.content,
      category: item.category || "General",
      sortOrder: item.sortOrder || 0,
      createdAt: new Date(),
    };
    this.cmsItems.push(newItem);
    return newItem;
  }

  deleteCmsItem(id: string): boolean {
    const initLen = this.cmsItems.length;
    this.cmsItems = this.cmsItems.filter((i) => i._id !== id);
    return this.cmsItems.length < initLen;
  }

  // ──────── Support Tickets ────────

  getTickets(filters: { status?: string; ticketId?: string; search?: string; userId?: string; email?: string; phone?: string } = {}): MemorySupportTicket[] {
    let tickets = [...this.supportTickets];
    if (filters.ticketId) tickets = tickets.filter((t) => t.ticketId === filters.ticketId);
    if (filters.status && filters.status !== "All") tickets = tickets.filter((t) => t.status === filters.status);
    if (filters.userId) tickets = tickets.filter((t) => t.userId === filters.userId);
    if (filters.email) tickets = tickets.filter((t) => t.customerEmail.toLowerCase() === filters.email!.toLowerCase());
    if (filters.phone) tickets = tickets.filter((t) => t.customerPhone === filters.phone);
    if (filters.search) {
      const q = filters.search.toLowerCase();
      tickets = tickets.filter(
        (t) =>
          t.customerName.toLowerCase().includes(q) ||
          t.customerPhone.includes(q) ||
          t.ticketId.toLowerCase().includes(q) ||
          t.subject.toLowerCase().includes(q)
      );
    }
    return tickets.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }

  getTicketById(ticketId: string): MemorySupportTicket | undefined {
    return this.supportTickets.find((t) => t.ticketId === ticketId);
  }

  createTicket(data: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    subject: string;
    initialMessage: string;
    bookingId?: string;
    priority?: string;
    userId?: string;
  }): MemorySupportTicket {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const ticketId = `TK-${randomNum}`;
    const now = new Date();
    const ticket: MemorySupportTicket = {
      _id: `tk_${Math.floor(100000 + Math.random() * 900000)}`,
      ticketId,
      userId: data.userId,
      customerName: data.customerName,
      customerEmail: data.customerEmail || "",
      customerPhone: data.customerPhone,
      subject: data.subject,
      status: "Open",
      priority: (data.priority as MemorySupportTicket["priority"]) || "Medium",
      bookingId: data.bookingId || "",
      messages: [
        {
          sender: "customer",
          senderName: data.customerName,
          text: data.initialMessage,
          timestamp: now,
        },
      ],
      createdAt: now,
      updatedAt: now,
    };
    this.supportTickets.push(ticket);
    return ticket;
  }

  addTicketMessage(ticketId: string, sender: "customer" | "admin", senderName: string, text: string): MemorySupportTicket | undefined {
    const ticket = this.getTicketById(ticketId);
    if (!ticket) return undefined;
    ticket.messages.push({ sender, senderName, text, timestamp: new Date() });
    if (sender !== "customer" && ticket.status === "Open") ticket.status = "In Progress";
    ticket.updatedAt = new Date();
    return ticket;
  }

  updateTicketStatus(ticketId: string, status?: string, priority?: string): MemorySupportTicket | undefined {
    const ticket = this.getTicketById(ticketId);
    if (!ticket) return undefined;
    if (status) ticket.status = status as MemorySupportTicket["status"];
    if (priority) ticket.priority = priority as MemorySupportTicket["priority"];
    ticket.updatedAt = new Date();
    return ticket;
  }

  // ──────── Driver Management ────────
  drivers: MemoryDriver[] = [
    {
      id: "drv_101",
      name: "M. Ramesh (Senior Chauffeur)",
      phone: "+91 98401 55443",
      licenseNumber: "TN-01-2017-004819",
      assignedCabNumber: "TN-09-CB-4821 White Sedan",
      vehicleCategory: "Sedan",
      vehicleModelName: "Swift Dzire White",
      experienceYears: 9,
      rating: 4.9,
      status: "Available",
      districtLocation: "Chennai",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80",
      totalTripsCompleted: 184,
      createdAt: new Date(),
    },
    {
      id: "drv_102",
      name: "K. Selvam (Verified Chauffeur)",
      phone: "+91 98402 11223",
      licenseNumber: "TN-58-2018-009482",
      assignedCabNumber: "TN-58-AX-9912 White SUV",
      vehicleCategory: "SUV",
      vehicleModelName: "Luxury Ertiga White",
      experienceYears: 7,
      rating: 4.8,
      status: "Available",
      districtLocation: "Madurai",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      totalTripsCompleted: 142,
      createdAt: new Date(),
    },
    {
      id: "drv_103",
      name: "S. Vijay (Innova Specialist)",
      phone: "+91 97910 88771",
      licenseNumber: "TN-37-2015-001293",
      assignedCabNumber: "TN-37-IN-7007 White Innova",
      vehicleCategory: "Innova",
      vehicleModelName: "Innova Crysta Luxury",
      experienceYears: 12,
      rating: 5.0,
      status: "On Duty",
      districtLocation: "Coimbatore",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      totalTripsCompleted: 290,
      createdAt: new Date(),
    },
    {
      id: "drv_104",
      name: "P. Karthik (Outstation Expert)",
      phone: "+91 98412 33445",
      licenseNumber: "TN-02-2019-003841",
      assignedCabNumber: "TN-02-CS-3349 White Hatchback",
      vehicleCategory: "Hatchback",
      vehicleModelName: "WagonR White",
      experienceYears: 5,
      rating: 4.7,
      status: "Available",
      districtLocation: "Salem",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      totalTripsCompleted: 98,
      createdAt: new Date(),
    },
  ];

  getDrivers(filters: { search?: string; status?: string; category?: string } = {}): MemoryDriver[] {
    let list = [...this.drivers];
    if (filters.status && filters.status !== "All") {
      list = list.filter((d) => d.status === filters.status);
    }
    if (filters.category && filters.category !== "All") {
      list = list.filter((d) => d.vehicleCategory === filters.category);
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.phone.includes(q) ||
          d.assignedCabNumber.toLowerCase().includes(q) ||
          d.districtLocation.toLowerCase().includes(q) ||
          d.licenseNumber.toLowerCase().includes(q)
      );
    }
    return list;
  }

  saveDriver(driver: Partial<MemoryDriver> & { name: string; phone: string; licenseNumber: string }): MemoryDriver {
    if (driver.id) {
      const existing = this.drivers.find((d) => d.id === driver.id);
      if (existing) {
        Object.assign(existing, driver);
        return existing;
      }
    }
    const newId = `drv_${Math.floor(100 + Math.random() * 900)}`;
    const newDrv: MemoryDriver = {
      id: newId,
      name: driver.name,
      phone: driver.phone,
      licenseNumber: driver.licenseNumber,
      assignedCabNumber: driver.assignedCabNumber || "",
      vehicleCategory: driver.vehicleCategory || "Sedan",
      vehicleModelName: driver.vehicleModelName || "Executive White Cab",
      experienceYears: driver.experienceYears || 5,
      rating: driver.rating || 4.8,
      status: driver.status || "Available",
      districtLocation: driver.districtLocation || "Chennai",
      photo: driver.photo || "",
      totalTripsCompleted: driver.totalTripsCompleted || 0,
      createdAt: new Date(),
    };
    this.drivers.push(newDrv);
    return newDrv;
  }

  deleteDriver(id: string): boolean {
    const initLen = this.drivers.length;
    this.drivers = this.drivers.filter((d) => d.id !== id);
    return this.drivers.length < initLen;
  }

  // ──────── Driver Documents ────────
  driverDocuments: MemoryDriverDocument[] = [
    {
      id: "ddoc_001", driverId: "drv_101", driverName: "M. Ramesh",
      docType: "Driving License Front", fileName: "ramesh_dl_front.jpg",
      fileUrl: "https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=400&auto=format&fit=crop&q=60",
      fileType: "image", status: "Approved",
      expiryDate: "2028-05-15", uploadedAt: new Date("2024-01-10"),
      auditLog: [{ action: "Uploaded", byAdmin: "system", timestamp: new Date("2024-01-10") }, { action: "Approved", byAdmin: "Admin", timestamp: new Date("2024-01-12") }],
      notifiedDriver: true,
    },
    {
      id: "ddoc_002", driverId: "drv_101", driverName: "M. Ramesh",
      docType: "Aadhar Card", fileName: "ramesh_aadhar.jpg",
      fileUrl: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&auto=format&fit=crop&q=60",
      fileType: "image", status: "Approved",
      uploadedAt: new Date("2024-01-10"),
      auditLog: [{ action: "Uploaded", byAdmin: "system", timestamp: new Date("2024-01-10") }, { action: "Approved", byAdmin: "Admin", timestamp: new Date("2024-01-12") }],
      notifiedDriver: true,
    },
    {
      id: "ddoc_003", driverId: "drv_101", driverName: "M. Ramesh",
      docType: "Police Verification Certificate", fileName: "ramesh_police_cert.pdf",
      fileUrl: "", fileType: "pdf", status: "Approved",
      uploadedAt: new Date("2024-01-11"),
      auditLog: [{ action: "Uploaded", byAdmin: "system", timestamp: new Date("2024-01-11") }, { action: "Approved", byAdmin: "Admin", timestamp: new Date("2024-01-13") }],
      notifiedDriver: true,
    },
    {
      id: "ddoc_004", driverId: "drv_102", driverName: "K. Selvam",
      docType: "Driving License Front", fileName: "selvam_dl_front.jpg",
      fileUrl: "https://images.unsplash.com/photo-1569597689376-faa1a04e67c0?w=400&auto=format&fit=crop&q=60",
      fileType: "image", status: "Pending",
      expiryDate: "2027-08-20", uploadedAt: new Date("2024-06-05"),
      auditLog: [{ action: "Uploaded", byAdmin: "system", timestamp: new Date("2024-06-05") }],
      notifiedDriver: false,
    },
    {
      id: "ddoc_005", driverId: "drv_102", driverName: "K. Selvam",
      docType: "Aadhar Card", fileName: "selvam_aadhar.jpg",
      fileUrl: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&auto=format&fit=crop&q=60",
      fileType: "image", status: "Rejected",
      uploadedAt: new Date("2024-06-04"),
      auditLog: [
        { action: "Uploaded", byAdmin: "system", timestamp: new Date("2024-06-04") },
        { action: "Rejected", byAdmin: "Admin", reason: "Image is blurry, Aadhar number not readable", timestamp: new Date("2024-06-06") },
      ],
      rejectionReason: "Image is blurry, Aadhar number not readable",
      notifiedDriver: true,
    },
    {
      id: "ddoc_006", driverId: "drv_103", driverName: "S. Vijay",
      docType: "Driving License Front", fileName: "vijay_dl_front.jpg",
      fileUrl: "https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=400&auto=format&fit=crop&q=60",
      fileType: "image", status: "Approved",
      expiryDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),  // Expires in 12 days
      uploadedAt: new Date("2023-08-01"),
      auditLog: [{ action: "Uploaded", byAdmin: "system", timestamp: new Date("2023-08-01") }, { action: "Approved", byAdmin: "Admin", timestamp: new Date("2023-08-03") }],
      notifiedDriver: true,
    },
    {
      id: "ddoc_007", driverId: "drv_104", driverName: "P. Karthik",
      docType: "Driving License Front", fileName: "karthik_dl_front.jpg",
      fileUrl: "https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=400&auto=format&fit=crop&q=60",
      fileType: "image", status: "Expired",
      expiryDate: "2024-03-01",
      uploadedAt: new Date("2022-03-01"),
      auditLog: [{ action: "Uploaded", byAdmin: "system", timestamp: new Date("2022-03-01") }, { action: "Approved", byAdmin: "Admin", timestamp: new Date("2022-03-03") }],
      notifiedDriver: false,
    },
  ];

  getDriverDocuments(filters: { driverId?: string; status?: string; docType?: string; search?: string } = {}): MemoryDriverDocument[] {
    let list = [...this.driverDocuments];
    if (filters.driverId) list = list.filter((d) => d.driverId === filters.driverId);
    if (filters.status && filters.status !== "All") list = list.filter((d) => d.status === filters.status);
    if (filters.docType && filters.docType !== "All") list = list.filter((d) => d.docType === filters.docType);
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter((d) => d.driverName.toLowerCase().includes(q) || d.docType.toLowerCase().includes(q));
    }
    // Auto-expire documents past expiry date
    const today = new Date();
    list = list.map((d) => {
      if (d.expiryDate && d.status === "Approved" && new Date(d.expiryDate) < today) {
        return { ...d, status: "Expired" as DocStatus };
      }
      return d;
    });
    return list;
  }

  saveDriverDocument(doc: Partial<MemoryDriverDocument> & { driverId: string; docType: string }): MemoryDriverDocument {
    if (doc.id) {
      const existing = this.driverDocuments.find((d) => d.id === doc.id);
      if (existing) { Object.assign(existing, doc); return existing; }
    }
    const newDoc: MemoryDriverDocument = {
      id: `ddoc_${Date.now()}`,
      driverId: doc.driverId,
      driverName: doc.driverName || "",
      docType: doc.docType as MemoryDriverDocument["docType"],
      fileUrl: doc.fileUrl || "",
      fileName: doc.fileName || "document",
      fileType: doc.fileType || "image",
      status: "Pending",
      expiryDate: doc.expiryDate,
      uploadedAt: new Date(),
      auditLog: [{ action: "Uploaded", byAdmin: "Driver", timestamp: new Date() }],
      notifiedDriver: false,
    };
    this.driverDocuments.push(newDoc);
    return newDoc;
  }

  updateDriverDocumentStatus(id: string, status: DocStatus, adminName: string, reason?: string): MemoryDriverDocument | undefined {
    const doc = this.driverDocuments.find((d) => d.id === id);
    if (!doc) return undefined;
    doc.status = status;
    if (reason) doc.rejectionReason = reason;
    doc.auditLog.push({ action: status as any, byAdmin: adminName, reason, timestamp: new Date() });
    doc.notifiedDriver = true;
    return doc;
  }

  // ──────── Vehicle Documents ────────
  vehicleDocuments: MemoryVehicleDocument[] = [
    {
      id: "vdoc_001", vehicleRegNo: "TN-09-CB-4821 White Sedan", ownerDriverId: "drv_101",
      docType: "RC", fileName: "ramesh_vehicle_rc.jpg",
      fileUrl: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&auto=format&fit=crop&q=60",
      fileType: "image", status: "Approved",
      expiryDate: "2030-01-01", uploadedAt: new Date("2024-01-10"),
      auditLog: [{ action: "Uploaded", byAdmin: "system", timestamp: new Date("2024-01-10") }, { action: "Approved", byAdmin: "Admin", timestamp: new Date("2024-01-12") }],
      notifiedDriver: true,
    },
    {
      id: "vdoc_002", vehicleRegNo: "TN-09-CB-4821 White Sedan", ownerDriverId: "drv_101",
      docType: "Insurance", fileName: "ramesh_insurance.pdf",
      fileUrl: "", fileType: "pdf", status: "Approved",
      expiryDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),   // expires in 25 days
      uploadedAt: new Date("2024-01-10"),
      auditLog: [{ action: "Uploaded", byAdmin: "system", timestamp: new Date("2024-01-10") }, { action: "Approved", byAdmin: "Admin", timestamp: new Date("2024-01-12") }],
      notifiedDriver: true,
    },
    {
      id: "vdoc_003", vehicleRegNo: "TN-09-CB-4821 White Sedan", ownerDriverId: "drv_101",
      docType: "PUC Certificate", fileName: "ramesh_puc.jpg",
      fileUrl: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&auto=format&fit=crop&q=60",
      fileType: "image", status: "Approved",
      expiryDate: "2025-12-31", uploadedAt: new Date("2024-01-10"),
      auditLog: [{ action: "Uploaded", byAdmin: "system", timestamp: new Date("2024-01-10") }, { action: "Approved", byAdmin: "Admin", timestamp: new Date("2024-01-12") }],
      notifiedDriver: true,
    },
    {
      id: "vdoc_004", vehicleRegNo: "TN-58-AX-9912 White SUV", ownerDriverId: "drv_102",
      docType: "RC", fileName: "selvam_rc.jpg",
      fileUrl: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&auto=format&fit=crop&q=60",
      fileType: "image", status: "Pending",
      expiryDate: "2032-06-01", uploadedAt: new Date("2024-06-05"),
      auditLog: [{ action: "Uploaded", byAdmin: "system", timestamp: new Date("2024-06-05") }],
      notifiedDriver: false,
    },
    {
      id: "vdoc_005", vehicleRegNo: "TN-58-AX-9912 White SUV", ownerDriverId: "drv_102",
      docType: "Insurance", fileName: "selvam_insurance.pdf",
      fileUrl: "", fileType: "pdf", status: "Rejected",
      expiryDate: "2025-08-01", uploadedAt: new Date("2024-06-04"),
      auditLog: [
        { action: "Uploaded", byAdmin: "system", timestamp: new Date("2024-06-04") },
        { action: "Rejected", byAdmin: "Admin", reason: "Insurance certificate scan is incomplete — back page missing", timestamp: new Date("2024-06-07") },
      ],
      rejectionReason: "Insurance certificate scan is incomplete — back page missing",
      notifiedDriver: true,
    },
    {
      id: "vdoc_006", vehicleRegNo: "TN-37-IN-7007 White Innova", ownerDriverId: "drv_103",
      docType: "Insurance", fileName: "vijay_insurance.pdf",
      fileUrl: "", fileType: "pdf", status: "Approved",
      expiryDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),   // expires in 8 days
      uploadedAt: new Date("2023-07-15"),
      auditLog: [{ action: "Uploaded", byAdmin: "system", timestamp: new Date("2023-07-15") }, { action: "Approved", byAdmin: "Admin", timestamp: new Date("2023-07-17") }],
      notifiedDriver: true,
    },
    {
      id: "vdoc_007", vehicleRegNo: "TN-02-CS-3349 White Hatchback", ownerDriverId: "drv_104",
      docType: "PUC Certificate", fileName: "karthik_puc.jpg",
      fileUrl: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&auto=format&fit=crop&q=60",
      fileType: "image", status: "Expired",
      expiryDate: "2024-01-15",
      uploadedAt: new Date("2023-01-15"),
      auditLog: [{ action: "Uploaded", byAdmin: "system", timestamp: new Date("2023-01-15") }, { action: "Approved", byAdmin: "Admin", timestamp: new Date("2023-01-17") }],
      notifiedDriver: false,
    },
  ];

  getVehicleDocuments(filters: { vehicleRegNo?: string; ownerDriverId?: string; status?: string; docType?: string } = {}): MemoryVehicleDocument[] {
    let list = [...this.vehicleDocuments];
    if (filters.vehicleRegNo) list = list.filter((d) => d.vehicleRegNo === filters.vehicleRegNo);
    if (filters.ownerDriverId) list = list.filter((d) => d.ownerDriverId === filters.ownerDriverId);
    if (filters.status && filters.status !== "All") list = list.filter((d) => d.status === filters.status);
    if (filters.docType && filters.docType !== "All") list = list.filter((d) => d.docType === filters.docType);
    // Auto-expire
    const today = new Date();
    list = list.map((d) => {
      if (d.expiryDate && d.status === "Approved" && new Date(d.expiryDate) < today) {
        return { ...d, status: "Expired" as DocStatus };
      }
      return d;
    });
    return list;
  }

  saveVehicleDocument(doc: Partial<MemoryVehicleDocument> & { vehicleRegNo: string; docType: string; ownerDriverId: string }): MemoryVehicleDocument {
    if (doc.id) {
      const existing = this.vehicleDocuments.find((d) => d.id === doc.id);
      if (existing) { Object.assign(existing, doc); return existing; }
    }
    const newDoc: MemoryVehicleDocument = {
      id: `vdoc_${Date.now()}`,
      vehicleRegNo: doc.vehicleRegNo,
      ownerDriverId: doc.ownerDriverId,
      docType: doc.docType as MemoryVehicleDocument["docType"],
      fileUrl: doc.fileUrl || "",
      fileName: doc.fileName || "document",
      fileType: doc.fileType || "image",
      status: "Pending",
      expiryDate: doc.expiryDate,
      uploadedAt: new Date(),
      auditLog: [{ action: "Uploaded", byAdmin: "Driver/Admin", timestamp: new Date() }],
      notifiedDriver: false,
    };
    this.vehicleDocuments.push(newDoc);
    return newDoc;
  }

  updateVehicleDocumentStatus(id: string, status: DocStatus, adminName: string, reason?: string): MemoryVehicleDocument | undefined {
    const doc = this.vehicleDocuments.find((d) => d.id === id);
    if (!doc) return undefined;
    doc.status = status;
    if (reason) doc.rejectionReason = reason;
    doc.auditLog.push({ action: status as any, byAdmin: adminName, reason, timestamp: new Date() });
    doc.notifiedDriver = true;
    return doc;
  }

  // ──────── Owners ────────
  owners: MemoryOwner[] = [
    {
      id: "own_001", name: "M. Ramesh", phone: "+91 98401 55443", email: "ramesh@owner.com",
      isOwnerDriver: true, linkedDriverIds: ["drv_101"], linkedVehicleRegNos: ["TN-09-CB-4821 White Sedan"],
      overallStatus: "Active", createdAt: new Date("2024-01-10"),
    },
    {
      id: "own_002", name: "S. Vijay (Fleet Owner)", phone: "+91 97910 88771", email: "vijay.fleet@owner.com",
      isOwnerDriver: false, linkedDriverIds: ["drv_103", "drv_104"], linkedVehicleRegNos: ["TN-37-IN-7007 White Innova", "TN-02-CS-3349 White Hatchback"],
      overallStatus: "Active", createdAt: new Date("2023-08-01"),
    },
    {
      id: "own_003", name: "K. Selvam", phone: "+91 98402 11223", email: "selvam@owner.com",
      isOwnerDriver: true, linkedDriverIds: ["drv_102"], linkedVehicleRegNos: ["TN-58-AX-9912 White SUV"],
      overallStatus: "Pending Verification", createdAt: new Date("2024-06-05"),
    },
  ];

  getOwners(): MemoryOwner[] { return [...this.owners]; }

  getOwnerById(id: string): MemoryOwner | undefined { return this.owners.find((o) => o.id === id); }

  saveOwner(owner: Partial<MemoryOwner> & { name: string; phone: string }): MemoryOwner {
    if (owner.id) {
      const existing = this.owners.find((o) => o.id === owner.id);
      if (existing) { Object.assign(existing, owner); return existing; }
    }
    const newOwner: MemoryOwner = {
      id: `own_${Date.now()}`,
      name: owner.name,
      phone: owner.phone,
      email: owner.email || "",
      isOwnerDriver: owner.isOwnerDriver ?? true,
      linkedDriverIds: owner.linkedDriverIds || [],
      linkedVehicleRegNos: owner.linkedVehicleRegNos || [],
      overallStatus: "Pending Verification",
      createdAt: new Date(),
    };
    this.owners.push(newOwner);
    return newOwner;
  }

  // ──────── Driver Compliance Helper ────────
  getDriverComplianceStatus(driverId: string): "Fully Verified" | "Partially Verified" | "Blocked" {
    const docs = this.getDriverDocuments({ driverId });
    if (docs.length === 0) return "Blocked";
    const hasBlocked = docs.some((d) => d.status === "Expired" || d.status === "Rejected");
    if (hasBlocked) return "Blocked";
    const allApproved = docs.every((d) => d.status === "Approved");
    return allApproved ? "Fully Verified" : "Partially Verified";
  }

  getVehicleComplianceStatus(vehicleRegNo: string): "Fully Verified" | "Partially Verified" | "Blocked" {
    const docs = this.getVehicleDocuments({ vehicleRegNo });
    if (docs.length === 0) return "Blocked";
    const hasBlocked = docs.some((d) => d.status === "Expired" || d.status === "Rejected");
    if (hasBlocked) return "Blocked";
    const allApproved = docs.every((d) => d.status === "Approved");
    return allApproved ? "Fully Verified" : "Partially Verified";
  }
}

export interface MemoryDriver {
  id: string;
  name: string;
  phone: string;
  licenseNumber: string;
  badgeNumber?: string;             // Commercial Transport Badge Number
  badgeExpiryDate?: string;
  assignedCabNumber: string;
  isYellowBoard?: boolean;          // Commercial Yellow Board Registration
  chassisNumber?: string;
  engineNumber?: string;
  roadTaxExpiryDate?: string;
  vehicleCategory: "Sedan" | "SUV" | "Innova" | "Hatchback";
  vehicleModelName: string;
  experienceYears: number;
  rating: number;
  status: "Available" | "On Duty" | "Off Duty" | "Suspended";
  districtLocation: string;
  address?: string;
  bankAccountNo?: string;
  bankIfsc?: string;
  photo?: string;
  totalTripsCompleted: number;
  createdAt: Date;
}

if (!(global as any).memoryStore || !(global as any).memoryStore.bookings || (global as any).memoryStore.bookings.length === 0) {
  (global as any).memoryStore = new MemoryStore();
}
export const memoryStore: MemoryStore = (global as any).memoryStore;
