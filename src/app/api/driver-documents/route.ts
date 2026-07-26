import { NextResponse } from "next/server";
import { memoryStore } from "@/lib/memoryStore";

// GET /api/driver-documents?driverId=&status=&docType=&search=
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const driverId = searchParams.get("driverId") || undefined;
    const status   = searchParams.get("status") || "All";
    const docType  = searchParams.get("docType") || "All";
    const search   = searchParams.get("search") || undefined;

    const docs = memoryStore.getDriverDocuments({ driverId, status, docType, search });
    return NextResponse.json({ success: true, data: docs });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// POST — upload/create a new driver document
export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.driverId || !body.docType) {
      return NextResponse.json({ success: false, error: "driverId and docType are required." }, { status: 400 });
    }
    const doc = memoryStore.saveDriverDocument(body);
    return NextResponse.json({ success: true, data: doc, message: "Document uploaded successfully." }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// PUT — approve, reject, request re-upload, or update doc
export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { id, action, reason, adminName, ...updates } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: "Document id is required." }, { status: 400 });
    }

    if (action) {
      // Workflow action
      const statusMap: Record<string, any> = {
        approve:  "Approved",
        reject:   "Rejected",
        reupload: "Re-upload Requested",
      };
      const newStatus = statusMap[action];
      if (!newStatus) {
        return NextResponse.json({ success: false, error: `Unknown action: ${action}` }, { status: 400 });
      }
      if (action === "reject" && !reason) {
        return NextResponse.json({ success: false, error: "Rejection reason is mandatory." }, { status: 400 });
      }
      const updated = memoryStore.updateDriverDocumentStatus(id, newStatus, adminName || "Admin", reason);
      if (!updated) return NextResponse.json({ success: false, error: "Document not found." }, { status: 404 });
      return NextResponse.json({ success: true, data: updated, message: `Document ${newStatus.toLowerCase()} successfully.` });
    }

    // Generic update
    const doc = memoryStore.saveDriverDocument({ id, ...updates });
    return NextResponse.json({ success: true, data: doc });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// DELETE — remove a document record
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "Document id required." }, { status: 400 });
    memoryStore.driverDocuments = memoryStore.driverDocuments.filter((d) => d.id !== id);
    return NextResponse.json({ success: true, message: "Document deleted." });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
