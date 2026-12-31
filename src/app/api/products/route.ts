import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth";
import { getProducts, saveProduct } from "@/lib/dataStore";

export async function GET() {
  try {
    const products = await getProducts();
    return NextResponse.json({ success: true, data: products });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal mengambil data produk." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const authError = requireAdminAuth(req);
  if (authError) return authError;

  try {
    const body = await req.json();

    if (!body.name || !body.price) {
      return NextResponse.json(
        { success: false, message: "Nama dan harga kue wajib diisi." },
        { status: 400 }
      );
    }

    const id =
      body.id ||
      body.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const normalizedImages =
      Array.isArray(body.images) && body.images.length > 0
        ? body.images.filter((u: unknown) => typeof u === "string" && u.trim())
        : undefined;

    const newProduct = {
      id,
      name: body.name,
      price: body.price,
      imageUrl:
        body.imageUrl ||
        normalizedImages?.[0] ||
        "/images/products/slice-cheesecake.jpg",
      images: normalizedImages,
      imageAlt: body.imageAlt || body.name,
      description: body.description || { en: "", id: "" },
      fullDescription: body.fullDescription || { en: "", id: "" },
      tastingNotes: body.tastingNotes || { en: [], id: [] },
      ingredients: body.ingredients || { en: [], id: [] },
      servingGuide: body.servingGuide || { en: "", id: "" },
      options: body.options || [],
      isAvailable: body.isAvailable ?? true,
      isVisible: body.isVisible ?? true,
    };

    const saved = await saveProduct(newProduct);
    return NextResponse.json({ success: true, data: saved }, { status: 201 });
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menyimpan produk baru." },
      { status: 500 }
    );
  }
}
