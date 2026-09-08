"use client";

import { useEffect, useState } from "react";
import { DBStoreSettings } from "@/lib/dataStore";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<DBStoreSettings>({
    storeName: "Ate Cake Delights",
    whatsappNumber: "6281234567890",
    instagramHandle: "@atedelights.co",
    operatingHours: {
      en: "Hours: 08:00 - 20:00 WIB",
      id: "Buka Setiap Hari: 08.00 – 20.00 WIB",
    },
    announcement: {
      enabled: false,
      text: {
        en: "Morning delivery slot is open for Jabodetabek area.",
        id: "Slot pengiriman pagi hari telah dibuka untuk area Jabodetabek.",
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
          setSettings(setRes.data);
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
        showToast("Pengaturan toko berhasil diperbarui!");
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
          Pengaturan Toko & Integrasi
        </h1>
        <p className="text-xs text-neutral-500 mt-1">
          Ubah nomor WhatsApp pemesanan, jam operasional toko, dan panduan integrasi database Supabase.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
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
                placeholder="6281234567890"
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
                placeholder="@atedelights.co"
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
                placeholder="Buka Setiap Hari: 08.00 – 20.00 WIB"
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
                placeholder="Hours: 08:00 - 20:00 WIB"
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
