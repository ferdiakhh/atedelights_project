import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth";
import {
  getJournalItems,
  saveJournalItem,
  deleteJournalItem,
} from "@/lib/dataStore";

export async function PUT(
  req: NextRequest,
  props: { params: Promise<{ id: string }> }
) {
  const authError = requireAdminAuth(req);
  if (authError) return authError;

  const params = await props.params;
  try {
    const id = params.id;
    const body = await req.json();

    const existingItems = await getJournalItems();
    const existing = existingItems.find((item) => item.id === id);

    if (!existing) {
      return NextResponse.json(
        { success: false, message: "Item visual journal tidak ditemukan." },
        { status: 404 }
      );
    }

    if (
      body.imageUrl !== undefined &&
      (typeof body.imageUrl !== "string" || !body.imageUrl.trim())
    ) {
      return NextResponse.json(
        { success: false, message: "URL gambar (imageUrl) tidak boleh kosong." },
        { status: 400 }
      );
    }

    const updated = {
      ...existing,
      ...body,
      id,
      imageUrl:
        typeof body.imageUrl === "string"
          ? body.imageUrl.trim()
          : existing.imageUrl,
      imageAlt:
        typeof body.imageAlt === "string" ? body.imageAlt : existing.imageAlt,
      caption:
        typeof body.caption === "string" ? body.caption : existing.caption || "",
      displayOrder:
        typeof body.displayOrder === "number"
          ? body.displayOrder
          : existing.displayOrder,
    };

    const saved = await saveJournalItem(updated);
    return NextResponse.json({ success: true, data: saved });
  } catch (error) {
    console.error("PUT /api/journal/[id] error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal memperbarui item visual journal." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  props: { params: Promise<{ id: string }> }
) {
  const authError = requireAdminAuth(req);
  if (authError) return authError;

  const params = await props.params;
  try {
    const id = params.id;
    await deleteJournalItem(id);
    return NextResponse.json({
      success: true,
      message: "Item visual journal berhasil dihapus.",
    });
  } catch (error) {
    console.error("DELETE /api/journal/[id] error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menghapus item visual journal." },
      { status: 500 }
    );
  }
}
