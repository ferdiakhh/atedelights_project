import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth";
import { getStoreSettings, saveStoreSettings } from "@/lib/dataStore";

export async function GET() {
  try {
    const settings = await getStoreSettings();
    return NextResponse.json({ success: true, data: settings });
  } catch (error) {
    console.error("GET /api/settings error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal mengambil pengaturan toko." },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  const authError = requireAdminAuth(req);
  if (authError) return authError;

  try {
    const body = await req.json();
    const current = await getStoreSettings();

    const updated = {
      ...current,
      ...body,
    };

    const saved = await saveStoreSettings(updated);
    return NextResponse.json({ success: true, data: saved });
  } catch (error) {
    console.error("PUT /api/settings error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menyimpan pengaturan toko." },
      { status: 500 }
    );
  }
}
