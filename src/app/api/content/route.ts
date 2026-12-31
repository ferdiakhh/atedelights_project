import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth";
import { getPageContent, savePageContent, resetPageContent } from "@/lib/dataStore";

export async function GET() {
  try {
    const content = await getPageContent();
    return NextResponse.json({ success: true, data: content });
  } catch (error) {
    console.error("Error fetching page content:", error);
    return NextResponse.json(
      { success: false, message: "Gagal mengambil konten halaman" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  const authError = requireAdminAuth(req);
  if (authError) return authError;

  try {
    const body = await req.json();
    const updated = await savePageContent(body);
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Error saving page content:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menyimpan konten halaman" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const authError = requireAdminAuth(req);
  if (authError) return authError;

  try {
    const body = await req.json().catch(() => ({}));
    if (body.action === "reset") {
      const reset = await resetPageContent();
      return NextResponse.json({
        success: true,
        message: "Konten berhasil di-reset ke rekomendasi default",
        data: reset,
      });
    }
    return NextResponse.json(
      { success: false, message: "Aksi tidak dikenali" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Error resetting page content:", error);
    return NextResponse.json(
      { success: false, message: "Gagal me-reset konten" },
      { status: 500 }
    );
  }
}
