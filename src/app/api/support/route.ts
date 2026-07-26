import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { SupportTicketModel } from "@/lib/models";
import { memoryStore } from "@/lib/memoryStore";

// GET support tickets
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status") || undefined;
    const ticketId = searchParams.get("ticketId") || undefined;
    const search = searchParams.get("search") || undefined;
    const userId = searchParams.get("userId") || undefined;
    const email = searchParams.get("email") || undefined;
    const phone = searchParams.get("phone") || undefined;

    const db = await connectToDatabase();

    if (!db) {
      // ── Fallback: memoryStore ──
      const tickets = memoryStore.getTickets({ status, ticketId, search, userId, email, phone });
      return NextResponse.json({ success: true, data: tickets });
    }

    // ── MongoDB path ──
    let query: any = {};
    if (status && status !== "All") query.status = status;
    if (ticketId) query.ticketId = ticketId;
    if (userId) query.userId = userId;
    if (email) query.customerEmail = email;
    if (phone) query.customerPhone = phone;
    if (search) {
      query.$or = [
        { customerName: { $regex: search, $options: "i" } },
        { customerPhone: { $regex: search, $options: "i" } },
        { ticketId: { $regex: search, $options: "i" } },
        { subject: { $regex: search, $options: "i" } },
      ];
    }

    const tickets = await SupportTicketModel.find(query).sort({ updatedAt: -1 });
    return NextResponse.json({ success: true, data: tickets });
  } catch (err: any) {
    // If MongoDB throws, fall back to memoryStore
    try {
      const { searchParams } = new URL(req.url);
      const tickets = memoryStore.getTickets({
        status: searchParams.get("status") || undefined,
        ticketId: searchParams.get("ticketId") || undefined,
        search: searchParams.get("search") || undefined,
        userId: searchParams.get("userId") || undefined,
        email: searchParams.get("email") || undefined,
        phone: searchParams.get("phone") || undefined,
      });
      return NextResponse.json({ success: true, data: tickets });
    } catch {
      return NextResponse.json({ success: false, error: err.message }, { status: 500 });
    }
  }
}

// POST create ticket OR add chat message
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action } = body;

    if (action === "create_ticket") {
      const { customerName, customerEmail, customerPhone, subject, initialMessage, bookingId, priority, userId } = body;
      if (!customerName || !customerPhone || !subject || !initialMessage) {
        return NextResponse.json(
          { success: false, error: "Name, phone, subject, and message are required." },
          { status: 400 }
        );
      }

      const db = await connectToDatabase();

      if (!db) {
        // ── Fallback: memoryStore ──
        const ticket = memoryStore.createTicket({
          customerName,
          customerEmail: customerEmail || "",
          customerPhone,
          subject,
          initialMessage,
          bookingId,
          priority,
          userId,
        });
        return NextResponse.json({ success: true, data: ticket, message: `Support Ticket ${ticket.ticketId} created successfully!` });
      }

      // ── MongoDB path ──
      try {
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        const ticketId = `TK-${randomNum}`;
        const ticket = await SupportTicketModel.create({
          ticketId,
          customerName,
          customerEmail: customerEmail || "",
          customerPhone,
          subject,
          status: "Open",
          priority: priority || "Medium",
          bookingId: bookingId || "",
          messages: [{ sender: "customer", senderName: customerName, text: initialMessage, timestamp: new Date() }],
        });
        return NextResponse.json({ success: true, data: ticket, message: `Support Ticket ${ticketId} created successfully!` });
      } catch {
        // MongoDB failed after connect — use memoryStore
        const ticket = memoryStore.createTicket({ customerName, customerEmail: customerEmail || "", customerPhone, subject, initialMessage, bookingId, priority, userId });
        return NextResponse.json({ success: true, data: ticket, message: `Support Ticket ${ticket.ticketId} created successfully!` });
      }

    } else if (action === "add_message") {
      const { ticketId, sender, senderName, text } = body;
      if (!ticketId || !text) {
        return NextResponse.json({ success: false, error: "Ticket ID and text message are required." }, { status: 400 });
      }

      const db = await connectToDatabase();

      if (!db) {
        // ── Fallback: memoryStore ──
        const ticket = memoryStore.addTicketMessage(ticketId, sender || "customer", senderName || "Customer", text);
        if (!ticket) return NextResponse.json({ success: false, error: "Ticket not found." }, { status: 404 });
        return NextResponse.json({ success: true, data: ticket, message: "Message sent successfully!" });
      }

      // ── MongoDB path ──
      try {
        const ticket = await SupportTicketModel.findOne({ ticketId });
        if (!ticket) return NextResponse.json({ success: false, error: "Ticket not found." }, { status: 404 });

        ticket.messages.push({
          sender: sender || "admin",
          senderName: senderName || (sender === "customer" ? ticket.customerName : "Aurelle Support Desk"),
          text,
          timestamp: new Date(),
        });
        if (sender !== "customer" && ticket.status === "Open") ticket.status = "In Progress";
        await ticket.save();
        return NextResponse.json({ success: true, data: ticket, message: "Message sent successfully!" });
      } catch {
        const ticket = memoryStore.addTicketMessage(ticketId, sender || "customer", senderName || "Customer", text);
        if (!ticket) return NextResponse.json({ success: false, error: "Ticket not found." }, { status: 404 });
        return NextResponse.json({ success: true, data: ticket, message: "Message sent successfully!" });
      }

    } else {
      return NextResponse.json({ success: false, error: "Invalid action." }, { status: 400 });
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// PUT update ticket status / priority
export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { ticketId, status, priority } = body;

    if (!ticketId) {
      return NextResponse.json({ success: false, error: "Ticket ID required." }, { status: 400 });
    }

    const db = await connectToDatabase();

    if (!db) {
      // ── Fallback: memoryStore ──
      const ticket = memoryStore.updateTicketStatus(ticketId, status, priority);
      if (!ticket) return NextResponse.json({ success: false, error: "Ticket not found." }, { status: 404 });
      return NextResponse.json({ success: true, data: ticket, message: `Ticket ${ticketId} updated.` });
    }

    // ── MongoDB path ──
    try {
      const ticket = await SupportTicketModel.findOne({ ticketId });
      if (!ticket) return NextResponse.json({ success: false, error: "Ticket not found." }, { status: 404 });
      if (status) ticket.status = status;
      if (priority) ticket.priority = priority;
      await ticket.save();
      return NextResponse.json({ success: true, data: ticket, message: `Ticket ${ticketId} status updated to ${status}.` });
    } catch {
      const ticket = memoryStore.updateTicketStatus(ticketId, status, priority);
      if (!ticket) return NextResponse.json({ success: false, error: "Ticket not found." }, { status: 404 });
      return NextResponse.json({ success: true, data: ticket, message: `Ticket ${ticketId} updated.` });
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
