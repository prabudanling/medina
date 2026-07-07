import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, email, phone, organization, role, category, message } = body;

    // Validation
    if (!fullName || typeof fullName !== "string" || fullName.trim().length < 2) {
      return NextResponse.json({ error: "Nama lengkap wajib diisi" }, { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Email tidak valid" }, { status: 400 });
    }
    if (!category) {
      return NextResponse.json({ error: "Kategori stakeholder wajib dipilih" }, { status: 400 });
    }
    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json({ error: "Pesan minimal 10 karakter" }, { status: 400 });
    }

    const validCategories = ["government", "investor", "private", "academic", "community", "international", "media"];
    if (!validCategories.includes(category)) {
      return NextResponse.json({ error: "Kategori tidak valid" }, { status: 400 });
    }

    const inquiry = await db.partnershipInquiry.create({
      data: {
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone?.trim() || null,
        organization: organization?.trim() || null,
        role: role?.trim() || null,
        category,
        message: message.trim(),
      },
    });

    return NextResponse.json({
      success: true,
      id: inquiry.id,
      message: "Pendaftaran partnership berhasil diterima",
    });
  } catch (error) {
    console.error("Partnership API error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server. Silakan coba lagi." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const count = await db.partnershipInquiry.count();
    const byCategory = await db.partnershipInquiry.groupBy({
      by: ["category"],
      _count: true,
    });
    return NextResponse.json({ total: count, byCategory });
  } catch (error) {
    console.error("Partnership GET error:", error);
    return NextResponse.json({ total: 0, byCategory: [] });
  }
}
