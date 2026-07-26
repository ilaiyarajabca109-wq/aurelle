"use client";

import React, { useState, useEffect } from "react";
import { Headphones, X, Send, CheckCircle2, AlertCircle, Lock, UserCheck } from "lucide-react";
import { useCustomerAuth } from "@/context/CustomerAuthContext";

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose }) => {
  const { user, isAuthenticated, setAuthModalOpen, setAuthMode } = useCustomerAuth();
  const [mode, setMode] = useState<"create" | "check">("create");
  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    subject: "",
    initialMessage: "",
    bookingId: "",
  });

  const [checkTicketId, setCheckTicketId] = useState("");
  const [foundTicket, setFoundTicket] = useState<any | null>(null);
  const [replyText, setReplyText] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errMsg, setErrMsg] = useState("");

  // Pre-fill user data when authenticated user opens modal
  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        customerName: user.name || "",
        customerPhone: user.phone || "",
        customerEmail: user.email || "",
      }));
    }
  }, [user]);

  if (!isOpen) return null;

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated || !user) {
      onClose();
      setAuthMode("register");
      setAuthModalOpen(true);
      return;
    }

    setLoading(true);
    setErrMsg("");
    setSuccessMsg("");

    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_ticket",
          customerName: user.name,
          customerPhone: user.phone,
          customerEmail: user.email,
          subject: form.subject,
          initialMessage: form.initialMessage,
          bookingId: form.bookingId,
          userId: user.id,
        }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setSuccessMsg(`Support Ticket ${data.data.ticketId} raised successfully! Our support desk agent will respond shortly.`);
        setForm({
          customerName: user.name || "",
          customerPhone: user.phone || "",
          customerEmail: user.email || "",
          subject: "",
          initialMessage: "",
          bookingId: "",
        });
      } else {
        setErrMsg(data.error || "Failed to raise ticket.");
      }
    } catch (err: any) {
      setErrMsg(err.message || "Network error.");
    } finally {
      setLoading(false);
    }
  };

  const handleCheckTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkTicketId.trim()) return;
    setLoading(true);
    setErrMsg("");

    try {
      const res = await fetch(`/api/support?ticketId=${encodeURIComponent(checkTicketId.trim())}`);
      const data = await res.json();
      if (data.success && Array.isArray(data.data) && data.data.length > 0) {
        setFoundTicket(data.data[0]);
      } else {
        setErrMsg("No ticket found with that Ticket Ref ID.");
        setFoundTicket(null);
      }
    } catch (err: any) {
      setErrMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSendCustomerReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!foundTicket || !replyText.trim()) return;
    setLoading(true);

    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "add_message",
          ticketId: foundTicket.ticketId,
          sender: "customer",
          senderName: user?.name || foundTicket.customerName,
          text: replyText.trim(),
        }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setReplyText("");
        setFoundTicket(data.data);
      }
    } catch (err: any) {
      setErrMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div className="bg-[#111827] text-white border border-[#D4AF37]/35 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5 relative overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#FAF3E0] border border-[#D4AF37]/40 flex items-center justify-center text-[#B8860B]">
              <Headphones size={18} />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-white leading-tight">24/7 Rider Support Desk</h3>
              <p className="text-[10px] text-slate-400">Intra-Tamil Nadu Trip Help &amp; Resolutions</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1.5 rounded-lg transition-colors cursor-pointer">
            <X size={20} />
          </button>
        </div>

        {/* WhatsApp Direct Chat Banner */}
        <div className="bg-emerald-950/80 border border-emerald-500/40 rounded-2xl p-3.5 flex items-center justify-between gap-3 shadow-md">
          <div className="space-y-0.5">
            <span className="text-[9px] uppercase font-bold tracking-widest text-emerald-400 block">Instant WhatsApp Rider Support</span>
            <span className="font-mono text-xs font-bold text-white">+91 8610201546</span>
          </div>
          <a
            href="https://wa.me/918610201546?text=Hi%20Aurelle%20Cabs,%20I%20need%20assistance%20with%20my%20cab%20booking."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] px-3.5 py-2 rounded-xl transition-all shadow-sm shrink-0 flex items-center gap-1.5 cursor-pointer"
          >
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        {/* Mode Switcher */}
        <div className="flex bg-slate-900 p-1 rounded-2xl border border-slate-800">
          <button
            onClick={() => {
              setMode("create");
              setSuccessMsg("");
              setErrMsg("");
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              mode === "create" ? "bg-[#B8860B] text-white shadow-sm" : "text-slate-400 hover:text-white"
            }`}
          >
            Raise Support Ticket
          </button>
          <button
            onClick={() => {
              setMode("check");
              setSuccessMsg("");
              setErrMsg("");
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              mode === "check" ? "bg-[#B8860B] text-white shadow-sm" : "text-slate-400 hover:text-white"
            }`}
          >
            Check Ticket Status
          </button>
        </div>

        {successMsg && (
          <div className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs p-3 rounded-2xl flex items-center gap-2 font-medium">
            <CheckCircle2 size={16} className="shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {errMsg && (
          <div className="bg-red-500/20 border border-red-500/40 text-red-300 text-xs p-3 rounded-2xl flex items-center gap-2 font-medium">
            <AlertCircle size={16} className="shrink-0" />
            <span>{errMsg}</span>
          </div>
        )}

        {/* Mode 1: Raise Ticket Form */}
        {mode === "create" && (
          <>
            {!isAuthenticated ? (
              /* Unauthenticated Lock Screen Prompt */
              <div className="bg-slate-900/90 border border-amber-500/30 p-6 rounded-2xl text-center space-y-4 shadow-inner">
                <div className="w-12 h-12 rounded-full bg-[#FAF3E0] border border-[#D4AF37]/40 flex items-center justify-center text-[#B8860B] mx-auto">
                  <Lock size={22} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif font-bold text-base text-white">Login / Registration Required</h4>
                  <p className="text-xs text-amber-200/80 leading-relaxed max-w-xs mx-auto">
                    Please log in or register your account first to raise a support ticket and track live agent responses.
                  </p>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    setAuthMode("register");
                    setAuthModalOpen(true);
                  }}
                  className="w-full bg-[#B8860B] hover:bg-[#9A7B31] text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md flex items-center justify-center gap-2"
                >
                  <Lock size={14} /> Login / Register to Raise Ticket
                </button>
              </div>
            ) : (
              /* Authenticated User Form */
              <form onSubmit={handleCreateTicket} className="space-y-3.5">
                <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-2.5 rounded-xl">
                  <span className="text-[11px] text-amber-400 font-bold flex items-center gap-1.5">
                    <UserCheck size={14} /> Logged in as {user?.name} ({user?.phone})
                  </span>
                  <span className="text-[9px] uppercase tracking-wider text-emerald-400 font-bold bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/30">
                    Verified Rider
                  </span>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                    Booking Reference ID (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.bookingId}
                    onChange={(e) => setForm({ ...form, bookingId: e.target.value })}
                    placeholder="e.g. BK-8901 (Leave blank if general inquiry)"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-amber-300 font-mono outline-none focus:border-[#B8860B]"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                    Subject / Issue Topic
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="e.g. Need GST Invoice / Pickup Time Change / Refund Inquiry"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#B8860B]"
                    required
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                    Detailed Message
                  </label>
                  <textarea
                    rows={3}
                    value={form.initialMessage}
                    onChange={(e) => setForm({ ...form, initialMessage: e.target.value })}
                    placeholder="Describe your request or issue in detail..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-white outline-none focus:border-[#B8860B]"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#B8860B] hover:bg-[#9A7B31] text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <Send size={14} /> Submit Support Ticket
                </button>
              </form>
            )}
          </>
        )}

        {/* Mode 2: Check Ticket Status & Reply Chat */}
        {mode === "check" && (
          <div className="space-y-4">
            <form onSubmit={handleCheckTicket} className="flex gap-2">
              <input
                type="text"
                value={checkTicketId}
                onChange={(e) => setCheckTicketId(e.target.value)}
                placeholder="Enter Ticket ID (e.g. TK-1001)..."
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#B8860B] font-mono"
              />
              <button
                type="submit"
                className="bg-[#B8860B] hover:bg-[#9A7B31] text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                Search
              </button>
            </form>

            {foundTicket && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <div>
                    <span className="text-[9px] font-mono text-amber-400 font-bold block">{foundTicket.ticketId}</span>
                    <h4 className="font-bold text-xs text-white">{foundTicket.subject}</h4>
                  </div>
                  <span className="text-[9px] font-extrabold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded">
                    {foundTicket.status}
                  </span>
                </div>

                <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                  {(foundTicket.messages || []).map((m: any, idx: number) => (
                    <div
                      key={idx}
                      className={`p-2.5 rounded-xl text-xs ${
                        m.sender === "customer"
                          ? "bg-slate-800 text-white"
                          : "bg-[#B8860B]/20 text-amber-200 border border-[#B8860B]/40"
                      }`}
                    >
                      <div className="flex justify-between text-[9px] font-mono text-slate-400 mb-1">
                        <span>{m.senderName}</span>
                        <span>{new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <p>{m.text}</p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendCustomerReply} className="flex gap-2 pt-2 border-t border-slate-800">
                  <input
                    type="text"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Type follow-up message..."
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white outline-none focus:border-[#B8860B]"
                  />
                  <button type="submit" className="bg-[#B8860B] text-white px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer">
                    Send
                  </button>
                </form>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
