import { NextResponse } from "next/server";
import { memoryStore } from "@/lib/memoryStore";

// GET /api/vehicle-documents?vehicleRegNo=&ownerDriverId=&status=&docType=
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const vehicleRegNo  = searchParams.get("vehicleRegNo") || undefined;
    const ownerDriverId = searchParams.get("ownerDriverId") || undefined;
    const status        = searchParams.get("status") || "All";
    const docType       = searchParams.get("docType") || "All";

    const docs = memoryStore.getVehicleDocuments({ vehicleRegNo, ownerDriverId, status, docType });
    return NextResponse.json({ success: true, data: docs });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.vehicleRegNo || !body.docType || !body.ownerDriverId) {
      return NextResponse.json({ success: false, error: "vehicleRegNo, ownerDriverId and docType are required." }, { status: 400 });
    }
    const doc = memoryStore.saveVehicleDocument(body);
    return NextResponse.json({ success: true, data: doc, message: "Vehicle document uploaded successfully." }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { id, action, reason, adminName, ...updates } = body;

    if (!id) return NextResponse.json({ success: false, error: "Document id is required." }, { status: 400 });

    if (action) {
      const statusMap: Record<string, any> = {
        approve:  "Approved",
        reject:   "Rejected",
        reupload: "Re-upload Requested",
      };
      const newStatus = statusMap[action];
      if (!newStatus) return NextResponse.json({ success: false, error: `Unknown action: ${action}` }, { status: 400 });
      if (action === "reject" && !reason) {
        return NextResponse.json({ success: false, error: "Rejection reason is mandatory." }, { status: 400 });
      }
      const updated = memoryStore.updateVehicleDocumentStatus(id, newStatus, adminName || "Admin", reason);
      if (!updated) return NextResponse.json({ success: false, error: "Document not found." }, { status: 404 });
      return NextResponse.json({ success: true, data: updated, message: `Vehicle document ${newStatus.toLowerCase()} successfully.` });
    }

    const doc = memoryStore.saveVehicleDocument({ id, ...updates } as any);
    return NextResponse.json({ success: true, data: doc });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "Document id required." }, { status: 400 });
    memoryStore.vehicleDocuments = memoryStore.vehicleDocuments.filter((d) => d.id !== id);
    return NextResponse.json({ success: true, message: "Vehicle document deleted." });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
