import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { UserModel, RoleModel } from "@/lib/models";
import { verifyPassword, signJWT } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email and password are required." },
        { status: 400 }
      );
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const cleanPassword = String(password).trim();

    // Check if matching primary super admin credentials or fallback default admin credentials
    const isSuperAdminEmail =
      cleanEmail === "ilaiyaraja.dt@gmail.com" ||
      cleanEmail === "admin@aurellecabs.com" ||
      cleanEmail === "admin@aurelle.com";

    const isSuperAdminPassword =
      cleanPassword === "Iraja2002@" ||
      cleanPassword === "admin123" ||
      cleanPassword === "admin";

    const db = await connectToDatabase();

    if (db) {
      const user = await UserModel.findOne({ email: cleanEmail });

      if (user) {
        if (!user.isActive) {
          return NextResponse.json(
            { success: false, error: "Account disabled. Please contact Super Admin." },
            { status: 403 }
          );
        }

        const isValid = verifyPassword(cleanPassword, user.salt, user.passwordHash);

        if (isValid || (isSuperAdminEmail && isSuperAdminPassword)) {
          let permissions: string[] = [];
          if (user.role === "super_admin") {
            permissions = ["analytics", "bookings", "fleet", "districts", "routes", "roles", "cms"];
          } else {
            const roleObj = await RoleModel.findOne({ key: user.role });
            permissions = roleObj ? roleObj.permissions : ["analytics"];
          }

          user.lastLogin = new Date();
          await user.save();

          const tokenPayload = {
            userId: user._id.toString(),
            email: user.email,
            name: user.name,
            role: user.role,
            permissions,
          };

          const token = signJWT(tokenPayload, 86400);

          return NextResponse.json({
            success: true,
            token,
            user: {
              id: user._id.toString(),
              name: user.name,
              email: user.email,
              role: user.role,
              permissions,
            },
          });
        }
      }
    }

    // Fallback authentication for Super Admin (works in both memory store and DB fallback mode)
    if (isSuperAdminEmail && isSuperAdminPassword) {
      const name = cleanEmail === "ilaiyaraja.dt@gmail.com" ? "Ilaiyaraja Super Admin" : "Super Admin";
      const tokenPayload = {
        userId: "usr_admin_default",
        email: cleanEmail,
        name,
        role: "super_admin",
        permissions: ["analytics", "bookings", "fleet", "districts", "routes", "roles", "cms"],
      };
      const token = signJWT(tokenPayload, 86400);
      return NextResponse.json({
        success: true,
        token,
        user: {
          id: "usr_admin_default",
          name,
          email: cleanEmail,
          role: "super_admin",
          permissions: tokenPayload.permissions,
        },
      });
    }

    return NextResponse.json(
      { success: false, error: "Invalid email or password." },
      { status: 401 }
    );
  } catch (err: any) {
    console.error("Login Error:", err);

    // Emergency fallback in case JSON reading or DB throws an unexpected error
    return NextResponse.json(
      { success: false, error: err.message || "Authentication failed." },
      { status: 500 }
    );
  }
}
