import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { CmsContentModel } from "@/lib/models";
import { memoryStore } from "@/lib/memoryStore";

// GET CMS content items (faqs, privacy_policy, terms_conditions)
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");

    const db = await connectToDatabase();

    if (db) {
      let query: any = {};
      if (type) query.type = type;

      let items = await CmsContentModel.find(query).sort({ sortOrder: 1, createdAt: 1 });

      // Seed default CMS content if database is empty
      if (items.length === 0 && !type) {
        const count = await CmsContentModel.countDocuments();
        if (count === 0) {
          items = await CmsContentModel.create([
            {
              type: "faq",
              title: "How do I book a round-trip or one-way cab?",
              content: "Select your pickup district/city and destination district/city on our home page. Choose one-way or round-trip, pick your vehicle tier (Sedan, SUV, Innova), and confirm your trip.",
              category: "Booking",
              sortOrder: 1,
            },
            {
              type: "faq",
              title: "What are the driver allowance and toll charges?",
              content: "All estimated fares include driver allowance. Toll gate fees and state permit charges are charged transparently based on actual highway receipts during the trip.",
              category: "Payments",
              sortOrder: 2,
            },
            {
              type: "faq",
              title: "Can I cancel or reschedule my trip?",
              content: "Yes! You can reschedule or cancel your trip anytime up to 2 hours before pickup time with zero cancellation charges.",
              category: "Cancellations",
              sortOrder: 3,
            },
            {
              type: "privacy_policy",
              title: "Aurelle Cabs - Privacy Policy",
              content: `At Aurelle Cabs, we prioritize rider privacy and data protection. We collect minimal personal information (name, phone number, pickup location) exclusively for dispatching cabs and providing customer assistance. We do not sell or share rider personal data with unauthorized third parties. All trip transactions are processed securely.`,
              sortOrder: 1,
            },
            {
              type: "terms_conditions",
              title: "Aurelle Cabs - Terms & Conditions",
              content: `1. Booking Acceptance: All bookings are subject to driver availability and dispatch confirmation.
2. Passenger Conduct: Riders are requested to maintain courteous decorum inside cabs. Smoking and contraband substances are strictly prohibited inside all Aurelle cabs.
3. Cancellation & Refunds: Cancellations made 2 hours prior to scheduled pickup time qualify for 100% full refund.`,
              sortOrder: 1,
            },
          ]);
        }
      }

      return NextResponse.json({ success: true, data: items });
    } else {
      // Memory Store Fallback
      const items = memoryStore.getCmsItems(type || undefined);
      return NextResponse.json({ success: true, data: items, fallback: true });
    }
  } catch (err: any) {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");
    const items = memoryStore.getCmsItems(type || undefined);
    return NextResponse.json({ success: true, data: items, fallback: true });
  }
}

// POST create/update CMS item
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { _id, type, title, content, category, sortOrder } = body;

    if (!type || !title || !content) {
      return NextResponse.json({ success: false, error: "Type, title, and content are required." }, { status: 400 });
    }

    const db = await connectToDatabase();

    if (db) {
      if (_id) {
        const updated = await CmsContentModel.findByIdAndUpdate(
          _id,
          { type, title, content, category: category || "General", sortOrder: sortOrder || 0 },
          { new: true }
        );
        return NextResponse.json({ success: true, data: updated, message: "CMS content updated successfully." });
      } else {
        const created = await CmsContentModel.create({
          type,
          title,
          content,
          category: category || "General",
          sortOrder: sortOrder || 0,
        });
        return NextResponse.json({ success: true, data: created, message: "CMS content created successfully." });
      }
    } else {
      // Memory Store Fallback
      const saved = memoryStore.saveCmsItem({ _id, type, title, content, category, sortOrder });
      return NextResponse.json({ success: true, data: saved, message: "CMS content saved to store successfully." });
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// DELETE CMS item
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "ID required." }, { status: 400 });
    }

    const db = await connectToDatabase();

    if (db) {
      await CmsContentModel.findByIdAndDelete(id);
    } else {
      memoryStore.deleteCmsItem(id);
    }

    return NextResponse.json({ success: true, message: "CMS content deleted successfully." });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
