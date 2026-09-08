import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { getSupabaseAdminClient, isSupabaseConfigured } from "@/lib/supabaseClient";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, message: "Tidak ada file yang diunggah." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Sanitize filename
    const ext = path.extname(file.name) || ".jpg";
    const baseName = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");
    const uniqueFilename = `${Date.now()}-${baseName}${ext}`;

    // 1. Try Supabase Storage if configured
    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdminClient();
      if (supabase) {
        const { data, error } = await supabase.storage
          .from("bakes-media")
          .upload(`uploads/${uniqueFilename}`, buffer, {
            contentType: file.type || "image/jpeg",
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

    // 2. Local fallback storage in public/uploads/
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
