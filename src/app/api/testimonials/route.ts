import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth";
import { getTestimonials, saveTestimonial } from "@/lib/dataStore";

export async function GET() {
  try {
    const data = await getTestimonials();
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("GET /api/testimonials error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal mengambil data testimoni." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const authError = requireAdminAuth(req);
  if (authError) return authError;

  try {
    const body = await req.json();

    const id =
      body.id || `testi-${Date.now()}`;

    const newTestimonial = {
      id,
      location: body.location || {
        en: "VERIFIED ORDER · BEKASI",
        id: "PESANAN TERVERIFIKASI · BEKASI",
      },
      imageUrl: body.imageUrl || "/images/products/slice-cheesecake.jpg",
      imageAlt: body.imageAlt || "Foto unboxing pelanggan",
      chatImageUrl: body.chatImageUrl || "/images/chat_testi.jpg",
      chatImageAlt: body.chatImageAlt || "Screenshot WhatsApp ulasan",
      customerReview: body.customerReview || { en: "", id: "" },
      conciergeReply: body.conciergeReply || { en: "", id: "" },
      orderDetails: body.orderDetails || { en: "", id: "" },
      isPublished: body.isPublished ?? true,
      displayOrder: body.displayOrder || 1,
    };

    const saved = await saveTestimonial(newTestimonial);
    return NextResponse.json({ success: true, data: saved }, { status: 201 });
  } catch (error) {
    console.error("POST /api/testimonials error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menyimpan testimoni baru." },
      { status: 500 }
    );
  }
}
