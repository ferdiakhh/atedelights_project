import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth";
import { getProducts, saveProduct, deleteProduct } from "@/lib/dataStore";

export async function PUT(req: NextRequest, props: { params: Promise<{ id: string }> }) {
  const authError = requireAdminAuth(req);
  if (authError) return authError;

  const params = await props.params;
  try {
    const id = params.id;
    const body = await req.json();

    const existingProducts = await getProducts();
    const existing = existingProducts.find((p) => p.id === id);

    if (!existing) {
      return NextResponse.json(
        { success: false, message: "Produk tidak ditemukan." },
        { status: 404 }
      );
    }

    const updated = {
      ...existing,
      ...body,
      id, // Preserve id
    };

    const saved = await saveProduct(updated);
    return NextResponse.json({ success: true, data: saved });
  } catch (error) {
    console.error("PUT /api/products/[id] error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal memperbarui produk." },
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
    await deleteProduct(id);
    return NextResponse.json({
      success: true,
      message: "Produk berhasil dihapus.",
    });
  } catch (error) {
    console.error("DELETE /api/products/[id] error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menghapus produk." },
      { status: 500 }
    );
  }
}
