import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { requireAdminAuth } from "@/lib/auth";
import { getSupabaseAdminClient, isSupabaseConfigured } from "@/lib/supabaseClient";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const ALLOWED_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif",
]);

export async function POST(req: NextRequest) {
  const authError = requireAdminAuth(req);
  if (authError) return authError;

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, message: "Tidak ada file yang diunggah." },
        { status: 400 }
      );
    }

    // Validate file size (max 5MB)
    if (file.size <= 0 || file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        {
          success: false,
          message: "Ukuran file tidak valid atau melebihi batas maksimal 5MB.",
        },
        { status: 400 }
      );
    }

    // Validate MIME type and file extension allowlists (rejects SVG, HTML, scripts, etc.)
    const mimeType = (file.type || "").toLowerCase().trim();
    const ext = path.extname(file.name || "").toLowerCase();

    if (!ALLOWED_MIME_TYPES.has(mimeType) || !ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Format file tidak didukung. Hanya gambar JPG, JPEG, PNG, WEBP, atau GIF yang diperbolehkan.",
        },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    if (buffer.length > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        {
          success: false,
          message: "Ukuran file melebihi batas maksimal 5MB.",
        },
        { status: 400 }
      );
    }

    // Sanitize filename
    const rawBaseName = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const baseName = rawBaseName || "upload";
    const uniqueFilename = `${Date.now()}-${baseName}${ext}`;

    // 1. Try Supabase Storage if configured
    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdminClient();
      if (supabase) {
        const { data, error } = await supabase.storage
          .from("bakes-media")
          .upload(`uploads/${uniqueFilename}`, buffer, {
            contentType: mimeType,
            upsert: true,
          });

        if (!error && data) {
          const { data: publicData } = supabase.storage
            .from("bakes-media")
            .getPublicUrl(`uploads/${uniqueFilename}`);

          return NextResponse.json({
            success: true,
            url: publicData.publicUrl,
            filename: uniqueFilename,
            storage: "supabase",
          });
        }
        console.warn("Supabase storage upload error, falling back to local:", error);
      }
    }

    // 2. Local fallback storage in public/uploads/ (skip on read-only Vercel serverless)
    if (process.env.VERCEL === "1") {
      return NextResponse.json(
        {
          success: false,
          message:
            "Upload gagal: penyimpanan lokal tidak tersedia di Vercel. Pastikan Supabase Storage & SUPABASE_SERVICE_ROLE_KEY sudah terkonfigurasi.",
        },
        { status: 500 }
      );
    }

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const filePath = path.join(uploadsDir, uniqueFilename);
    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/uploads/${uniqueFilename}`;

    return NextResponse.json({
      success: true,
      url: publicUrl,
      filename: uniqueFilename,
      storage: "local",
    });
  } catch (error) {
    console.error("POST /api/upload error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal memproses unggahan file." },
      { status: 500 }
    );
  }
}
