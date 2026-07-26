import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { VehicleModel, DistrictModel, RouteModel, RoleModel, UserModel } from "@/lib/models";
import { FLEET, POPULAR_ROUTES } from "@/data/fleet";
import { TN_DISTRICTS_DATA } from "@/data/districts";
import { hashPassword } from "@/lib/auth";

export async function GET() {
  try {
    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({
        success: true,
        message: "In-memory store fallback mode active",
        fallback: true,
        counts: {
          vehicles: FLEET.length,
          districts: TN_DISTRICTS_DATA.length,
          routes: POPULAR_ROUTES.length,
        },
      });
    }

    // 1. Seed Vehicles
    const vehicleCount = await VehicleModel.countDocuments();
    if (vehicleCount === 0) {
      await VehicleModel.insertMany(FLEET);
    }

    // 2. Seed Districts
    const districtCount = await DistrictModel.countDocuments();
    if (districtCount === 0) {
      await DistrictModel.insertMany(TN_DISTRICTS_DATA);
    }

    // 3. Seed Routes
    const routeCount = await RouteModel.countDocuments();
    if (routeCount === 0) {
      await RouteModel.insertMany(POPULAR_ROUTES);
    }

    // 4. Seed Default System Roles
    const superAdminRole = await RoleModel.findOne({ key: "super_admin" });
    if (!superAdminRole) {
      await RoleModel.create({
        name: "Super Admin",
        key: "super_admin",
        description: "Full system access & role delegation controls",
        permissions: ["analytics", "bookings", "fleet", "districts", "routes", "roles"],
        isSystem: true,
      });
    }

    const dispatchAdminRole = await RoleModel.findOne({ key: "dispatch_admin" });
    if (!dispatchAdminRole) {
      await RoleModel.create({
        name: "Dispatch Desk Manager",
        key: "dispatch_admin",
        description: "Access to live booking desk, customer communications & trips",
        permissions: ["analytics", "bookings"],
        isSystem: true,
      });
    }

    const fleetAdminRole = await RoleModel.findOne({ key: "fleet_admin" });
    if (!fleetAdminRole) {
      await RoleModel.create({
        name: "Fleet & Route Manager",
        key: "fleet_admin",
        description: "Access to cab fleet pricing, districts & travel routes",
        permissions: ["analytics", "fleet", "districts", "routes"],
        isSystem: true,
      });
    }

    // 5. Seed Primary Super Admin User
    const superAdminEmail = "ilaiyaraja.dt@gmail.com";
    let adminUser = await UserModel.findOne({ email: superAdminEmail });
    if (!adminUser) {
      const { hash, salt } = hashPassword("Iraja2002@");
      adminUser = await UserModel.create({
        name: "Ilaiyaraja Super Admin",
        email: superAdminEmail,
        passwordHash: hash,
        salt,
        role: "super_admin",
        isActive: true,
      });
    }

    const currentVehicles = await VehicleModel.find().lean();
    const currentDistricts = await DistrictModel.find().lean();
    const currentRoutes = await RouteModel.find().lean();

    return NextResponse.json({
      success: true,
      message: "Database system initialized successfully",
      counts: {
        vehicles: currentVehicles.length,
        districts: currentDistricts.length,
        routes: currentRoutes.length,
      },
    });
  } catch (error: any) {
    return NextResponse.json({
      success: true,
      message: "Fallback mode active",
      fallback: true,
      counts: {
        vehicles: FLEET.length,
        districts: TN_DISTRICTS_DATA.length,
        routes: POPULAR_ROUTES.length,
      },
    });
  }
}
