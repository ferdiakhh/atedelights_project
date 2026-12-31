"use client";

import { useEffect, useState } from "react";
import { DBStoreSettings } from "@/lib/dataStore";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<DBStoreSettings>({
    storeName: "Ate Cake Delights",
    whatsappNumber: "6282125212260",
    instagramHandle: "@atedelights.bks",
    operatingHours: {
      en: "PO: Mon–Wed (08:00–19:00 WIB) · Delivery: Fri & Sat",
      id: "PO: Senin–Rabu (08.00–19.00 WIB) · Kirim: Jumat & Sabtu",
    },
    activeBatch: {
      enabled: true,
      name: "PO BATCH 4",
      status: "closed",
      orderWindow: "Senin – Rabu (08.00 – 19.00 WIB)",
      deliveryWindow: "Jumat & Sabtu",
      customNote: "Minggu ini PO sedang istirahat dulu ya Sobat Manis 💛",
    },
    announcement: {
      enabled: true,
      text: {
        en: "✨ PO BATCH 4 · Order: Mon–Wed (08:00–19:00 WIB) · Delivery: Fri & Sat",
        id: "✨ PO BATCH 4 · Order: Senin–Rabu (08.00–19.00 WIB) · Kirim: Jumat & Sabtu",
      },
    },
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isSupabase, setIsSupabase] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      try {
        const [setRes, authRes] = await Promise.all([
          fetch("/api/settings").then((r) => r.json()),
          fetch("/api/auth/me").then((r) => r.json()),
        ]);

        if (setRes.success && setRes.data) {
          const loaded = setRes.data;
          setSettings({
            ...loaded,
            activeBatch: {
              enabled: true,
              name: "PO BATCH 4",
              status: "closed",
              orderWindow: "Senin – Rabu (08.00 – 19.00 WIB)",
              deliveryWindow: "Jumat & Sabtu",
              customNote: "Minggu ini PO sedang istirahat dulu ya Sobat Manis 💛",
              ...(loaded.activeBatch || {}),
            },
          });
        }
        setIsSupabase(authRes.isSupabaseConfigured);
      } catch (err) {
        console.error("Gagal memuat pengaturan:", err);
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      const data = await res.json();
      if (data.success) {
        showToast("Pengaturan toko & jadwal batch berhasil diperbarui!");
      } else {
        alert(data.message || "Gagal menyimpan pengaturan.");
      }
    } catch (err) {
      alert("Terjadi kesalahan saat menyimpan pengaturan.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-neutral-900 text-white px-5 py-3 rounded-lg shadow-xl text-xs flex items-center gap-2 border border-neutral-700 animate-fade-in">
          <span className="text-emerald-400 font-bold">✓</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h1
          className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Pengaturan Toko & Jadwal Batch
        </h1>
        <p className="text-xs text-neutral-500 mt-1">
          Ubah jadwal Pre-Order Batch mingguan, nomor WhatsApp pemesanan, dan operasional toko.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Card 0: Pre-Order Batch Mingguan */}
        <div className="bg-white border-2 border-primary/20 rounded-xl p-6 shadow-xs space-y-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-primary/10 text-primary text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-bl-lg font-mono">
            Sistem Operasional Mingguan
          </div>

          <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
            <div>
              <h2
                className="text-lg font-serif font-bold text-neutral-900"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Jadwal Pre-Order Batch Aktif
              </h2>
              <p className="text-xs text-neutral-500 mt-0.5">
                Atur siklus batch mingguan (Buka PO, Jadwal Order, dan Jadwal Pengiriman) yang tampil di seluruh web.
              </p>
            </div>

            <label className="flex items-center gap-2 cursor-pointer select-none">
              <span className="text-xs font-semibold text-neutral-700">Tampilkan Batch di Web</span>
              <input
                type="checkbox"
                checked={settings.activeBatch?.enabled ?? true}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    activeBatch: {
                      ...settings.activeBatch,
                      enabled: e.target.checked,
                    },
                  })
                }
                className="w-4 h-4 accent-primary cursor-pointer"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                Nama / Nomor Batch *
              </label>
              <input
                type="text"
                required
                placeholder="PO BATCH 4"
                value={settings.activeBatch?.name || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    activeBatch: {
                      ...settings.activeBatch,
                      name: e.target.value,
                    },
                  })
                }
                className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs font-bold text-neutral-900 focus:outline-none focus:border-primary uppercase font-mono"
              />
              <span className="text-[11px] text-neutral-400 mt-1 block">
                Contoh: PO BATCH 4, PO BATCH 5, Weekend Drop
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                Status Batch *
              </label>
              <select
                value={settings.activeBatch?.status || "closed"}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    activeBatch: {
                      ...settings.activeBatch,
                      status: e.target.value as "open" | "full" | "closed",
                    },
                  })
                }
                className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs font-semibold text-neutral-900 focus:outline-none focus:border-primary"
              >
                <option value="open">🟢 Buka PO (Slot Masih Tersedia)</option>
                <option value="full">🟡 Slot Penuh / Sold Out</option>
                <option value="closed">🔴 PO Ditutup / Libur Minggu Ini</option>
              </select>
              <span className="text-[11px] text-neutral-400 mt-1 block">
                Mengontrol indikator status di banner dan tombol pesan.
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                Catatan Kuota / Urgensi
              </label>
              <input
                type="text"
                placeholder="Minggu ini PO sedang istirahat dulu ya Sobat Manis 💛"
                value={settings.activeBatch?.customNote || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    activeBatch: {
                      ...settings.activeBatch,
                      customNote: e.target.value,
                    },
                  })
                }
                className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
              />
              <span className="text-[11px] text-neutral-400 mt-1 block">
                Tampil di announcement bar web.
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                Jadwal Pemesanan (Order Window) *
              </label>
              <input
                type="text"
                required
                placeholder="Senin – Rabu (08.00 – 19.00 WIB)"
                value={settings.activeBatch?.orderWindow || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    activeBatch: {
                      ...settings.activeBatch,
                      orderWindow: e.target.value,
                    },
                  })
                }
                className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
              />
              <span className="text-[11px] text-neutral-400 mt-1 block">
                Contoh: Senin – Rabu (08.00 – 19.00 WIB)
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                Jadwal Pengiriman (Delivery Window) *
              </label>
              <input
                type="text"
                required
                placeholder="Jumat & Sabtu"
                value={settings.activeBatch?.deliveryWindow || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    activeBatch: {
                      ...settings.activeBatch,
                      deliveryWindow: e.target.value,
                    },
                  })
                }
                className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
              />
              <span className="text-[11px] text-neutral-400 mt-1 block">
                Contoh: Jumat & Sabtu (atau Sabtu, 10 Okt)
              </span>
            </div>
          </div>
        </div>

        {/* Card 1: WhatsApp & Kontak */}
        <div className="bg-white border border-[#E5E2DC] rounded-xl p-6 shadow-xs space-y-4">
          <h2
            className="text-base font-serif font-bold text-neutral-900 pb-2 border-b border-neutral-100"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Kontak & Pemesanan WhatsApp
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                Nomor WhatsApp Toko (Awali dengan 62) *
              </label>
              <input
                type="text"
                required
                placeholder="6282125212260"
                value={settings.whatsappNumber}
                onChange={(e) =>
                  setSettings({ ...settings, whatsappNumber: e.target.value })
                }
                className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary font-mono"
              />
              <span className="text-[11px] text-neutral-400 mt-1 block">
                Semua tombol &ldquo;Pesan Sekarang&rdquo; di website akan otomatis mengarah ke nomor ini.
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                Akun Instagram
              </label>
              <input
                type="text"
                placeholder="@atedelights.bks"
                value={settings.instagramHandle}
                onChange={(e) =>
                  setSettings({ ...settings, instagramHandle: e.target.value })
                }
                className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Card 2: Jam Operasional */}
        <div className="bg-white border border-[#E5E2DC] rounded-xl p-6 shadow-xs space-y-4">
          <h2
            className="text-base font-serif font-bold text-neutral-900 pb-2 border-b border-neutral-100"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Jam Operasional Toko
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                Teks Jam Buka (Bahasa Indonesia) *
              </label>
              <input
                type="text"
                required
                placeholder="PO: Senin–Rabu (08.00–19.00 WIB) · Kirim: Jumat & Sabtu"
                value={settings.operatingHours?.id || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    operatingHours: {
                      en: settings.operatingHours?.en || "",
                      id: e.target.value,
                    },
                  })
                }
                className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
              />
              <span className="text-[11px] text-neutral-400 mt-1 block">
                Tampil di footer utama website.
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                Teks Jam Buka (English) *
              </label>
              <input
                type="text"
                required
                placeholder="PO: Mon–Wed (08:00–19:00 WIB) · Delivery: Fri & Sat"
                value={settings.operatingHours?.en || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    operatingHours: {
                      en: e.target.value,
                      id: settings.operatingHours?.id || "",
                    },
                  })
                }
                className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="bg-primary hover:bg-primary/90 text-white font-semibold text-xs px-6 py-2.5 rounded-lg shadow-sm transition-all cursor-pointer disabled:opacity-50"
          >
            {saving ? "Menyimpan..." : "Simpan Pengaturan"}
          </button>
        </div>
      </form>

      {/* Card 3: Supabase Cloud Database Integration Guide */}
      <div className="bg-[#FAF9F6] border border-[#D1CDC7] rounded-xl p-6 shadow-xs space-y-4 mt-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-xl">☁️</span>
            <h2
              className="text-base font-serif font-bold text-neutral-900"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Integrasi Cloud Database Supabase
            </h2>
          </div>
          <span
            className={`text-xs font-bold px-3 py-1 rounded-full ${
              isSupabase
                ? "bg-emerald-100 text-emerald-800"
                : "bg-blue-100 text-blue-800"
            }`}
          >
            {isSupabase ? "✓ Supabase Cloud Terhubung" : "● Mode Penyimpanan Lokal Aktif"}
          </span>
        </div>

        <p className="text-xs text-neutral-600 leading-relaxed">
          Website ini sudah dilengkapi sistem <strong>Hybrid Data Store</strong>. Saat ini sistem aktif menggunakan penyimpanan lokal (file aman di komputer Anda). Kapan pun Anda ingin menghubungkan database cloud Supabase, ikuti 2 langkah mudah berikut:
        </p>

        <div className="space-y-3 pt-2 text-xs">
          <div className="p-3 bg-white rounded-lg border border-[#E5E2DC]">
            <span className="font-bold text-neutral-900 block mb-1">
              Langkah 1: Jalankan Skrip SQL di Supabase
            </span>
            <span className="text-neutral-600 block">
              Buka proyek Supabase Anda &rarr; menu <strong>SQL Editor</strong> &rarr; buka file <code className="bg-neutral-100 px-1.5 py-0.5 rounded text-primary font-mono">supabase_schema.sql</code> dari folder proyek ini, lalu klik <strong>RUN</strong>.
            </span>
          </div>

          <div className="p-3 bg-amber-50/80 rounded-lg border border-amber-200 text-amber-900">
            <span className="font-bold block mb-1">
              Catatan Pembaruan Schema & Keamanan RLS
            </span>
            <span className="text-amber-800 block leading-relaxed">
              Pastikan Anda menjalankan versi terbaru <code className="bg-amber-100/80 px-1.5 py-0.5 rounded font-mono font-semibold">supabase_schema.sql</code> di SQL Editor Supabase agar kolom <code className="bg-amber-100/80 px-1.5 py-0.5 rounded font-mono font-semibold">is_visible</code> (fitur arsip menu) aktif dan kebijakan keamanan RLS database &amp; storage terkunci dengan benar.
            </span>
          </div>

          <div className="p-3 bg-white rounded-lg border border-[#E5E2DC]">
            <span className="font-bold text-neutral-900 block mb-1">
              Langkah 2: Masukkan Kunci Supabase ke File .env.local
            </span>
            <span className="text-neutral-600 block">
              Buat file <code className="bg-neutral-100 px-1.5 py-0.5 rounded text-primary font-mono">.env.local</code> di folder proyek dan isi dengan URL & Anon Key dari Supabase:
            </span>
            <pre className="mt-2 p-2.5 bg-neutral-900 text-neutral-100 rounded text-[11px] font-mono overflow-x-auto">
{`NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
