"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { DBPageContent, defaultPageContent } from "@/types/content";

export default function AdminContentPage() {
  const [content, setContent] = useState<DBPageContent>(defaultPageContent);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingHeroImg, setUploadingHeroImg] = useState(false);
  const [uploadingAboutImg, setUploadingAboutImg] = useState(false);
  const [activeTab, setActiveTab] = useState<"hero" | "howToOrder" | "atelier">("hero");
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    loadContent();
  }, []);

  async function loadContent() {
    setLoading(true);
    try {
      const res = await fetch("/api/content");
      const data = await res.json();
      if (data.success && data.data) {
        setContent(data.data);
      }
    } catch (err) {
      console.error("Gagal memuat konten:", err);
    } finally {
      setLoading(false);
    }
  }

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  const handleHeroImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingHeroImg(true);
    const body = new FormData();
    body.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = await res.json();
      if (data.success && data.url) {
        setContent((prev) => ({
          ...prev,
          hero: {
            ...prev.hero,
            imageUrl: data.url,
          },
        }));
        showToast("Foto Hero berhasil diunggah! Jangan lupa klik Simpan.");
      } else {
        alert(data.message || "Gagal mengunggah foto hero.");
      }
    } catch (err) {
      alert("Terjadi kesalahan saat mengunggah foto.");
    } finally {
      setUploadingHeroImg(false);
    }
  };

  const handleAboutImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingAboutImg(true);
    const body = new FormData();
    body.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = await res.json();
      if (data.success && data.url) {
        setContent((prev) => ({
          ...prev,
          about: {
            ...prev.about,
            heroImage: data.url,
          },
        }));
        showToast("Foto Studio Cerita Kami berhasil diunggah! Jangan lupa klik Simpan.");
      } else {
        alert(data.message || "Gagal mengunggah foto studio.");
      }
    } catch (err) {
      alert("Terjadi kesalahan saat mengunggah foto studio.");
    } finally {
      setUploadingAboutImg(false);
    }
  };

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const data = await res.json();
      if (data.success) {
        showToast("Seluruh konten web berhasil disimpan dan diterapkan!");
      } else {
        alert(data.message || "Gagal menyimpan perubahan konten.");
      }
    } catch (err) {
      alert("Terjadi kesalahan saat menyimpan konten.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    const confirmReset = confirm(
      "Apakah Anda yakin ingin mengembalikan seluruh foto dan copywriting ke rekomendasi awal (default)? Perubahan kustom yang belum disimpan akan hilang."
    );
    if (!confirmReset) return;

    setSaving(true);
    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setContent(data.data);
        showToast("Konten telah berhasil dikembalikan ke rekomendasi bawaan!");
      }
    } catch (err) {
      alert("Gagal me-reset konten.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white border border-[#E5E2DC] rounded-2xl p-16 text-center text-xs text-neutral-400">
        Memuat data konten...
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-16">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-neutral-900 text-white px-5 py-3.5 rounded-xl shadow-2xl text-xs flex items-center gap-2.5 border border-neutral-700 animate-fade-in">
          <span className="text-emerald-400 font-bold">✓</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1
            className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Konten & Foto Web
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Ubah foto Hero banner, teks promosi, panduan pemesanan, dan cerita brand secara langsung.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            disabled={saving}
            className="text-xs font-semibold px-3.5 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded-lg transition-all cursor-pointer border border-[#E5E2DC]"
          >
            ↺ Reset ke Default
          </button>
          <button
            type="button"
            onClick={() => handleSave()}
            disabled={saving}
            className="bg-primary hover:bg-primary/90 text-white text-xs font-semibold px-5 py-2.5 rounded-lg shadow-sm transition-all cursor-pointer flex items-center gap-2"
          >
            {saving ? (
              <>
                <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Menyimpan...</span>
              </>
            ) : (
              <>
                <span>💾</span>
                <span>Simpan Perubahan</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Tabs Selector */}
      <div className="flex items-center gap-2 border-b border-[#E5E2DC] pb-px">
        <button
          onClick={() => setActiveTab("hero")}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-lg transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === "hero"
              ? "bg-white text-primary border-t-2 border-x border-primary border-t-primary border-x-[#E5E2DC] -mb-px font-bold shadow-xs"
              : "text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50"
          }`}
        >
          <span>🌟</span>
          <span>Hero Banner & Foto</span>
        </button>

        <button
          onClick={() => setActiveTab("howToOrder")}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-lg transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === "howToOrder"
              ? "bg-white text-primary border-t-2 border-x border-primary border-t-primary border-x-[#E5E2DC] -mb-px font-bold shadow-xs"
              : "text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50"
          }`}
        >
          <span>📋</span>
          <span>Panduan Pemesanan (3 Langkah)</span>
        </button>

        <button
          onClick={() => setActiveTab("atelier")}
          className={`px-4 py-2.5 text-xs font-semibold rounded-t-lg transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === "atelier"
              ? "bg-white text-primary border-t-2 border-x border-primary border-t-primary border-x-[#E5E2DC] -mb-px font-bold shadow-xs"
              : "text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50"
          }`}
        >
          <span>📖</span>
          <span>Cerita Brand (Atelier)</span>
        </button>
      </div>

      {/* TAB 1: HERO BANNER & PHOTO */}
      {activeTab === "hero" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Column Left: Hero Photo Preview & Uploader */}
          <div className="lg:col-span-5 bg-white border border-[#E5E2DC] rounded-2xl p-6 shadow-xs flex flex-col items-center text-center">
            <span className="text-xs font-bold text-neutral-900 mb-1 block">
              Foto Hero Aktif
            </span>
            <span className="text-[11px] text-neutral-500 mb-4 block">
              Tampil di frame lengkung (*arch*) halaman depan
            </span>

            {/* Arch Photo Preview */}
            <div className="relative w-48 sm:w-56 h-64 sm:h-72 rounded-t-full border border-[#E5E2DC] overflow-hidden shadow-md bg-[#F9F8F5] mb-5">
              {content.hero.imageUrl ? (
                <Image
                  src={content.hero.imageUrl}
                  alt={content.hero.imageAlt || "Hero Pastry"}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-xs text-neutral-400">
                  Belum ada foto
                </div>
              )}
            </div>

            {/* Upload Action */}
            <div className="w-full space-y-3">
              <label className="block w-full">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleHeroImageUpload}
                  disabled={uploadingHeroImg}
                  className="hidden"
                />
                <div className="w-full py-2.5 px-4 bg-primary hover:bg-primary/90 text-white rounded-xl text-xs font-semibold cursor-pointer text-center transition-all flex items-center justify-center gap-2 shadow-xs">
                  {uploadingHeroImg ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Mengunggah Foto...</span>
                    </>
                  ) : (
                    <>
                      <span>📷</span>
                      <span>Unggah Foto Hero Baru</span>
                    </>
                  )}
                </div>
              </label>

              {/* URL Direct Input */}
              <div className="text-left">
                <label className="text-[11px] font-semibold text-neutral-600 block mb-1">
                  Atau URL Foto (CDN/External):
                </label>
                <input
                  type="text"
                  value={content.hero.imageUrl}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, imageUrl: e.target.value },
                    }))
                  }
                  placeholder="https://..."
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs bg-neutral-50 focus:bg-white focus:outline-primary"
                />
              </div>

              {/* Tip info box */}
              <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-3.5 text-[11px] text-amber-900 text-left">
                <span className="font-bold block mb-1">💡 Tips Foto Hero Terbaik:</span>
                <span>
                  Gunakan foto kue vertikal / potret (rasio 3:4) dengan pencahayaan hangat alami agar tampak lezat dan pas di bingkai lengkung.
                </span>
              </div>
            </div>
          </div>

          {/* Column Right: Copywriting Hero */}
          <div className="lg:col-span-7 bg-white border border-[#E5E2DC] rounded-2xl p-6 shadow-xs space-y-5">
            <h2 className="text-sm font-bold text-neutral-900 border-b border-neutral-100 pb-3 flex items-center gap-2">
              <span>✍️</span>
              <span>Teks & Copywriting Hero Section</span>
            </h2>

            {/* Badge Teks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Badge Teks (Bahasa Indonesia)
                </label>
                <input
                  type="text"
                  value={content.hero.tag.id}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      hero: {
                        ...prev.hero,
                        tag: { ...prev.hero.tag, id: e.target.value },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  placeholder="FRESHLY BAKED · 100% HALAL..."
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Badge Teks (Bahasa Inggris)
                </label>
                <input
                  type="text"
                  value={content.hero.tag.en}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      hero: {
                        ...prev.hero,
                        tag: { ...prev.hero.tag, en: e.target.value },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  placeholder="FRESHLY BAKED · HALAL..."
                />
              </div>
            </div>

            {/* Headline Baris 1 & 2 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Judul Utama Baris 1 (ID)
                </label>
                <input
                  type="text"
                  value={content.hero.titleLine1.id}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      hero: {
                        ...prev.hero,
                        titleLine1: { ...prev.hero.titleLine1, id: e.target.value },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  placeholder="Seni di Setiap"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Judul Utama Baris 2 (ID)
                </label>
                <input
                  type="text"
                  value={content.hero.titleLine2.id}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      hero: {
                        ...prev.hero,
                        titleLine2: { ...prev.hero.titleLine2, id: e.target.value },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  placeholder="Potongan."
                />
              </div>
            </div>

            {/* Headline EN */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Judul Utama Baris 1 (EN)
                </label>
                <input
                  type="text"
                  value={content.hero.titleLine1.en}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      hero: {
                        ...prev.hero,
                        titleLine1: { ...prev.hero.titleLine1, en: e.target.value },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  placeholder="The Art of"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Judul Utama Baris 2 (EN)
                </label>
                <input
                  type="text"
                  value={content.hero.titleLine2.en}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      hero: {
                        ...prev.hero,
                        titleLine2: { ...prev.hero.titleLine2, en: e.target.value },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  placeholder="Modern Patisserie."
                />
              </div>
            </div>

            {/* Deskripsi Hero */}
            <div>
              <label className="text-xs font-semibold text-neutral-800 block mb-1">
                Deskripsi Lengkap Hero (Bahasa Indonesia)
              </label>
              <textarea
                rows={3}
                value={content.hero.desc.id}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    hero: {
                      ...prev.hero,
                      desc: { ...prev.hero.desc, id: e.target.value },
                    },
                  }))
                }
                className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary leading-relaxed"
                placeholder="Kue pilihan segar dari oven..."
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-neutral-800 block mb-1">
                Deskripsi Lengkap Hero (Bahasa Inggris)
              </label>
              <textarea
                rows={3}
                value={content.hero.desc.en}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    hero: {
                      ...prev.hero,
                      desc: { ...prev.hero.desc, en: e.target.value },
                    },
                  }))
                }
                className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary leading-relaxed"
                placeholder="Freshly baked handcrafted entremets..."
              />
            </div>

            {/* Label Tombol */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-neutral-100">
              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Tombol Utama (Lihat Menu)
                </label>
                <input
                  type="text"
                  value={content.hero.exploreBtn.id}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      hero: {
                        ...prev.hero,
                        exploreBtn: { ...prev.hero.exploreBtn, id: e.target.value },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Tombol Sekunder (Chat WhatsApp)
                </label>
                <input
                  type="text"
                  value={content.hero.chatBtn.id}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      hero: {
                        ...prev.hero,
                        chatBtn: { ...prev.hero.chatBtn, id: e.target.value },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PANDUAN PEMESANAN (HOW TO ORDER) */}
      {activeTab === "howToOrder" && (
        <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 shadow-xs space-y-6">
          <div>
            <h2 className="text-sm font-bold text-neutral-900 border-b border-neutral-100 pb-3 flex items-center gap-2">
              <span>📋</span>
              <span>Aturan & Langkah Pemesanan (How to Order)</span>
            </h2>
            <p className="text-xs text-neutral-500 mt-1">
              Sesuaikan judul dan detail langkah (misal: ketentuan jam cut-off, pemesanan pre-order, atau cakupan kurir Jabodetabek).
            </p>
          </div>

          {/* Heading & Quote */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-neutral-800 block mb-1">
                Badge Seksi (ID)
              </label>
              <input
                type="text"
                value={content.howToOrder.badge.id}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    howToOrder: {
                      ...prev.howToOrder,
                      badge: { ...prev.howToOrder.badge, id: e.target.value },
                    },
                  }))
                }
                className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-neutral-800 block mb-1">
                Kutipan Pembuka (ID)
              </label>
              <input
                type="text"
                value={content.howToOrder.quote.id}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    howToOrder: {
                      ...prev.howToOrder,
                      quote: { ...prev.howToOrder.quote, id: e.target.value },
                    },
                  }))
                }
                className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
              />
            </div>
          </div>

          {/* 3 Steps Cards */}
          <div className="space-y-4 pt-2">
            {/* Step 1 */}
            <div className="p-4 bg-[#F9F8F5] border border-[#E5E2DC] rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold text-xs tracking-wider">
                <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">
                  1
                </span>
                <span>LANGKAH 01</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-neutral-700 block mb-1">
                    Judul Langkah (ID)
                  </label>
                  <input
                    type="text"
                    value={content.howToOrder.step1Title.id}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        howToOrder: {
                          ...prev.howToOrder,
                          step1Title: { ...prev.howToOrder.step1Title, id: e.target.value },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 bg-white border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-neutral-700 block mb-1">
                    Deskripsi Instruksi (ID)
                  </label>
                  <textarea
                    rows={2}
                    value={content.howToOrder.step1Desc.id}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        howToOrder: {
                          ...prev.howToOrder,
                          step1Desc: { ...prev.howToOrder.step1Desc, id: e.target.value },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 bg-white border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  />
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-4 bg-[#F9F8F5] border border-[#E5E2DC] rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold text-xs tracking-wider">
                <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">
                  2
                </span>
                <span>LANGKAH 02</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-neutral-700 block mb-1">
                    Judul Langkah (ID)
                  </label>
                  <input
                    type="text"
                    value={content.howToOrder.step2Title.id}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        howToOrder: {
                          ...prev.howToOrder,
                          step2Title: { ...prev.howToOrder.step2Title, id: e.target.value },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 bg-white border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-neutral-700 block mb-1">
                    Deskripsi Instruksi (ID)
                  </label>
                  <textarea
                    rows={2}
                    value={content.howToOrder.step2Desc.id}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        howToOrder: {
                          ...prev.howToOrder,
                          step2Desc: { ...prev.howToOrder.step2Desc, id: e.target.value },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 bg-white border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  />
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-4 bg-[#F9F8F5] border border-[#E5E2DC] rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold text-xs tracking-wider">
                <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">
                  3
                </span>
                <span>LANGKAH 03</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-neutral-700 block mb-1">
                    Judul Langkah (ID)
                  </label>
                  <input
                    type="text"
                    value={content.howToOrder.step3Title.id}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        howToOrder: {
                          ...prev.howToOrder,
                          step3Title: { ...prev.howToOrder.step3Title, id: e.target.value },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 bg-white border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-neutral-700 block mb-1">
                    Deskripsi Instruksi (ID)
                  </label>
                  <textarea
                    rows={2}
                    value={content.howToOrder.step3Desc.id}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        howToOrder: {
                          ...prev.howToOrder,
                          step3Desc: { ...prev.howToOrder.step3Desc, id: e.target.value },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 bg-white border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CERITA KAMI (/about) */}
      {activeTab === "atelier" && (
        <div className="space-y-6">
          {/* Card 1: Studio Photo & Manifesto Hero */}
          <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 shadow-xs space-y-5">
            <div className="border-b border-neutral-100 pb-3">
              <h2 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                <span>🏛️</span>
                <span>Bagian 1: Foto Studio & Manifesto Pembuka</span>
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                Tampil di bagian paling atas halaman Cerita Kami (/about).
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Studio Photo Preview & Uploader */}
              <div className="lg:col-span-5 flex flex-col items-center text-center p-4 bg-[#F9F8F5] rounded-xl border border-[#E5E2DC]">
                <span className="text-xs font-bold text-neutral-800 mb-1 block">
                  Foto Studio Utama
                </span>
                <span className="text-[11px] text-neutral-500 mb-3 block">
                  Format landscape (rasio 16:9 / 16:10)
                </span>

                <div className="relative w-full h-44 rounded-xl overflow-hidden border border-[#D1CDC7] bg-white shadow-xs mb-3">
                  <Image
                    src={content.about?.heroImage || "/images/about_hero.jpg"}
                    alt={content.about?.heroImageAlt || "Studio Atmosphere"}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-md border border-[#E5E2DC] text-[9px] font-bold text-primary">
                    ATE ATELIER · EST. 2026
                  </div>
                </div>

                <div className="w-full space-y-2">
                  <label className="block w-full">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAboutImageUpload}
                      disabled={uploadingAboutImg}
                      className="hidden"
                    />
                    <div className="w-full py-2 px-3 bg-primary hover:bg-primary/90 text-white rounded-lg text-xs font-semibold cursor-pointer text-center transition-all flex items-center justify-center gap-1.5 shadow-xs">
                      {uploadingAboutImg ? (
                        <>
                          <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Mengunggah...</span>
                        </>
                      ) : (
                        <>
                          <span>📷</span>
                          <span>Unggah Foto Studio Baru</span>
                        </>
                      )}
                    </div>
                  </label>

                  <input
                    type="text"
                    value={content.about?.heroImage || ""}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        about: { ...prev.about, heroImage: e.target.value },
                      }))
                    }
                    placeholder="Atau URL Foto: /images/about_hero.jpg"
                    className="w-full px-2.5 py-1.5 border border-[#D1CDC7] rounded-lg text-[11px] bg-white focus:outline-primary"
                  />
                </div>
              </div>

              {/* Right Column: Tagline, Title & Lead */}
              <div className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-neutral-800 block mb-1">
                      Badge Seksi (Indonesia)
                    </label>
                    <input
                      type="text"
                      value={content.about?.tag?.id || ""}
                      onChange={(e) =>
                        setContent((prev) => ({
                          ...prev,
                          about: {
                            ...prev.about,
                            tag: { ...prev.about.tag, id: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-neutral-800 block mb-1">
                      Badge Seksi (English)
                    </label>
                    <input
                      type="text"
                      value={content.about?.tag?.en || ""}
                      onChange={(e) =>
                        setContent((prev) => ({
                          ...prev,
                          about: {
                            ...prev.about,
                            tag: { ...prev.about.tag, en: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-800 block mb-1">
                    Judul Besar Manifesto (Bahasa Indonesia) *
                  </label>
                  <input
                    type="text"
                    required
                    value={content.about?.title?.id || ""}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          title: { ...prev.about.title, id: e.target.value },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary font-medium"
                    placeholder="Seni Meracik Manis, Lahir dari Ketelitian..."
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-800 block mb-1">
                    Paragraf Pembuka / Lead (Bahasa Indonesia)
                  </label>
                  <textarea
                    rows={3}
                    value={content.about?.lead?.id || ""}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          lead: { ...prev.about.lead, id: e.target.value },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary leading-relaxed"
                    placeholder="Kami percaya bahwa kue terbaik lahir dari bahan-bahan yang jujur..."
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Philosophy Quote & Brand Origin Story */}
          <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 shadow-xs space-y-5">
            <div className="border-b border-neutral-100 pb-3">
              <h2 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                <span>📜</span>
                <span>Bagian 2: Kutipan Filosofi & Kisah Perjalanan Dapur</span>
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                Kutipan besar bergaris biru kobalt serta cerita asal-usul dedikasi resep halal Ate Cake Delights.
              </p>
            </div>

            {/* Big Quote */}
            <div>
              <label className="text-xs font-semibold text-neutral-800 block mb-1">
                Kutipan Besar Puitis (Quote) *
              </label>
              <textarea
                rows={2}
                value={content.about?.quote?.id || ""}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    about: {
                      ...prev.about,
                      quote: { ...prev.about.quote, id: e.target.value },
                    },
                  }))
                }
                className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary italic text-primary font-medium"
                placeholder="“Kue bukan sekadar makanan penutup, melainkan perayaan kecil atas momen-momen terbaik dalam hidup.”"
              />
            </div>

            {/* Origin Title */}
            <div>
              <label className="text-xs font-semibold text-neutral-800 block mb-1">
                Judul Kisah Dapur
              </label>
              <input
                type="text"
                value={content.about?.originTitle?.id || ""}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    about: {
                      ...prev.about,
                      originTitle: {
                        ...prev.about.originTitle,
                        id: e.target.value,
                      },
                    },
                  }))
                }
                className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                placeholder="Dari Dapur Kecil ke Meja Perayaan Anda"
              />
            </div>

            {/* Origin Text 1 & 2 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Kisah Paragraf 1 (Awal Mula & Inspirasi)
                </label>
                <textarea
                  rows={4}
                  value={content.about?.originText1?.id || ""}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      about: {
                        ...prev.about,
                        originText1: {
                          ...prev.about.originText1,
                          id: e.target.value,
                        },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary leading-relaxed"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Kisah Paragraf 2 (Dedikasi Halal & Bahan Alami)
                </label>
                <textarea
                  rows={4}
                  value={content.about?.originText2?.id || ""}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      about: {
                        ...prev.about,
                        originText2: {
                          ...prev.about.originText2,
                          id: e.target.value,
                        },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary leading-relaxed"
                />
              </div>
            </div>
          </div>

          {/* Card 3: Hampers & Gifting Note */}
          <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 shadow-xs space-y-4">
            <div className="border-b border-neutral-100 pb-3">
              <h2 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                <span>🎁</span>
                <span>Bagian 3: Pesan Kemasan Hadiah & Hampers</span>
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                Catatan mengenai kemasan hampers eksklusif pita satin dan segel lilin (*wax seal*).
              </p>
            </div>

            <div>
              <label className="text-xs font-semibold text-neutral-800 block mb-1">
                Judul Seksi Hadiah / Hampers
              </label>
              <input
                type="text"
                value={content.about?.hampersTitle?.id || ""}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    about: {
                      ...prev.about,
                      hampersTitle: {
                        ...prev.about.hampersTitle,
                        id: e.target.value,
                      },
                    },
                  }))
                }
                className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                placeholder="Dikemas Khusus untuk Berbagi Momen Manis"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-neutral-800 block mb-1">
                Deskripsi Kemasan & Pengalaman Hadiah
              </label>
              <textarea
                rows={3}
                value={content.about?.hampersDesc?.id || ""}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    about: {
                      ...prev.about,
                      hampersDesc: {
                        ...prev.about.hampersDesc,
                        id: e.target.value,
                      },
                    },
                  }))
                }
                className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary leading-relaxed"
                placeholder="Setiap kotak dirancang sebagai pengalaman hadiah yang berkesan..."
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
