import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth";
import { getTestimonials, saveTestimonial, deleteTestimonial } from "@/lib/dataStore";

export async function PUT(req: NextRequest, props: { params: Promise<{ id: string }> }) {
  const authError = requireAdminAuth(req);
  if (authError) return authError;

  const params = await props.params;
  try {
    const id = params.id;
    const body = await req.json();

    const existingTestimonials = await getTestimonials();
    const existing = existingTestimonials.find((t) => t.id === id);

    if (!existing) {
      return NextResponse.json(
        { success: false, message: "Testimoni tidak ditemukan." },
        { status: 404 }
      );
    }

    const updated = {
      ...existing,
      ...body,
      id,
    };

    const saved = await saveTestimonial(updated);
    return NextResponse.json({ success: true, data: saved });
  } catch (error) {
    console.error("PUT /api/testimonials/[id] error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal memperbarui testimoni." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, props: { params: Promise<{ id: string }> }) {
  const authError = requireAdminAuth(req);
  if (authError) return authError;

  const params = await props.params;
  try {
    const id = params.id;
    await deleteTestimonial(id);
    return NextResponse.json({
      success: true,
      message: "Testimoni berhasil dihapus.",
    });
  } catch (error) {
    console.error("DELETE /api/testimonials/[id] error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menghapus testimoni." },
      { status: 500 }
    );
  }
}
