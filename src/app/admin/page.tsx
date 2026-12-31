"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { DBProduct, DBTestimonial, DBStoreSettings } from "@/lib/dataStore";

export default function AdminDashboardPage() {
  const [products, setProducts] = useState<DBProduct[]>([]);
  const [testimonials, setTestimonials] = useState<DBTestimonial[]>([]);
  const [settings, setSettings] = useState<DBStoreSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [p, t, s] = await Promise.all([
          fetch("/api/products").then((r) => r.json()),
          fetch("/api/testimonials").then((r) => r.json()),
          fetch("/api/settings").then((r) => r.json()),
        ]);

        if (p.success) setProducts(p.data);
        if (t.success) setTestimonials(t.data);
        if (s.success) setSettings(s.data);
      } catch (err) {
        console.error("Gagal memuat data dashboard:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const activeProducts = products.filter((p) => p.isVisible !== false);
  const archivedProducts = products.filter((p) => p.isVisible === false);

  const handleToggleStock = async (product: DBProduct) => {
    const newStatus = !product.isAvailable;
    // Optimistic UI update
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, isAvailable: newStatus } : p))
    );

    await fetch(`/api/products/${product.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isAvailable: newStatus }),
    });
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Top Greeting & Date Banner */}
      <div className="bg-white border border-[#E5E2DC] rounded-xl p-6 sm:p-7 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xs">
        <div>
          <span className="text-[11px] font-semibold text-primary uppercase tracking-widest block mb-1">
            Ringkasan Operasional
          </span>
          <h1
            className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Dashboard Ate Cake Delights
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Kelola menu kue, stok harian, ulasan WhatsApp, dan informasi toko dengan mudah.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/content"
            className="bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold px-3.5 py-2.5 rounded-lg shadow-sm transition-all cursor-pointer flex items-center gap-1.5"
          >
            <span>✍️</span>
            <span>Ganti Foto & Teks Web</span>
          </Link>
          <Link
            href="/admin/products"
            className="bg-primary hover:bg-primary/90 text-white text-xs font-semibold px-3.5 py-2.5 rounded-lg shadow-sm transition-all cursor-pointer flex items-center gap-1.5"
          >
            <span>+</span>
            <span>Tambah Kue</span>
          </Link>
          <Link
            href="/admin/testimonials"
            className="bg-white hover:bg-neutral-50 text-neutral-800 border border-[#D1CDC7] text-xs font-semibold px-3.5 py-2.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
          >
            <span>💬</span>
            <span>Tambah Ulasan</span>
          </Link>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Products */}
        <div className="bg-white border border-[#E5E2DC] p-5 rounded-xl shadow-xs">
          <span className="text-xs text-neutral-500 font-medium block mb-1">
            Total Menu Aktif
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-neutral-900 font-serif">
              {loading ? "..." : activeProducts.length}
            </span>
            <span className="text-[11px] text-neutral-400">varian</span>
          </div>
          <span className="text-[11px] text-neutral-400 block mt-1">
            {loading ? "..." : `${archivedProducts.length} nonaktif / arsip`}
          </span>
        </div>

        {/* Ready Products */}
        <div className="bg-white border border-[#E5E2DC] p-5 rounded-xl shadow-xs">
          <span className="text-xs text-neutral-500 font-medium block mb-1">
            Ready Stock Hari Ini
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-emerald-700 font-serif">
              {loading ? "..." : activeProducts.filter((p) => p.isAvailable).length}
            </span>
            <span className="text-[11px] text-emerald-600 font-medium">tersedia</span>
          </div>
        </div>

        {/* Total Testimonials */}
        <div className="bg-white border border-[#E5E2DC] p-5 rounded-xl shadow-xs">
          <span className="text-xs text-neutral-500 font-medium block mb-1">
            Ulasan Tampil di Web
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-neutral-900 font-serif">
              {loading ? "..." : testimonials.filter((t) => t.isPublished).length}
            </span>
            <span className="text-[11px] text-neutral-400">review</span>
          </div>
        </div>

        {/* Active Pre-Order Batch */}
        <div className="bg-white border border-[#E5E2DC] p-5 rounded-xl shadow-xs">
          <span className="text-xs text-neutral-500 font-medium block mb-1">
            Status Pre-Order Batch
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-base sm:text-lg font-bold text-neutral-900 font-mono">
              {loading ? "..." : settings?.activeBatch?.name || "PO BATCH 4"}
            </span>
            <span
              className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                loading
                  ? "bg-neutral-100 text-neutral-500 border-neutral-200"
                  : settings?.activeBatch?.status === "open"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : settings?.activeBatch?.status === "full"
                  ? "bg-amber-50 text-amber-700 border-amber-200"
                  : "bg-red-50 text-red-700 border-red-200"
              }`}
            >
              {loading
                ? "..."
                : settings?.activeBatch?.status === "open"
                ? "Buka PO"
                : settings?.activeBatch?.status === "full"
                ? "Slot Penuh"
                : "PO Libur / Tutup"}
            </span>
          </div>
          <span className="text-[11px] text-neutral-400 block mt-1">
            Kirim: {settings?.activeBatch?.deliveryWindow || "Jumat & Sabtu"}
          </span>
          <Link
            href="/admin/settings"
            className="text-[10px] text-primary hover:underline font-semibold block mt-1.5"
          >
            Atur Jadwal Batch &rarr;
          </Link>
        </div>
      </div>

      {/* Quick Stock Toggle Table */}
      <div className="bg-white border border-[#E5E2DC] rounded-xl p-6 shadow-xs">
        <div className="flex items-center justify-between pb-4 border-b border-[#E5E2DC] mb-4">
          <div>
            <h2
              className="text-lg font-serif font-bold text-neutral-900"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Ketersediaan Stok Kue Hari Ini
            </h2>
            <p className="text-xs text-neutral-500">
              Ubah status ketersediaan dengan 1 klik. Jika disetel habis, pembeli akan melihat label pre-order/sold out.
            </p>
          </div>
          <Link
            href="/admin/products"
            className="text-xs text-primary font-semibold hover:underline"
          >
            Kelola Semua Produk &rarr;
          </Link>
        </div>

        {loading ? (
          <div className="py-8 text-center text-xs text-neutral-400">
            Memuat daftar produk...
          </div>
        ) : activeProducts.length === 0 ? (
          <div className="py-8 text-center text-xs text-neutral-400">
            Belum ada menu aktif di etalase web.
          </div>
        ) : (
          <div className="divide-y divide-neutral-100">
            {activeProducts.map((product) => (
              <div
                key={product.id}
                className="py-3.5 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 relative rounded-lg overflow-hidden bg-neutral-100 border border-[#E5E2DC] flex-shrink-0">
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-neutral-900 font-serif">
                      {product.name}
                    </h3>
                    <p className="text-xs text-neutral-500 font-medium">
                      {product.price}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                      product.isAvailable
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-red-50 text-red-700 border border-red-200"
                    }`}
                  >
                    {product.isAvailable ? "Ready Hari Ini" : "Stok Habis / PO"}
                  </span>
                  <button
                    onClick={() => handleToggleStock(product)}
                    className="text-xs font-semibold px-3 py-1.5 border border-[#D1CDC7] rounded-lg hover:bg-neutral-50 transition-colors cursor-pointer"
                  >
                    {product.isAvailable ? "Set Habis" : "Set Ready"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && archivedProducts.length > 0 && (
          <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-500">
            <span>
              {archivedProducts.length} menu lainnya sedang dalam status{" "}
              <span className="inline-block px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold">
                Nonaktif / Arsip
              </span>
            </span>
            <Link
              href="/admin/products"
              className="text-primary font-semibold hover:underline"
            >
              Lihat Arsip &rarr;
            </Link>
          </div>
        )}
      </div>

      {/* Recent Testimonials Summary */}
      <div className="bg-white border border-[#E5E2DC] rounded-xl p-6 shadow-xs">
        <div className="flex items-center justify-between pb-4 border-b border-[#E5E2DC] mb-4">
          <div>
            <h2
              className="text-lg font-serif font-bold text-neutral-900"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Ulasan WhatsApp Terbaru
            </h2>
            <p className="text-xs text-neutral-500">
              Format 2 foto (Foto unboxing pelanggan + Screenshot chat asli WhatsApp).
            </p>
          </div>
          <Link
            href="/admin/testimonials"
            className="text-xs text-primary font-semibold hover:underline"
          >
            Kelola Ulasan &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {testimonials.slice(0, 2).map((testi) => (
            <div
              key={testi.id}
              className="p-4 rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] flex gap-4 items-center"
            >
              <div className="w-16 h-16 rounded-md overflow-hidden bg-neutral-200 relative flex-shrink-0 border border-[#D1CDC7]">
                <Image
                  src={testi.imageUrl}
                  alt={testi.imageAlt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] text-primary font-bold uppercase tracking-wider block truncate">
                  {testi.location.id}
                </span>
                <p className="text-xs text-neutral-700 line-clamp-2 mt-0.5">
                  &ldquo;{testi.customerReview.id}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
