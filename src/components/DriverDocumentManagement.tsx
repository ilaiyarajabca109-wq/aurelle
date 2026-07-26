"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  FileText,
  CheckCircle2,
  XCircle,
  RefreshCw,
  AlertTriangle,
  Clock,
  Eye,
  Upload,
  Shield,
  Car,
  User,
  Users,
  ChevronRight,
  X,
  Filter,
  Search,
  Calendar,
  AlertCircle,
  ShieldCheck,
  Trash2,
  Send,
} from "lucide-react";

// ─── Types ─────────────────────────────────────────────────────────────────────

type DocStatus = "Pending" | "Approved" | "Rejected" | "Expired" | "Re-upload Requested";

interface AuditEntry { action: string; byAdmin: string; reason?: string; timestamp: string | Date; }

interface DriverDoc {
  id: string; driverId: string; driverName: string; docType: string;
  fileUrl: string; fileName: string; fileType: "image" | "pdf";
  status: DocStatus; expiryDate?: string; uploadedAt: string;
  auditLog: AuditEntry[]; rejectionReason?: string; notifiedDriver: boolean;
}

interface VehicleDoc {
  id: string; vehicleRegNo: string; ownerDriverId: string; docType: string;
  fileUrl: string; fileName: string; fileType: "image" | "pdf";
  status: DocStatus; expiryDate?: string; uploadedAt: string;
  auditLog: AuditEntry[]; rejectionReason?: string; notifiedDriver: boolean;
}

interface Owner {
  id: string; name: string; phone: string; email: string;
  isOwnerDriver: boolean; linkedDriverIds: string[]; linkedVehicleRegNos: string[];
  overallStatus: string; driverCompliance: { driverId: string; status: string }[];
  vehicleCompliance: { vehicleRegNo: string; status: string }[];
  fleetStatus: "Duty Ready" | "Blocked" | "Partial";
  totalVehicles: number; totalDrivers: number; dutyReadyCount: number;
}

// ─── Helpers ───────────────────────────────────────────────────────────────────

function daysUntilExpiry(expiryDate?: string): number | null {
  if (!expiryDate) return null;
  const diff = new Date(expiryDate).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function ExpiryBadge({ expiryDate }: { expiryDate?: string }) {
  const days = daysUntilExpiry(expiryDate);
  if (days === null) return <span className="text-slate-500 text-[10px]">No Expiry</span>;
  if (days < 0) return <span className="text-[10px] font-bold text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full border border-red-500/30">Expired</span>;
  if (days <= 7) return <span className="text-[10px] font-bold text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded-full border border-orange-500/30 animate-pulse">⚠ {days}d left</span>;
  if (days <= 30) return <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/30">⏳ {days}d left</span>;
  return <span className="text-[10px] text-slate-400">{new Date(expiryDate!).toLocaleDateString("en-IN")}</span>;
}

function StatusBadge({ status }: { status: DocStatus }) {
  const map: Record<DocStatus, string> = {
    Approved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    Pending: "bg-amber-500/10 text-amber-400 border-amber-500/30 animate-pulse",
    Rejected: "bg-red-500/10 text-red-400 border-red-500/30",
    Expired: "bg-red-900/30 text-red-300 border-red-700/40",
    "Re-upload Requested": "bg-blue-500/10 text-blue-400 border-blue-500/30",
  };
  return (
    <span className={`text-[9px] font-bold uppercase px-2.5 py-1 rounded-full border ${map[status] || ""}`}>
      {status}
    </span>
  );
}

function ComplianceBadge({ status }: { status: string }) {
  if (status === "Fully Verified") return <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1"><ShieldCheck size={10} /> Verified</span>;
  if (status === "Blocked") return <span className="text-[10px] font-bold text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full border border-red-500/30 flex items-center gap-1"><AlertCircle size={10} /> Blocked</span>;
  return <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/30 flex items-center gap-1"><Clock size={10} /> Partial</span>;
}

// ─── Document Viewer Modal ─────────────────────────────────────────────────────

function DocViewerModal({ doc, onClose }: { doc: DriverDoc | VehicleDoc; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b border-slate-800">
          <div>
            <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
              <FileText size={18} className="text-amber-400" /> {doc.docType}
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {"driverName" in doc ? `Driver: ${doc.driverName}` : `Vehicle: ${doc.vehicleRegNo}`} — {doc.fileName}
            </p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-slate-800 cursor-pointer">
            <X size={20} />
          </button>
        </div>

        {/* Document Preview */}
        <div className="p-5 space-y-4">
          {doc.fileType === "image" && doc.fileUrl ? (
            <div className="rounded-2xl overflow-hidden border border-slate-700 bg-slate-950">
              <img src={doc.fileUrl} alt={doc.docType} className="w-full object-contain max-h-80" />
            </div>
          ) : doc.fileType === "pdf" ? (
            <div className="rounded-2xl border border-slate-700 bg-slate-950 p-10 text-center">
              <FileText size={48} className="text-amber-400 mx-auto mb-3" />
              <p className="text-slate-300 font-semibold">{doc.fileName}</p>
              <p className="text-xs text-slate-500 mt-1">PDF document — preview not available in prototype mode</p>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-700 bg-slate-950 p-10 text-center">
              <Upload size={48} className="text-slate-600 mx-auto mb-3" />
              <p className="text-slate-500">No document uploaded yet</p>
            </div>
          )}

          {/* Document Metadata */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="bg-slate-800 rounded-xl p-3">
              <span className="text-slate-400 block text-[10px] uppercase font-bold mb-1">Status</span>
              <StatusBadge status={doc.status} />
            </div>
            <div className="bg-slate-800 rounded-xl p-3">
              <span className="text-slate-400 block text-[10px] uppercase font-bold mb-1">Uploaded</span>
              <span className="text-white font-semibold">{new Date(doc.uploadedAt).toLocaleDateString("en-IN")}</span>
            </div>
            {doc.expiryDate && (
              <div className="bg-slate-800 rounded-xl p-3">
                <span className="text-slate-400 block text-[10px] uppercase font-bold mb-1">Expiry</span>
                <ExpiryBadge expiryDate={doc.expiryDate} />
              </div>
            )}
            {doc.rejectionReason && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 col-span-2">
                <span className="text-red-400 block text-[10px] uppercase font-bold mb-1">Rejection Reason</span>
                <span className="text-red-300 text-xs">{doc.rejectionReason}</span>
              </div>
            )}
          </div>

          {/* Audit Log */}
          <div className="bg-slate-800/50 rounded-2xl p-4">
            <h4 className="text-[11px] uppercase font-bold text-slate-400 mb-3 flex items-center gap-1.5"><Clock size={12} /> Audit Trail</h4>
            <div className="space-y-2">
              {[...doc.auditLog].reverse().map((entry, i) => (
                <div key={i} className="flex items-start gap-3 text-xs">
                  <div className={`w-2 h-2 rounded-full mt-1 shrink-0 ${
                    entry.action === "Approved" ? "bg-emerald-400" :
                    entry.action === "Rejected" ? "bg-red-400" :
                    entry.action === "Uploaded" ? "bg-blue-400" : "bg-amber-400"
                  }`} />
                  <div>
                    <span className="font-bold text-white">{entry.action}</span>
                    <span className="text-slate-400"> by {entry.byAdmin} • {new Date(entry.timestamp).toLocaleString("en-IN")}</span>
                    {entry.reason && <p className="text-amber-300 mt-0.5">Reason: {entry.reason}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Document Row Actions ──────────────────────────────────────────────────────

function DocActionButtons({
  doc, onAction, showToast,
}: {
  doc: DriverDoc | VehicleDoc;
  onAction: (id: string, action: string, reason?: string) => void;
  showToast: (msg: string, type: string) => void;
}) {
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectInput, setShowRejectInput] = useState(false);

  return (
    <div className="flex flex-col gap-1.5 min-w-[180px]">
      <div className="flex items-center gap-1.5">
        {doc.status !== "Approved" && (
          <button
            onClick={() => onAction(doc.id, "approve")}
            className="bg-emerald-500/15 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 px-2.5 py-1.5 rounded-xl text-[10px] font-bold flex items-center gap-1 cursor-pointer"
          >
            <CheckCircle2 size={11} /> Approve
          </button>
        )}
        {doc.status !== "Rejected" && (
          <button
            onClick={() => setShowRejectInput(!showRejectInput)}
            className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 px-2.5 py-1.5 rounded-xl text-[10px] font-bold flex items-center gap-1 cursor-pointer"
          >
            <XCircle size={11} /> Reject
          </button>
        )}
        {doc.status !== "Re-upload Requested" && (
          <button
            onClick={() => onAction(doc.id, "reupload")}
            className="bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 px-2.5 py-1.5 rounded-xl text-[10px] font-bold flex items-center gap-1 cursor-pointer"
            title="Request Re-upload"
          >
            <RefreshCw size={11} />
          </button>
        )}
      </div>

      {showRejectInput && (
        <div className="flex flex-col gap-1.5 mt-1">
          <textarea
            rows={2}
            placeholder="Rejection reason (required)..."
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            className="w-full bg-slate-800 border border-red-500/40 rounded-xl px-2.5 py-1.5 text-[10px] text-white outline-none focus:border-red-400 resize-none"
          />
          <div className="flex gap-1.5">
            <button
              onClick={() => {
                if (!rejectReason.trim()) {
                  showToast("Rejection reason is required", "error");
                  return;
                }
                onAction(doc.id, "reject", rejectReason.trim());
                setShowRejectInput(false);
                setRejectReason("");
              }}
              className="bg-red-500 hover:bg-red-400 text-white px-3 py-1.5 rounded-xl text-[10px] font-bold cursor-pointer"
            >
              Confirm Reject
            </button>
            <button onClick={() => setShowRejectInput(false)} className="text-slate-400 text-[10px] px-2 cursor-pointer">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Upload Document Modal ─────────────────────────────────────────────────────

function UploadDocModal({
  drivers, onSubmit, onClose,
}: {
  drivers: any[];
  onSubmit: (data: any) => void;
  onClose: () => void;
}) {
  const [form, setForm] = useState({
    driverId: "", driverName: "", docType: "Driving License Front",
    expiryDate: "", fileType: "image" as "image" | "pdf",
    fileName: "document.jpg", fileUrl: "",
  });
  const [previewUrl, setPreviewUrl] = useState("");

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setForm((prev) => ({ ...prev, fileName: file.name, fileType: file.type.includes("pdf") ? "pdf" : "image" }));
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setPreviewUrl(result);
      setForm((prev) => ({ ...prev, fileUrl: result }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-amber-500/50 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl text-white">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="font-serif text-lg font-bold flex items-center gap-2"><Upload size={18} className="text-amber-400" /> Upload Driver Document</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white cursor-pointer"><X size={20} /></button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-[10px] uppercase font-bold text-slate-300 block mb-1">Select Driver</label>
            <select
              value={form.driverId}
              onChange={(e) => {
                const drv = drivers.find((d) => (d.id || d._id) === e.target.value);
                setForm((prev) => ({ ...prev, driverId: e.target.value, driverName: drv?.name || "" }));
              }}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
            >
              <option value="">-- Select Driver --</option>
              {drivers.map((d) => <option key={d.id || d._id} value={d.id || d._id}>{d.name}</option>)}
            </select>
          </div>

          <div>
            <label className="text-[10px] uppercase font-bold text-slate-300 block mb-1">Document Type</label>
            <select
              value={form.docType}
              onChange={(e) => setForm((prev) => ({ ...prev, docType: e.target.value }))}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
            >
              <optgroup label="A. Commercial Vehicle Documents">
                <option value="Commercial RC (Yellow Board)">Commercial RC (Yellow Board Taxi)</option>
                <option value="Commercial Vehicle Insurance">Commercial Vehicle Insurance (Passenger Cover)</option>
                <option value="Fitness Certificate (FC)">Fitness Certificate (FC)</option>
                <option value="Vehicle Permit (Tourist/State)">Permit (State / All India Tourist Permit)</option>
                <option value="PUC Certificate">Pollution Certificate (PUC)</option>
                <option value="Road Tax Receipt">Commercial Road Tax Receipt</option>
                <option value="Vehicle Photos (Exterior & Interior)">Vehicle Photos (Front, Back, Sides & Interior)</option>
                <option value="Chassis & Engine No Proof">Chassis &amp; Engine No Proof</option>
              </optgroup>
              <optgroup label="B. Owner Documents">
                <option value="Owner ID Proof">Owner ID Proof (Aadhar / PAN / Voter ID)</option>
                <option value="Owner Address Proof">Owner Address Proof</option>
                <option value="Owner Bank Passbook / Cancelled Cheque">Owner Bank Passbook / Cancelled Cheque</option>
                <option value="Owner Photo">Owner Passport Photo</option>
                <option value="GST Certificate">GST Certificate (Fleet Company - Optional)</option>
              </optgroup>
              <optgroup label="C. Driver Documents">
                <option value="DL Front with Badge">DL Front (with Commercial Transport Badge)</option>
                <option value="DL Back with Badge">DL Back (with Badge Endorsement)</option>
                <option value="Driver Photo">Driver Passport Photo (Recent)</option>
                <option value="Driver Aadhar / ID Proof">Driver Aadhar / ID Proof</option>
                <option value="Police Verification Certificate">Police Verification Certificate (Mandatory)</option>
                <option value="Driver Address Proof">Driver Address Proof</option>
              </optgroup>
            </select>
          </div>

          <div>
            <label className="text-[10px] uppercase font-bold text-slate-300 block mb-1">Expiry Date (if applicable)</label>
            <input type="date" value={form.expiryDate} onChange={(e) => setForm((prev) => ({ ...prev, expiryDate: e.target.value }))}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500" />
          </div>

          <div>
            <label className="text-[10px] uppercase font-bold text-slate-300 block mb-1">Upload File (Image or PDF)</label>
            <input type="file" accept="image/*,.pdf" onChange={handleFile}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none file:mr-3 file:text-xs file:bg-amber-500 file:text-slate-950 file:border-0 file:font-bold file:px-3 file:py-1 file:rounded-lg file:cursor-pointer" />
          </div>

          {previewUrl && form.fileType === "image" && (
            <div className="rounded-xl overflow-hidden border border-slate-700">
              <img src={previewUrl} alt="preview" className="w-full max-h-40 object-contain bg-slate-950" />
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
          <button onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-700 text-xs text-slate-400 hover:text-white cursor-pointer">Cancel</button>
          <button
            onClick={() => {
              if (!form.driverId || !form.docType) return;
              onSubmit(form);
              onClose();
            }}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Upload size={14} /> Upload Document
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function DriverDocumentManagement({
  drivers,
  showToast,
  currentUserName = "Admin",
}: {
  drivers: any[];
  showToast: (msg: string, type?: any) => void;
  currentUserName?: string;
}) {
  const [docSubTab, setDocSubTab] = useState<"desk" | "fleet" | "expiry">("desk");
  const [driverDocs, setDriverDocs] = useState<DriverDoc[]>([]);
  const [vehicleDocs, setVehicleDocs] = useState<VehicleDoc[]>([]);
  const [owners, setOwners] = useState<Owner[]>([]);
  const [loading, setLoading] = useState(false);
  const [docTypeFilter, setDocTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [docSearch, setDocSearch] = useState("");
  const [viewingDoc, setViewingDoc] = useState<DriverDoc | VehicleDoc | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [expandedAudit, setExpandedAudit] = useState<string | null>(null);
  const [activeDocSection, setActiveDocSection] = useState<"driver" | "vehicle">("driver");

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [dRes, vRes, oRes] = await Promise.all([
        fetch("/api/driver-documents"),
        fetch("/api/vehicle-documents"),
        fetch("/api/owners"),
      ]);
      const [dData, vData, oData] = await Promise.all([dRes.json(), vRes.json(), oRes.json()]);
      if (dData.success) setDriverDocs(dData.data || []);
      if (vData.success) setVehicleDocs(vData.data || []);
      if (oData.success) setOwners(oData.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const handleDocAction = useCallback(async (id: string, action: string, reason?: string, isVehicle = false) => {
    const endpoint = isVehicle ? "/api/vehicle-documents" : "/api/driver-documents";
    const res = await fetch(endpoint, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, action, reason, adminName: currentUserName }),
    });
    const data = await res.json();
    if (data.success) {
      showToast(data.message || "Action completed", "success");
      fetchAll();
    } else {
      showToast(data.error || "Action failed", "error");
    }
  }, [currentUserName, fetchAll, showToast]);

  const handleUploadDoc = async (formData: any) => {
    const res = await fetch("/api/driver-documents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    if (data.success) { showToast("Document uploaded successfully!", "success"); fetchAll(); }
    else showToast(data.error || "Upload failed", "error");
  };

  // ── Computed Stats ────────────────────────────────────────────────────────
  const allDocs = [...driverDocs, ...vehicleDocs];
  const pendingCount = allDocs.filter((d) => d.status === "Pending").length;
  const rejectedCount = allDocs.filter((d) => d.status === "Rejected").length;
  const expiredCount = allDocs.filter((d) => d.status === "Expired").length;
  const approvedCount = allDocs.filter((d) => d.status === "Approved").length;

  const expiryAlerts = allDocs
    .filter((d) => {
      const days = daysUntilExpiry(d.expiryDate);
      return days !== null && days >= 0 && days <= 30;
    })
    .sort((a, b) => {
      const da = daysUntilExpiry(a.expiryDate) ?? 999;
      const db = daysUntilExpiry(b.expiryDate) ?? 999;
      return da - db;
    });

  // filtered lists
  const filteredDriverDocs = driverDocs.filter((d) => {
    if (statusFilter !== "All" && d.status !== statusFilter) return false;
    if (docTypeFilter !== "All" && d.docType !== docTypeFilter) return false;
    if (docSearch && !d.driverName.toLowerCase().includes(docSearch.toLowerCase()) && !d.docType.toLowerCase().includes(docSearch.toLowerCase())) return false;
    return true;
  });

  const filteredVehicleDocs = vehicleDocs.filter((d) => {
    if (statusFilter !== "All" && d.status !== statusFilter) return false;
    if (docTypeFilter !== "All" && d.docType !== docTypeFilter) return false;
    if (docSearch && !d.vehicleRegNo.toLowerCase().includes(docSearch.toLowerCase()) && !d.docType.toLowerCase().includes(docSearch.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Sub-tab Navigation */}
      <div className="flex gap-1 bg-slate-900 border border-slate-800 rounded-2xl p-1.5 w-fit">
        {[
          { key: "desk", label: "📄 Documents Desk", icon: FileText },
          { key: "fleet", label: "🚗 Fleet Owners", icon: Users },
          { key: "expiry", label: "⏳ Expiry Alerts", icon: AlertTriangle },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setDocSubTab(key as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              docSubTab === key
                ? "bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-md"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ─── DOCUMENTS DESK ─── */}
      {docSubTab === "desk" && (
        <div className="space-y-6">
          {/* Dashboard Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {[
              { label: "Total Docs", value: allDocs.length, color: "text-white", border: "border-slate-700" },
              { label: "Pending Review", value: pendingCount, color: "text-amber-400", border: "border-amber-500/30" },
              { label: "Approved", value: approvedCount, color: "text-emerald-400", border: "border-emerald-500/30" },
              { label: "Rejected", value: rejectedCount, color: "text-red-400", border: "border-red-500/30" },
              { label: "Expired", value: expiredCount, color: "text-orange-400 animate-pulse", border: "border-orange-500/30" },
            ].map(({ label, value, color, border }) => (
              <div key={label} className={`bg-slate-900 border ${border} rounded-2xl p-4`}>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">{label}</span>
                <span className={`font-serif text-2xl font-bold ${color} block`}>{value}</span>
              </div>
            ))}
          </div>

          {/* Filter & Action Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row items-center gap-3 justify-between">
            <div className="flex items-center gap-3 w-full md:w-auto flex-wrap">
              <div className="relative">
                <Search size={13} className="absolute left-3 top-2.5 text-slate-400" />
                <input placeholder="Search driver/doc..." value={docSearch} onChange={(e) => setDocSearch(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl pl-8 pr-3 py-2 text-xs text-white outline-none focus:border-amber-500 w-52" />
              </div>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500">
                <option value="All">All Statuses</option>
                {["Pending", "Approved", "Rejected", "Expired", "Re-upload Requested"].map((s) => <option key={s}>{s}</option>)}
              </select>
              <select value={docTypeFilter} onChange={(e) => setDocTypeFilter(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500">
                <option value="All">All Doc Types</option>
                {["Driving License Front", "Driving License Back", "Aadhar Card", "Driver Photo", "Police Verification Certificate", "Bank Passbook",
                  "RC", "Insurance", "Fitness Certificate", "Vehicle Permit", "PUC Certificate"].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button onClick={() => setShowUploadModal(true)}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer">
                <Upload size={14} /> Upload Document
              </button>
              <button onClick={fetchAll}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer">
                <RefreshCw size={13} className={loading ? "animate-spin" : ""} /> Refresh
              </button>
            </div>
          </div>

          {/* Section Toggle */}
          <div className="flex gap-2">
            <button onClick={() => setActiveDocSection("driver")}
              className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${activeDocSection === "driver" ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-400 hover:text-white"}`}>
              <User size={12} className="inline mr-1" /> Driver Documents ({filteredDriverDocs.length})
            </button>
            <button onClick={() => setActiveDocSection("vehicle")}
              className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${activeDocSection === "vehicle" ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-400 hover:text-white"}`}>
              <Car size={12} className="inline mr-1" /> Vehicle Documents ({filteredVehicleDocs.length})
            </button>
          </div>

          {/* Driver Docs Table */}
          {activeDocSection === "driver" && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-950 border-b border-slate-800 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      <th className="p-4">Driver & Document Type</th>
                      <th className="p-4">Preview</th>
                      <th className="p-4">Upload Date</th>
                      <th className="p-4">Expiry</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {filteredDriverDocs.length === 0 ? (
                      <tr><td colSpan={6} className="p-8 text-center text-slate-500">No driver documents match filters.</td></tr>
                    ) : filteredDriverDocs.map((doc) => {
                      const days = daysUntilExpiry(doc.expiryDate);
                      const rowHighlight = doc.status === "Expired" || (days !== null && days < 0)
                        ? "bg-red-950/20"
                        : days !== null && days <= 7
                        ? "bg-orange-950/20"
                        : days !== null && days <= 30
                        ? "bg-amber-950/10"
                        : "";
                      return (
                        <tr key={doc.id} className={`${rowHighlight} hover:bg-slate-800/40 transition-colors`}>
                          <td className="p-4">
                            <div className="font-bold text-white">{doc.driverName}</div>
                            <div className="text-slate-400 flex items-center gap-1 mt-0.5">
                              <FileText size={10} /> {doc.docType}
                            </div>
                          </td>
                          <td className="p-4">
                            {doc.fileType === "image" && doc.fileUrl ? (
                              <button onClick={() => setViewingDoc(doc)} className="cursor-pointer group relative">
                                <img src={doc.fileUrl} alt={doc.docType} className="w-14 h-10 object-cover rounded-lg border border-slate-700 group-hover:border-amber-500 transition-colors" />
                                <Eye size={14} className="absolute inset-0 m-auto text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                              </button>
                            ) : (
                              <button onClick={() => setViewingDoc(doc)}
                                className="bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 px-2.5 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer">
                                <Eye size={11} /> View
                              </button>
                            )}
                          </td>
                          <td className="p-4 text-slate-300">{new Date(doc.uploadedAt).toLocaleDateString("en-IN")}</td>
                          <td className="p-4"><ExpiryBadge expiryDate={doc.expiryDate} /></td>
                          <td className="p-4"><StatusBadge status={doc.status} /></td>
                          <td className="p-4">
                            <DocActionButtons doc={doc} onAction={(id, action, reason) => handleDocAction(id, action, reason, false)} showToast={showToast} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Vehicle Docs Table */}
          {activeDocSection === "vehicle" && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-950 border-b border-slate-800 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      <th className="p-4">Vehicle & Document Type</th>
                      <th className="p-4">Preview</th>
                      <th className="p-4">Upload Date</th>
                      <th className="p-4">Expiry</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {filteredVehicleDocs.length === 0 ? (
                      <tr><td colSpan={6} className="p-8 text-center text-slate-500">No vehicle documents match filters.</td></tr>
                    ) : filteredVehicleDocs.map((doc) => {
                      const days = daysUntilExpiry(doc.expiryDate);
                      const rowHighlight = doc.status === "Expired" || (days !== null && days < 0)
                        ? "bg-red-950/20"
                        : days !== null && days <= 7 ? "bg-orange-950/20"
                        : days !== null && days <= 30 ? "bg-amber-950/10" : "";
                      return (
                        <tr key={doc.id} className={`${rowHighlight} hover:bg-slate-800/40 transition-colors`}>
                          <td className="p-4">
                            <div className="font-bold text-amber-400 font-mono text-[11px]">{doc.vehicleRegNo}</div>
                            <div className="text-slate-400 flex items-center gap-1 mt-0.5"><FileText size={10} /> {doc.docType}</div>
                          </td>
                          <td className="p-4">
                            {doc.fileType === "image" && doc.fileUrl ? (
                              <button onClick={() => setViewingDoc(doc)} className="cursor-pointer group relative">
                                <img src={doc.fileUrl} alt={doc.docType} className="w-14 h-10 object-cover rounded-lg border border-slate-700 group-hover:border-amber-500 transition-colors" />
                                <Eye size={14} className="absolute inset-0 m-auto text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                              </button>
                            ) : (
                              <button onClick={() => setViewingDoc(doc)} className="bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 px-2.5 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer">
                                <Eye size={11} /> View
                              </button>
                            )}
                          </td>
                          <td className="p-4 text-slate-300">{new Date(doc.uploadedAt).toLocaleDateString("en-IN")}</td>
                          <td className="p-4"><ExpiryBadge expiryDate={doc.expiryDate} /></td>
                          <td className="p-4"><StatusBadge status={doc.status} /></td>
                          <td className="p-4">
                            <DocActionButtons doc={doc} onAction={(id, action, reason) => handleDocAction(id, action, reason, true)} showToast={showToast} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ─── FLEET OWNERS TAB ─── */}
      {docSubTab === "fleet" && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2"><Users size={20} className="text-amber-400" /> Fleet Owner Compliance Dashboard</h3>
              <p className="text-xs text-slate-400 mt-1">Overview of owner-driver relationships, vehicle assignments, and fleet-wide compliance.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {owners.map((owner) => {
              const borderColor = owner.fleetStatus === "Duty Ready" ? "border-emerald-500/40"
                : owner.fleetStatus === "Blocked" ? "border-red-500/40" : "border-amber-500/40";
              const headerGradient = owner.fleetStatus === "Duty Ready" ? "from-emerald-500/10 to-transparent"
                : owner.fleetStatus === "Blocked" ? "from-red-500/10 to-transparent" : "from-amber-500/10 to-transparent";

              return (
                <div key={owner.id} className={`bg-slate-900 border ${borderColor} rounded-3xl overflow-hidden shadow-lg`}>
                  {/* Owner Header */}
                  <div className={`bg-gradient-to-r ${headerGradient} p-5 border-b border-slate-800`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                            owner.isOwnerDriver ? "bg-blue-500/10 text-blue-400 border-blue-500/30" : "bg-purple-500/10 text-purple-400 border-purple-500/30"
                          }`}>
                            {owner.isOwnerDriver ? "Owner-Driver" : "Fleet Owner"}
                          </span>
                        </div>
                        <h4 className="font-serif text-base font-bold text-white">{owner.name}</h4>
                        <p className="text-amber-300 font-mono text-xs">{owner.phone}</p>
                      </div>
                      <div className={`text-2xl ${owner.fleetStatus === "Duty Ready" ? "text-emerald-400" : owner.fleetStatus === "Blocked" ? "text-red-400" : "text-amber-400"}`}>
                        {owner.fleetStatus === "Duty Ready" ? "🟢" : owner.fleetStatus === "Blocked" ? "🔴" : "🟡"}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mt-3 text-xs">
                      <span className="text-slate-400">{owner.totalVehicles} Vehicle{owner.totalVehicles !== 1 ? "s" : ""}</span>
                      <span className="text-slate-400">{owner.totalDrivers} Driver{owner.totalDrivers !== 1 ? "s" : ""}</span>
                      <span className={`font-bold ${owner.fleetStatus === "Duty Ready" ? "text-emerald-400" : "text-amber-400"}`}>
                        {owner.dutyReadyCount}/{owner.totalVehicles} Duty Ready
                      </span>
                    </div>
                  </div>

                  {/* Vehicle Compliance List */}
                  <div className="p-4 space-y-3">
                    <p className="text-[10px] uppercase font-bold text-slate-500">Vehicle + Driver Compliance</p>
                    {owner.linkedVehicleRegNos.map((vReg, idx) => {
                      const vCompliance = owner.vehicleCompliance.find((v) => v.vehicleRegNo === vReg);
                      const linkedDriverId = owner.linkedDriverIds[idx];
                      const dCompliance = linkedDriverId ? owner.driverCompliance.find((d) => d.driverId === linkedDriverId) : null;
                      const driver = drivers.find((d) => (d.id || d._id) === linkedDriverId);

                      return (
                        <div key={vReg} className="bg-slate-800/60 border border-slate-700 rounded-2xl p-3 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-amber-400 font-bold text-[11px]">{vReg}</span>
                            {vCompliance && <ComplianceBadge status={vCompliance.status} />}
                          </div>
                          {driver && (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                {driver.photo && <img src={driver.photo} alt={driver.name} className="w-6 h-6 rounded-full object-cover border border-slate-600" />}
                                <span className="text-slate-300 text-xs">{driver.name}</span>
                              </div>
                              {dCompliance && <ComplianceBadge status={dCompliance.status} />}
                            </div>
                          )}
                          {!driver && <p className="text-slate-500 text-[10px]">No driver assigned</p>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ─── EXPIRY ALERTS TAB ─── */}
      {docSubTab === "expiry" && (
        <div className="space-y-5">
          <div>
            <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2"><AlertTriangle size={20} className="text-amber-400" /> Document Expiry Alert Dashboard</h3>
            <p className="text-xs text-slate-400 mt-1">Documents expiring within 30 days — sorted by nearest expiry. Take action immediately.</p>
          </div>

          {/* Expiry Metric Cards */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Expiring ≤ 7 Days", count: expiryAlerts.filter((d) => (daysUntilExpiry(d.expiryDate) ?? 999) <= 7).length, color: "text-orange-400", border: "border-orange-500/30", icon: "🔴" },
              { label: "Expiring ≤ 15 Days", count: expiryAlerts.filter((d) => (daysUntilExpiry(d.expiryDate) ?? 999) <= 15).length, color: "text-amber-400", border: "border-amber-500/30", icon: "🟠" },
              { label: "Expiring ≤ 30 Days", count: expiryAlerts.length, color: "text-yellow-400", border: "border-yellow-500/30", icon: "🟡" },
            ].map(({ label, count, color, border, icon }) => (
              <div key={label} className={`bg-slate-900 border ${border} rounded-2xl p-4`}>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">{label}</span>
                <span className={`font-serif text-2xl font-bold ${color}`}>{icon} {count}</span>
              </div>
            ))}
          </div>

          {/* Expiry Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-950 border-b border-slate-800 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    <th className="p-4">Document & Owner</th>
                    <th className="p-4">Doc Type</th>
                    <th className="p-4">Expiry Date</th>
                    <th className="p-4">Days Left</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {expiryAlerts.length === 0 ? (
                    <tr><td colSpan={6} className="p-10 text-center text-emerald-400 font-bold">🎉 No documents expiring in the next 30 days!</td></tr>
                  ) : expiryAlerts.map((doc) => {
                    const days = daysUntilExpiry(doc.expiryDate) ?? 0;
                    const isDriver = "driverName" in doc;
                    const rowColor = days <= 7 ? "bg-orange-950/20" : days <= 15 ? "bg-amber-950/15" : "bg-amber-950/5";
                    return (
                      <tr key={doc.id} className={`${rowColor} hover:bg-slate-800/40 transition-colors`}>
                        <td className="p-4">
                          <div className="font-bold text-white">
                            {isDriver ? (doc as DriverDoc).driverName : (doc as VehicleDoc).vehicleRegNo}
                          </div>
                          <div className="text-slate-500 text-[10px]">{isDriver ? "Driver Document" : "Vehicle Document"}</div>
                        </td>
                        <td className="p-4 text-slate-300">{doc.docType}</td>
                        <td className="p-4 text-slate-300">{doc.expiryDate ? new Date(doc.expiryDate).toLocaleDateString("en-IN") : "—"}</td>
                        <td className="p-4">
                          <span className={`font-bold text-sm ${days <= 7 ? "text-orange-400" : days <= 15 ? "text-amber-400" : "text-yellow-400"}`}>
                            {days} days
                          </span>
                        </td>
                        <td className="p-4"><StatusBadge status={doc.status} /></td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <button onClick={() => setViewingDoc(doc)}
                              className="bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 px-2.5 py-1.5 rounded-xl text-[10px] font-bold flex items-center gap-1 cursor-pointer">
                              <Eye size={11} /> View
                            </button>
                            <button onClick={() => handleDocAction(doc.id, "reupload", undefined, !isDriver)}
                              className="bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 px-2.5 py-1.5 rounded-xl text-[10px] font-bold flex items-center gap-1 cursor-pointer">
                              <Send size={11} /> Remind
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {viewingDoc && <DocViewerModal doc={viewingDoc} onClose={() => setViewingDoc(null)} />}
      {showUploadModal && <UploadDocModal drivers={drivers} onSubmit={handleUploadDoc} onClose={() => setShowUploadModal(false)} />}
    </div>
  );
}
