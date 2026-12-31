import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth";
import { getJournalItems, saveJournalItem } from "@/lib/dataStore";

export async function GET() {
  try {
    const data = await getJournalItems();
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("GET /api/journal error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal mengambil data visual journal." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const authError = requireAdminAuth(req);
  if (authError) return authError;

  try {
    const body = await req.json();
    const imageUrl =
      typeof body.imageUrl === "string" ? body.imageUrl.trim() : "";

    if (!imageUrl) {
      return NextResponse.json(
        { success: false, message: "URL gambar (imageUrl) wajib diisi." },
        { status: 400 }
      );
    }

    const existing = await getJournalItems();
    const id =
      typeof body.id === "string" && body.id.trim()
        ? body.id.trim()
        : `journal-${Date.now()}`;

    const newItem = {
      id,
      imageUrl,
      imageAlt: typeof body.imageAlt === "string" ? body.imageAlt : "",
      caption: typeof body.caption === "string" ? body.caption : "",
      displayOrder:
        typeof body.displayOrder === "number"
          ? body.displayOrder
          : existing.length + 1,
    };

    const saved = await saveJournalItem(newItem);
    return NextResponse.json({ success: true, data: saved }, { status: 201 });
  } catch (error) {
    console.error("POST /api/journal error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menyimpan item visual journal baru." },
      { status: 500 }
    );
  }
}
