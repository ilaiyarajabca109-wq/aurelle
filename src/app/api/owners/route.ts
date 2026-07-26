import { NextResponse } from "next/server";
import { memoryStore } from "@/lib/memoryStore";

export async function GET() {
  try {
    const owners = memoryStore.getOwners();
    // Enrich each owner with live compliance data
    const enriched = owners.map((owner) => {
      const driverCompliance = owner.linkedDriverIds.map((dId) => ({
        driverId: dId,
        status: memoryStore.getDriverComplianceStatus(dId),
      }));
      const vehicleCompliance = owner.linkedVehicleRegNos.map((vReg) => ({
        vehicleRegNo: vReg,
        status: memoryStore.getVehicleComplianceStatus(vReg),
      }));

      const allGreen =
        driverCompliance.every((d) => d.status === "Fully Verified") &&
        vehicleCompliance.every((v) => v.status === "Fully Verified");
      const hasRed =
        driverCompliance.some((d) => d.status === "Blocked") ||
        vehicleCompliance.some((v) => v.status === "Blocked");

      return {
        ...owner,
        driverCompliance,
        vehicleCompliance,
        fleetStatus: hasRed ? "Blocked" : allGreen ? "Duty Ready" : "Partial",
        totalVehicles: owner.linkedVehicleRegNos.length,
        totalDrivers: owner.linkedDriverIds.length,
        dutyReadyCount: vehicleCompliance.filter((v) => v.status === "Fully Verified").length,
      };
    });

    return NextResponse.json({ success: true, data: enriched });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.name || !body.phone) {
      return NextResponse.json({ success: false, error: "Owner name and phone are required." }, { status: 400 });
    }
    const owner = memoryStore.saveOwner(body);
    return NextResponse.json({ success: true, data: owner, message: "Owner profile created." }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    if (!body.id) return NextResponse.json({ success: false, error: "Owner id required." }, { status: 400 });
    const owner = memoryStore.saveOwner(body);
    return NextResponse.json({ success: true, data: owner, message: "Owner profile updated." });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
