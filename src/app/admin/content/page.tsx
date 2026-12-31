"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  CustomCakeContentItem,
  DBPageContent,
  defaultPageContent,
} from "@/types/content";

type EditorLang = "id" | "en";
type ContentTab = "hero" | "howToOrder" | "customCake" | "atelier";

function mergeBilingual(
  base: { en: string; id: string },
  incoming?: Partial<{ en: string; id: string }>
): { en: string; id: string } {
  return {
    en: incoming?.en ?? base.en,
    id: incoming?.id ?? base.id,
  };
}

function mergePageContent(incoming?: Partial<DBPageContent>): DBPageContent {
  return {
    hero: {
      ...defaultPageContent.hero,
      ...(incoming?.hero || {}),
      tag: mergeBilingual(defaultPageContent.hero.tag, incoming?.hero?.tag),
      titleLine1: mergeBilingual(
        defaultPageContent.hero.titleLine1,
        incoming?.hero?.titleLine1
      ),
      titleLine2: mergeBilingual(
        defaultPageContent.hero.titleLine2,
        incoming?.hero?.titleLine2
      ),
      desc: mergeBilingual(defaultPageContent.hero.desc, incoming?.hero?.desc),
      exploreBtn: mergeBilingual(
        defaultPageContent.hero.exploreBtn,
        incoming?.hero?.exploreBtn
      ),
      chatBtn: mergeBilingual(
        defaultPageContent.hero.chatBtn,
        incoming?.hero?.chatBtn
      ),
      socialProof: mergeBilingual(
        defaultPageContent.hero.socialProof,
        incoming?.hero?.socialProof
      ),
      imageUrl: incoming?.hero?.imageUrl || defaultPageContent.hero.imageUrl,
      images:
        Array.isArray(incoming?.hero?.images) && incoming.hero.images.length > 0
          ? incoming.hero.images
          : [
              incoming?.hero?.imageUrl || defaultPageContent.hero.imageUrl,
              ...(defaultPageContent.hero.images || []).filter(
                (u) =>
                  u !==
                  (incoming?.hero?.imageUrl || defaultPageContent.hero.imageUrl)
              ),
            ],
      imageAlt: incoming?.hero?.imageAlt || defaultPageContent.hero.imageAlt,
    },
    howToOrder: {
      ...defaultPageContent.howToOrder,
      ...(incoming?.howToOrder || {}),
      badge: mergeBilingual(
        defaultPageContent.howToOrder.badge,
        incoming?.howToOrder?.badge
      ),
      quote: mergeBilingual(
        defaultPageContent.howToOrder.quote,
        incoming?.howToOrder?.quote
      ),
      step1Title: mergeBilingual(
        defaultPageContent.howToOrder.step1Title,
        incoming?.howToOrder?.step1Title
      ),
      step1Desc: mergeBilingual(
        defaultPageContent.howToOrder.step1Desc,
        incoming?.howToOrder?.step1Desc
      ),
      step2Title: mergeBilingual(
        defaultPageContent.howToOrder.step2Title,
        incoming?.howToOrder?.step2Title
      ),
      step2Desc: mergeBilingual(
        defaultPageContent.howToOrder.step2Desc,
        incoming?.howToOrder?.step2Desc
      ),
      step3Title: mergeBilingual(
        defaultPageContent.howToOrder.step3Title,
        incoming?.howToOrder?.step3Title
      ),
      step3Desc: mergeBilingual(
        defaultPageContent.howToOrder.step3Desc,
        incoming?.howToOrder?.step3Desc
      ),
      cta: mergeBilingual(
        defaultPageContent.howToOrder.cta,
        incoming?.howToOrder?.cta
      ),
      imageUrl:
        incoming?.howToOrder?.imageUrl || defaultPageContent.howToOrder.imageUrl,
      imageAlt:
        incoming?.howToOrder?.imageAlt || defaultPageContent.howToOrder.imageAlt,
      paymentMethods: Array.isArray(incoming?.howToOrder?.paymentMethods)
        ? incoming.howToOrder.paymentMethods
        : [...defaultPageContent.howToOrder.paymentMethods],
    },
    customCake: {
      ...defaultPageContent.customCake,
      ...(incoming?.customCake || {}),
      enabled:
        incoming?.customCake?.enabled ?? defaultPageContent.customCake.enabled,
      tag: mergeBilingual(
        defaultPageContent.customCake.tag,
        incoming?.customCake?.tag
      ),
      title: mergeBilingual(
        defaultPageContent.customCake.title,
        incoming?.customCake?.title
      ),
      subtitle: mergeBilingual(
        defaultPageContent.customCake.subtitle,
        incoming?.customCake?.subtitle
      ),
      note: mergeBilingual(
        defaultPageContent.customCake.note,
        incoming?.customCake?.note
      ),
      cta: mergeBilingual(
        defaultPageContent.customCake.cta,
        incoming?.customCake?.cta
      ),
      items: Array.isArray(incoming?.customCake?.items)
        ? incoming.customCake.items.map((item) => ({
            id: item.id || `custom-cake-${Date.now()}`,
            name: { en: item.name?.en ?? "", id: item.name?.id ?? "" },
            size: item.size || "",
            desc: { en: item.desc?.en ?? "", id: item.desc?.id ?? "" },
            badge: { en: item.badge?.en ?? "", id: item.badge?.id ?? "" },
            imageUrl: item.imageUrl || "/images/about_hampers.jpg",
          }))
        : defaultPageContent.customCake.items.map((item) => ({
            ...item,
            name: { ...item.name },
            desc: { ...item.desc },
            badge: { ...item.badge },
          })),
    },
    about: {
      ...defaultPageContent.about,
      ...(incoming?.about || {}),
      tag: mergeBilingual(defaultPageContent.about.tag, incoming?.about?.tag),
      title: mergeBilingual(
        defaultPageContent.about.title,
        incoming?.about?.title
      ),
      lead: mergeBilingual(
        defaultPageContent.about.lead,
        incoming?.about?.lead
      ),
      heroImage: incoming?.about?.heroImage || defaultPageContent.about.heroImage,
      heroImageAlt:
        incoming?.about?.heroImageAlt || defaultPageContent.about.heroImageAlt,
      ingredientsImage:
        incoming?.about?.ingredientsImage ||
        defaultPageContent.about.ingredientsImage,
      hampersImage:
        incoming?.about?.hampersImage || defaultPageContent.about.hampersImage,
      quote: mergeBilingual(
        defaultPageContent.about.quote,
        incoming?.about?.quote
      ),
      originTitle: mergeBilingual(
        defaultPageContent.about.originTitle,
        incoming?.about?.originTitle
      ),
      originText1: mergeBilingual(
        defaultPageContent.about.originText1,
        incoming?.about?.originText1
      ),
      originText2: mergeBilingual(
        defaultPageContent.about.originText2,
        incoming?.about?.originText2
      ),
      hampersTitle: mergeBilingual(
        defaultPageContent.about.hampersTitle,
        incoming?.about?.hampersTitle
      ),
      hampersDesc: mergeBilingual(
        defaultPageContent.about.hampersDesc,
        incoming?.about?.hampersDesc
      ),
    },
    atelier: {
      ...defaultPageContent.atelier,
      ...(incoming?.atelier || {}),
      badge: mergeBilingual(
        defaultPageContent.atelier.badge,
        incoming?.atelier?.badge
      ),
      title: mergeBilingual(
        defaultPageContent.atelier.title,
        incoming?.atelier?.title
      ),
      quote: mergeBilingual(
        defaultPageContent.atelier.quote,
        incoming?.atelier?.quote
      ),
      desc: mergeBilingual(
        defaultPageContent.atelier.desc,
        incoming?.atelier?.desc
      ),
    },
  };
}

export default function AdminContentPage() {
  const [content, setContent] = useState<DBPageContent>(() =>
    mergePageContent()
  );
  const [paymentMethodsInput, setPaymentMethodsInput] = useState<string>(
    defaultPageContent.howToOrder.paymentMethods.join(", ")
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ContentTab>("hero");
  const [editLang, setEditLang] = useState<EditorLang>("id");
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function fetchInitialContent() {
      try {
        const res = await fetch("/api/content");
        const data = await res.json();
        if (!cancelled && data.success && data.data) {
          const merged = mergePageContent(data.data);
          setContent(merged);
          setPaymentMethodsInput(
            (merged.howToOrder.paymentMethods || []).join(", ")
          );
        }
      } catch (err) {
        console.error("Gagal memuat konten:", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void fetchInitialContent();
    return () => {
      cancelled = true;
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  const uploadImage = async (
    file: File,
    key: string,
    onSuccess: (url: string) => void,
    successMsg: string
  ) => {
    setUploadingKey(key);
    const body = new FormData();
    body.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = await res.json();
      if (data.success && data.url) {
        onSuccess(data.url);
        showToast(successMsg);
      } else {
        alert(data.message || "Gagal mengunggah foto.");
      }
    } catch {
      alert("Terjadi kesalahan saat mengunggah foto.");
    } finally {
      setUploadingKey(null);
    }
  };

  const handlePaymentMethodsChange = (raw: string) => {
    setPaymentMethodsInput(raw);
    const parsed = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    setContent((prev) => ({
      ...prev,
      howToOrder: {
        ...prev.howToOrder,
        paymentMethods: parsed,
      },
    }));
  };

  const handleAddCustomCakeItem = () => {
    const newItem: CustomCakeContentItem = {
      id: `custom-cake-${Date.now()}`,
      name: {
        id: "Custom Cake Baru",
        en: "New Custom Cake",
      },
      size: "D12 cm",
      badge: {
        id: "Made to Order",
        en: "Made to Order",
      },
      desc: {
        id: "Kue custom spesial yang dipanggang segar sesuai permintaan perayaan Anda.",
        en: "Freshly baked custom celebration cake tailored to your special occasion.",
      },
      imageUrl: "/images/about_hampers.jpg",
    };

    setContent((prev) => ({
      ...prev,
      customCake: {
        ...prev.customCake,
        items: [...prev.customCake.items, newItem],
      },
    }));
  };

  const handleUpdateCustomCakeItem = (
    index: number,
    updater: (item: CustomCakeContentItem) => CustomCakeContentItem
  ) => {
    setContent((prev) => {
      const nextItems = [...prev.customCake.items];
      if (!nextItems[index]) return prev;
      nextItems[index] = updater(nextItems[index]);
      return {
        ...prev,
        customCake: {
          ...prev.customCake,
          items: nextItems,
        },
      };
    });
  };

  const handleRemoveCustomCakeItem = (index: number) => {
    setContent((prev) => ({
      ...prev,
      customCake: {
        ...prev.customCake,
        items: prev.customCake.items.filter((_, idx) => idx !== index),
      },
    }));
  };

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSaving(true);

    const parsedMethods = paymentMethodsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const normalizedCustomItems = content.customCake.items.map((item) => {
      const nameId = item.name.id.trim() || item.name.en.trim();
      const nameEn = item.name.en.trim() || nameId;
      const badgeId = item.badge.id.trim() || item.badge.en.trim();
      const badgeEn = item.badge.en.trim() || badgeId;
      const descId = item.desc.id.trim() || item.desc.en.trim();
      const descEn = item.desc.en.trim() || descId;

      return {
        ...item,
        size: item.size.trim(),
        imageUrl: item.imageUrl.trim() || "/images/about_hampers.jpg",
        name: { id: nameId, en: nameEn },
        badge: { id: badgeId, en: badgeEn },
        desc: { id: descId, en: descEn },
      };
    });

    const payload: DBPageContent = {
      ...content,
      howToOrder: {
        ...content.howToOrder,
        paymentMethods:
          parsedMethods.length > 0
            ? parsedMethods
            : defaultPageContent.howToOrder.paymentMethods,
      },
      customCake: {
        ...content.customCake,
        items: normalizedCustomItems,
      },
    };

    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setContent(payload);
        showToast("Seluruh konten web berhasil disimpan dan diterapkan!");
      } else {
        alert(data.message || "Gagal menyimpan perubahan konten.");
      }
    } catch {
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
        const merged = mergePageContent(data.data);
        setContent(merged);
        setPaymentMethodsInput(
          (merged.howToOrder.paymentMethods || []).join(", ")
        );
        showToast("Konten telah berhasil dikembalikan ke rekomendasi bawaan!");
      }
    } catch {
      alert("Gagal me-reset konten.");
    } finally {
      setSaving(false);
    }
  };

  const langBadge = editLang === "id" ? "ID" : "EN";
  const parsedPaymentPreview = paymentMethodsInput
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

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
            Ubah foto Hero, panduan pemesanan, katalog Custom Cake, dan cerita brand untuk Bahasa Indonesia &amp; English.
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

      {/* Tabs + Editor Language Toggle Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 border-b border-[#E5E2DC]">
        {/* Tabs Selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-px">
          <button
            type="button"
            onClick={() => setActiveTab("hero")}
            className={`px-3.5 py-2.5 text-xs font-semibold rounded-t-lg transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === "hero"
                ? "bg-white text-primary border-t-2 border-x border-primary border-t-primary border-x-[#E5E2DC] -mb-px font-bold shadow-xs"
                : "text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50"
            }`}
          >
            <span>🌟</span>
            <span>Hero Banner &amp; Foto</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("howToOrder")}
            className={`px-3.5 py-2.5 text-xs font-semibold rounded-t-lg transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === "howToOrder"
                ? "bg-white text-primary border-t-2 border-x border-primary border-t-primary border-x-[#E5E2DC] -mb-px font-bold shadow-xs"
                : "text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50"
            }`}
          >
            <span>📋</span>
            <span>Panduan Pemesanan</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("customCake")}
            className={`px-3.5 py-2.5 text-xs font-semibold rounded-t-lg transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === "customCake"
                ? "bg-white text-primary border-t-2 border-x border-primary border-t-primary border-x-[#E5E2DC] -mb-px font-bold shadow-xs"
                : "text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50"
            }`}
          >
            <span>🎂</span>
            <span>Custom Cake</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("atelier")}
            className={`px-3.5 py-2.5 text-xs font-semibold rounded-t-lg transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === "atelier"
                ? "bg-white text-primary border-t-2 border-x border-primary border-t-primary border-x-[#E5E2DC] -mb-px font-bold shadow-xs"
                : "text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50"
            }`}
          >
            <span>📖</span>
            <span>Cerita Brand (/about)</span>
          </button>
        </div>

        {/* Editor Language Switcher */}
        <div className="flex items-center gap-2 pb-2 self-start lg:self-auto">
          <span className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">
            Bahasa Editor:
          </span>
          <div className="inline-flex rounded-lg border border-[#D1CDC7] bg-[#FAF9F6] p-0.5">
            <button
              type="button"
              onClick={() => setEditLang("id")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                editLang === "id"
                  ? "bg-primary text-white shadow-xs"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              Bahasa Indonesia (ID)
            </button>
            <button
              type="button"
              onClick={() => setEditLang("en")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                editLang === "en"
                  ? "bg-primary text-white shadow-xs"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              English (EN)
            </button>
          </div>
        </div>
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
              Tampil di frame lengkung (arch) halaman depan
            </span>

            {/* Arch Photo Preview */}
            <div className="relative w-48 sm:w-56 h-64 sm:h-72 rounded-t-full border border-[#E5E2DC] overflow-hidden shadow-md bg-[#F9F8F5] mb-5">
              {content.hero.imageUrl ? (
                <Image
                  src={content.hero.imageUrl}
                  alt={content.hero.imageAlt || "Hero Pastry"}
                  fill
                  unoptimized={content.hero.imageUrl.startsWith("http")}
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
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    uploadImage(
                      file,
                      "hero",
                      (url) =>
                        setContent((prev) => {
                          const existing = prev.hero.images?.length
                            ? prev.hero.images
                            : prev.hero.imageUrl
                            ? [prev.hero.imageUrl]
                            : [];
                          const nextImages = [
                            url,
                            ...existing.filter((u) => u !== url),
                          ];
                          return {
                            ...prev,
                            hero: {
                              ...prev.hero,
                              imageUrl: url,
                              images: nextImages,
                            },
                          };
                        }),
                      "Foto Hero utama berhasil diunggah! Jangan lupa klik Simpan."
                    );
                    e.target.value = "";
                  }}
                  disabled={uploadingKey === "hero"}
                  className="hidden"
                />
                <div className="w-full py-2.5 px-4 bg-primary hover:bg-primary/90 text-white rounded-xl text-xs font-semibold cursor-pointer text-center transition-all flex items-center justify-center gap-2 shadow-xs">
                  {uploadingKey === "hero" ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Mengunggah Foto...</span>
                    </>
                  ) : (
                    <>
                      <span>📷</span>
                      <span>Ganti Foto Utama (#1)</span>
                    </>
                  )}
                </div>
              </label>

              {/* Multi-Photo Hero Carousel Manager */}
              <div className="text-left pt-3 border-t border-[#E5E2DC] space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold text-neutral-800 block">
                      Galeri Carousel Hero ({(content.hero.images || []).length} foto)
                    </span>
                    <span className="text-[10px] text-neutral-500">
                      Berganti otomatis tiap ~4 detik &amp; bisa di-swipe.
                    </span>
                  </div>
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        uploadImage(
                          file,
                          "hero-carousel-add",
                          (url) =>
                            setContent((prev) => {
                              const current = prev.hero.images?.length
                                ? prev.hero.images
                                : prev.hero.imageUrl
                                ? [prev.hero.imageUrl]
                                : [];
                              const next = [...current, url];
                              return {
                                ...prev,
                                hero: {
                                  ...prev.hero,
                                  imageUrl: next[0] || url,
                                  images: next,
                                },
                              };
                            }),
                          "Foto carousel Hero ditambahkan! Klik Simpan untuk menerapkan."
                        );
                        e.target.value = "";
                      }}
                      disabled={uploadingKey === "hero-carousel-add"}
                      className="hidden"
                    />
                    <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-[11px] font-semibold transition-colors">
                      {uploadingKey === "hero-carousel-add"
                        ? "Mengunggah..."
                        : "+ Tambah Slide"}
                    </span>
                  </label>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {(content.hero.images || []).map((imgUrl, idx) => (
                    <div
                      key={`${imgUrl}-${idx}`}
                      className="relative group rounded-lg overflow-hidden border border-[#D1CDC7] bg-neutral-50 aspect-square"
                    >
                      <Image
                        src={imgUrl}
                        alt={`Hero slide ${idx + 1}`}
                        fill
                        sizes="90px"
                        unoptimized={imgUrl.startsWith("http")}
                        className="object-cover"
                      />
                      <span className="absolute top-1 left-1 bg-black/65 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                        {idx === 0 ? "#1 Utama" : `#${idx + 1}`}
                      </span>
                      <div className="absolute inset-x-0 bottom-0 bg-black/65 p-1 flex items-center justify-between gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        {idx > 0 ? (
                          <button
                            type="button"
                            onClick={() =>
                              setContent((prev) => {
                                const list = [...(prev.hero.images || [])];
                                const [picked] = list.splice(idx, 1);
                                list.unshift(picked);
                                return {
                                  ...prev,
                                  hero: {
                                    ...prev.hero,
                                    imageUrl: list[0],
                                    images: list,
                                  },
                                };
                              })
                            }
                            className="text-[9px] text-amber-200 hover:text-white font-semibold cursor-pointer"
                          >
                            Utama
                          </button>
                        ) : (
                          <span className="text-[9px] text-emerald-300 font-semibold">
                            Aktif
                          </span>
                        )}
                        {(content.hero.images || []).length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setContent((prev) => {
                                const next = (prev.hero.images || []).filter(
                                  (_, i) => i !== idx
                                );
                                return {
                                  ...prev,
                                  hero: {
                                    ...prev.hero,
                                    imageUrl: next[0] || prev.hero.imageUrl,
                                    images: next,
                                  },
                                };
                              })
                            }
                            className="text-[9px] text-red-300 hover:text-red-100 font-semibold cursor-pointer"
                          >
                            Hapus
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* URL Direct Input */}
              <div className="text-left">
                <label className="text-[11px] font-semibold text-neutral-600 block mb-1">
                  Atau URL Foto Utama (#1):
                </label>
                <input
                  type="text"
                  value={content.hero.imageUrl}
                  onChange={(e) => {
                    const val = e.target.value;
                    setContent((prev) => {
                      const rest = (prev.hero.images || []).slice(1);
                      return {
                        ...prev,
                        hero: {
                          ...prev.hero,
                          imageUrl: val,
                          images: val ? [val, ...rest] : rest,
                        },
                      };
                    });
                  }}
                  placeholder="/images/products/slice-cheesecake.jpg"
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs bg-neutral-50 focus:bg-white focus:outline-primary"
                />
              </div>

              {/* Tip info box */}
              <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-3.5 text-[11px] text-amber-900 text-left">
                <span className="font-bold block mb-1">
                  💡 Tips Foto Hero Terbaik:
                </span>
                <span>
                  Gunakan foto kue vertikal / potret (rasio 3:4) dengan pencahayaan hangat alami agar tampak lezat dan pas di bingkai lengkung.
                </span>
              </div>
            </div>
          </div>

          {/* Column Right: Copywriting Hero */}
          <div className="lg:col-span-7 bg-white border border-[#E5E2DC] rounded-2xl p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <h2 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                <span>✍️</span>
                <span>Teks &amp; Copywriting Hero Section</span>
              </h2>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                Mode: {editLang === "id" ? "Bahasa Indonesia" : "English"}
              </span>
            </div>

            {/* Badge Teks & Social Proof */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Badge Teks ({langBadge})
                </label>
                <input
                  type="text"
                  value={content.hero.tag[editLang]}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      hero: {
                        ...prev.hero,
                        tag: { ...prev.hero.tag, [editLang]: e.target.value },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  placeholder="FRESHLY BAKED · 100% HALAL · BEKASI"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Social Proof Pill ({langBadge})
                </label>
                <input
                  type="text"
                  value={content.hero.socialProof[editLang]}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      hero: {
                        ...prev.hero,
                        socialProof: {
                          ...prev.hero.socialProof,
                          [editLang]: e.target.value,
                        },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  placeholder={
                    editLang === "id"
                      ? "50+ Order Batch 1 Sold Out"
                      : "50+ Batch 1 Orders Sold Out"
                  }
                />
              </div>
            </div>

            {/* Headline Baris 1 & 2 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Judul Utama Baris 1 ({langBadge})
                </label>
                <input
                  type="text"
                  value={content.hero.titleLine1[editLang]}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      hero: {
                        ...prev.hero,
                        titleLine1: {
                          ...prev.hero.titleLine1,
                          [editLang]: e.target.value,
                        },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  placeholder={
                    editLang === "id" ? "Seni di Setiap" : "The Art of"
                  }
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Judul Utama Baris 2 ({langBadge})
                </label>
                <input
                  type="text"
                  value={content.hero.titleLine2[editLang]}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      hero: {
                        ...prev.hero,
                        titleLine2: {
                          ...prev.hero.titleLine2,
                          [editLang]: e.target.value,
                        },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  placeholder={
                    editLang === "id" ? "Potongan." : "Modern Patisserie."
                  }
                />
              </div>
            </div>

            {/* Deskripsi Hero */}
            <div>
              <label className="text-xs font-semibold text-neutral-800 block mb-1">
                Deskripsi Lengkap Hero ({langBadge})
              </label>
              <textarea
                rows={4}
                value={content.hero.desc[editLang]}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    hero: {
                      ...prev.hero,
                      desc: { ...prev.hero.desc, [editLang]: e.target.value },
                    },
                  }))
                }
                className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary leading-relaxed"
                placeholder={
                  editLang === "id"
                    ? "Kue pilihan segar dari oven dapur kami di Bekasi..."
                    : "Freshly baked handcrafted desserts in Bekasi..."
                }
              />
            </div>

            {/* Label Tombol */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-neutral-100">
              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Tombol Utama ({langBadge})
                </label>
                <input
                  type="text"
                  value={content.hero.exploreBtn[editLang]}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      hero: {
                        ...prev.hero,
                        exploreBtn: {
                          ...prev.hero.exploreBtn,
                          [editLang]: e.target.value,
                        },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Tombol Sekunder ({langBadge})
                </label>
                <input
                  type="text"
                  value={content.hero.chatBtn[editLang]}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      hero: {
                        ...prev.hero,
                        chatBtn: {
                          ...prev.hero.chatBtn,
                          [editLang]: e.target.value,
                        },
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
        <div className="space-y-6">
          {/* Top Grid: Photo Uploader + Heading/Quote/CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Photo Preview & Uploader */}
            <div className="lg:col-span-5 bg-white border border-[#E5E2DC] rounded-2xl p-6 shadow-xs flex flex-col items-center text-center">
              <span className="text-xs font-bold text-neutral-900 mb-1 block">
                Foto Seksi Panduan Pemesanan
              </span>
              <span className="text-[11px] text-neutral-500 mb-4 block">
                Tampil di samping 3 langkah cara pemesanan
              </span>

              <div className="relative w-full h-56 rounded-xl border border-[#E5E2DC] overflow-hidden shadow-xs bg-[#FAF9F6] mb-4">
                {content.howToOrder.imageUrl ? (
                  <Image
                    src={content.howToOrder.imageUrl}
                    alt={content.howToOrder.imageAlt || "Panduan Pemesanan"}
                    fill
                    unoptimized={content.howToOrder.imageUrl.startsWith("http")}
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-xs text-neutral-400">
                    Belum ada foto
                  </div>
                )}
              </div>

              <div className="w-full space-y-2.5 text-left">
                <label className="block w-full">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      uploadImage(
                        file,
                        "howToOrder",
                        (url) =>
                          setContent((prev) => ({
                            ...prev,
                            howToOrder: { ...prev.howToOrder, imageUrl: url },
                          })),
                        "Foto Panduan Pemesanan berhasil diunggah! Jangan lupa klik Simpan."
                      );
                    }}
                    disabled={uploadingKey === "howToOrder"}
                    className="hidden"
                  />
                  <div className="w-full py-2.5 px-4 bg-primary hover:bg-primary/90 text-white rounded-xl text-xs font-semibold cursor-pointer text-center transition-all flex items-center justify-center gap-2 shadow-xs">
                    {uploadingKey === "howToOrder" ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Mengunggah Foto...</span>
                      </>
                    ) : (
                      <>
                        <span>📷</span>
                        <span>Unggah Foto Panduan Baru</span>
                      </>
                    )}
                  </div>
                </label>

                <div>
                  <label className="text-[11px] font-semibold text-neutral-600 block mb-1">
                    Atau URL Foto:
                  </label>
                  <input
                    type="text"
                    value={content.howToOrder.imageUrl}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        howToOrder: {
                          ...prev.howToOrder,
                          imageUrl: e.target.value,
                        },
                      }))
                    }
                    placeholder="/images/products/baby-cheesecake-box.jpg"
                    className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs bg-neutral-50 focus:bg-white focus:outline-primary"
                  />
                </div>
              </div>
            </div>

            {/* Right: Badge, Quote, CTA & Payment Methods */}
            <div className="lg:col-span-7 bg-white border border-[#E5E2DC] rounded-2xl p-6 shadow-xs space-y-5">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                <h2 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                  <span>📋</span>
                  <span>Header &amp; Metode Pembayaran</span>
                </h2>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                  Mode: {editLang === "id" ? "Bahasa Indonesia" : "English"}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-neutral-800 block mb-1">
                    Badge Seksi ({langBadge})
                  </label>
                  <input
                    type="text"
                    value={content.howToOrder.badge[editLang]}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        howToOrder: {
                          ...prev.howToOrder,
                          badge: {
                            ...prev.howToOrder.badge,
                            [editLang]: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-800 block mb-1">
                    Tombol CTA WhatsApp ({langBadge})
                  </label>
                  <input
                    type="text"
                    value={content.howToOrder.cta[editLang]}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        howToOrder: {
                          ...prev.howToOrder,
                          cta: {
                            ...prev.howToOrder.cta,
                            [editLang]: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Kutipan Pembuka ({langBadge})
                </label>
                <textarea
                  rows={2}
                  value={content.howToOrder.quote[editLang]}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      howToOrder: {
                        ...prev.howToOrder,
                        quote: {
                          ...prev.howToOrder.quote,
                          [editLang]: e.target.value,
                        },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                />
              </div>

              {/* Payment Methods Editor */}
              <div className="pt-3 border-t border-neutral-100 space-y-2.5">
                <label className="text-xs font-semibold text-neutral-800 block">
                  Metode Pembayaran (Pisahkan dengan Koma)
                </label>
                <input
                  type="text"
                  value={paymentMethodsInput}
                  onChange={(e) => handlePaymentMethodsChange(e.target.value)}
                  placeholder="BSI (Bank Syariah Indonesia), GoPay, ShopeePay"
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs bg-[#FAF9F6] focus:bg-white focus:outline-primary"
                />
                <p className="text-[11px] text-neutral-500">
                  Tampil di Panduan Pemesanan, Laci Detail Produk, dan Footer situs.
                </p>

                {/* Live Preview Pills */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {parsedPaymentPreview.length > 0 ? (
                    parsedPaymentPreview.map((method, i) => (
                      <span
                        key={`${method}-${i}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF9F6] border border-[#D1CDC7] text-[11px] font-semibold text-neutral-800"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span>{method}</span>
                      </span>
                    ))
                  ) : (
                    <span className="text-[11px] text-neutral-400 italic">
                      Belum ada metode pembayaran — akan menggunakan default saat disimpan.
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 3 Steps Cards */}
          <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <div>
                <h2 className="text-sm font-bold text-neutral-900">
                  3 Langkah Pemesanan ({langBadge})
                </h2>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Sesuaikan jadwal PO, alur konfirmasi WhatsApp, dan hari pengiriman mingguan.
                </p>
              </div>
            </div>

            {/* Step 1 */}
            <div className="p-4 bg-[#FAF9F6] border border-[#E5E2DC] rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold text-xs tracking-wider">
                <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">
                  1
                </span>
                <span>LANGKAH 01</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-neutral-700 block mb-1">
                    Judul Langkah ({langBadge})
                  </label>
                  <input
                    type="text"
                    value={content.howToOrder.step1Title[editLang]}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        howToOrder: {
                          ...prev.howToOrder,
                          step1Title: {
                            ...prev.howToOrder.step1Title,
                            [editLang]: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 bg-white border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-neutral-700 block mb-1">
                    Deskripsi Instruksi ({langBadge})
                  </label>
                  <textarea
                    rows={2}
                    value={content.howToOrder.step1Desc[editLang]}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        howToOrder: {
                          ...prev.howToOrder,
                          step1Desc: {
                            ...prev.howToOrder.step1Desc,
                            [editLang]: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 bg-white border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  />
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-4 bg-[#FAF9F6] border border-[#E5E2DC] rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold text-xs tracking-wider">
                <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">
                  2
                </span>
                <span>LANGKAH 02</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-neutral-700 block mb-1">
                    Judul Langkah ({langBadge})
                  </label>
                  <input
                    type="text"
                    value={content.howToOrder.step2Title[editLang]}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        howToOrder: {
                          ...prev.howToOrder,
                          step2Title: {
                            ...prev.howToOrder.step2Title,
                            [editLang]: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 bg-white border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-neutral-700 block mb-1">
                    Deskripsi Instruksi ({langBadge})
                  </label>
                  <textarea
                    rows={2}
                    value={content.howToOrder.step2Desc[editLang]}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        howToOrder: {
                          ...prev.howToOrder,
                          step2Desc: {
                            ...prev.howToOrder.step2Desc,
                            [editLang]: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 bg-white border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  />
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-4 bg-[#FAF9F6] border border-[#E5E2DC] rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold text-xs tracking-wider">
                <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">
                  3
                </span>
                <span>LANGKAH 03</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-neutral-700 block mb-1">
                    Judul Langkah ({langBadge})
                  </label>
                  <input
                    type="text"
                    value={content.howToOrder.step3Title[editLang]}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        howToOrder: {
                          ...prev.howToOrder,
                          step3Title: {
                            ...prev.howToOrder.step3Title,
                            [editLang]: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 bg-white border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-neutral-700 block mb-1">
                    Deskripsi Instruksi ({langBadge})
                  </label>
                  <textarea
                    rows={2}
                    value={content.howToOrder.step3Desc[editLang]}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        howToOrder: {
                          ...prev.howToOrder,
                          step3Desc: {
                            ...prev.howToOrder.step3Desc,
                            [editLang]: e.target.value,
                          },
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

      {/* TAB 3: CUSTOM CAKE */}
      {activeTab === "customCake" && (
        <div className="space-y-6">
          {/* Enable Toggle + Section Copy */}
          <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-[#FAF9F6] border border-[#E5E2DC] rounded-xl">
              <div>
                <span className="text-xs font-bold text-neutral-900 block">
                  Tampilkan Seksi Custom Cake di Halaman Utama
                </span>
                <span className="text-[11px] text-neutral-500">
                  Matikan sementara jika kuota Custom Cake sedang penuh atau tidak menerima pesanan khusus.
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                <input
                  type="checkbox"
                  checked={content.customCake.enabled}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      customCake: {
                        ...prev.customCake,
                        enabled: e.target.checked,
                      },
                    }))
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <h2 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                <span>🎂</span>
                <span>Teks Pengantar Seksi Custom Cake</span>
              </h2>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                Mode: {editLang === "id" ? "Bahasa Indonesia" : "English"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Badge / Tag ({langBadge})
                </label>
                <input
                  type="text"
                  value={content.customCake.tag[editLang]}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      customCake: {
                        ...prev.customCake,
                        tag: {
                          ...prev.customCake.tag,
                          [editLang]: e.target.value,
                        },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Judul Seksi ({langBadge})
                </label>
                <input
                  type="text"
                  value={content.customCake.title[editLang]}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      customCake: {
                        ...prev.customCake,
                        title: {
                          ...prev.customCake.title,
                          [editLang]: e.target.value,
                        },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-neutral-800 block mb-1">
                Subjudul / Deskripsi Singkat ({langBadge})
              </label>
              <textarea
                rows={2}
                value={content.customCake.subtitle[editLang]}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    customCake: {
                      ...prev.customCake,
                      subtitle: {
                        ...prev.customCake.subtitle,
                        [editLang]: e.target.value,
                      },
                    },
                  }))
                }
                className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Catatan Pemesanan / H-3 Note ({langBadge})
                </label>
                <input
                  type="text"
                  value={content.customCake.note[editLang]}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      customCake: {
                        ...prev.customCake,
                        note: {
                          ...prev.customCake.note,
                          [editLang]: e.target.value,
                        },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-neutral-800 block mb-1">
                  Label Tombol CTA ({langBadge})
                </label>
                <input
                  type="text"
                  value={content.customCake.cta[editLang]}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      customCake: {
                        ...prev.customCake,
                        cta: {
                          ...prev.customCake.cta,
                          [editLang]: e.target.value,
                        },
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                />
              </div>
            </div>
          </div>

          {/* Custom Cake Cards CRUD */}
          <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-100 pb-4">
              <div>
                <h2 className="text-sm font-bold text-neutral-900">
                  Daftar Kartu Custom Cake ({content.customCake.items.length})
                </h2>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Tambah, ubah foto, ukuran, badge, atau hapus pilihan Custom Cake yang tampil di halaman depan.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddCustomCakeItem}
                className="self-start sm:self-auto bg-primary hover:bg-primary/90 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>+</span>
                <span>Tambah Kartu Custom Cake</span>
              </button>
            </div>

            {content.customCake.items.length === 0 ? (
              <div className="p-8 bg-[#FAF9F6] border border-dashed border-[#D1CDC7] rounded-xl text-center text-xs text-neutral-500">
                Belum ada kartu Custom Cake. Klik <strong>+ Tambah Kartu Custom Cake</strong> di atas.
              </div>
            ) : (
              <div className="space-y-4">
                {content.customCake.items.map((item, idx) => {
                  const uploadId = `customCake-${item.id}-${idx}`;
                  return (
                    <div
                      key={item.id || idx}
                      className="p-4 sm:p-5 bg-[#FAF9F6] border border-[#E5E2DC] rounded-xl space-y-4"
                    >
                      <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-2.5">
                        <span className="text-xs font-bold text-primary uppercase tracking-wider">
                          Kartu Custom Cake #{idx + 1} · {langBadge}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveCustomCakeItem(idx)}
                          className="text-xs font-semibold text-red-600 hover:bg-red-50 px-2.5 py-1 rounded-md transition-colors cursor-pointer"
                        >
                          Hapus
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                        {/* Photo column */}
                        <div className="md:col-span-4 space-y-2.5">
                          <div className="relative w-full h-40 rounded-lg overflow-hidden border border-[#D1CDC7] bg-white">
                            {item.imageUrl ? (
                              <Image
                                src={item.imageUrl}
                                alt={item.name[editLang] || "Custom Cake"}
                                fill
                                unoptimized={item.imageUrl.startsWith("http")}
                                className="object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[11px] text-neutral-400">
                                Belum ada foto
                              </div>
                            )}
                          </div>

                          <label className="block w-full">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                uploadImage(
                                  file,
                                  uploadId,
                                  (url) =>
                                    handleUpdateCustomCakeItem(idx, (cur) => ({
                                      ...cur,
                                      imageUrl: url,
                                    })),
                                  "Foto Custom Cake berhasil diunggah! Jangan lupa klik Simpan."
                                );
                              }}
                              disabled={uploadingKey === uploadId}
                              className="hidden"
                            />
                            <div className="w-full py-2 px-3 bg-primary hover:bg-primary/90 text-white rounded-lg text-[11px] font-semibold cursor-pointer text-center transition-all flex items-center justify-center gap-1.5">
                              {uploadingKey === uploadId ? (
                                <>
                                  <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                  <span>Mengunggah...</span>
                                </>
                              ) : (
                                <>
                                  <span>📷</span>
                                  <span>Ganti Foto</span>
                                </>
                              )}
                            </div>
                          </label>

                          <input
                            type="text"
                            value={item.imageUrl}
                            onChange={(e) =>
                              handleUpdateCustomCakeItem(idx, (cur) => ({
                                ...cur,
                                imageUrl: e.target.value,
                              }))
                            }
                            placeholder="URL Foto (/images/... atau https://...)"
                            className="w-full px-2.5 py-1.5 bg-white border border-[#D1CDC7] rounded-md text-[11px] focus:outline-primary"
                          />
                        </div>

                        {/* Fields column */}
                        <div className="md:col-span-8 space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="sm:col-span-2">
                              <label className="text-[11px] font-semibold text-neutral-700 block mb-1">
                                Nama Kue ({langBadge})
                              </label>
                              <input
                                type="text"
                                value={item.name[editLang]}
                                onChange={(e) =>
                                  handleUpdateCustomCakeItem(idx, (cur) => ({
                                    ...cur,
                                    name: {
                                      ...cur.name,
                                      [editLang]: e.target.value,
                                    },
                                  }))
                                }
                                placeholder="misal: Basque Strawberry Cheesecake"
                                className="w-full px-3 py-2 bg-white border border-[#D1CDC7] rounded-lg text-xs focus:outline-primary"
                              />
                            </div>

                            <div>
                              <label className="text-[11px] font-semibold text-neutral-700 block mb-1">
                                Ukuran (Size)
                              </label>
                              <input
                                type="text"
                                value={item.size}
                                onChange={(e) =>
                                  handleUpdateCustomCakeItem(idx, (cur) => ({
                                    ...cur,
                                    size: e.target.value,
                                  }))
                                }
                                placeholder="misal: D12 cm"
                                className="w-full px-3 py-2 bg-white border border-[#D1CDC7] rounded-lg text-xs focus:outline-primary"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="text-[11px] font-semibold text-neutral-700 block mb-1">
                              Badge Label ({langBadge})
                            </label>
                            <input
                              type="text"
                              value={item.badge[editLang]}
                              onChange={(e) =>
                                handleUpdateCustomCakeItem(idx, (cur) => ({
                                  ...cur,
                                  badge: {
                                    ...cur.badge,
                                    [editLang]: e.target.value,
                                  },
                                }))
                              }
                              placeholder="misal: Favorit Ulang Tahun / Birthday Favorite"
                              className="w-full px-3 py-2 bg-white border border-[#D1CDC7] rounded-lg text-xs focus:outline-primary"
                            />
                          </div>

                          <div>
                            <label className="text-[11px] font-semibold text-neutral-700 block mb-1">
                              Deskripsi Kartu ({langBadge})
                            </label>
                            <textarea
                              rows={3}
                              value={item.desc[editLang]}
                              onChange={(e) =>
                                handleUpdateCustomCakeItem(idx, (cur) => ({
                                  ...cur,
                                  desc: {
                                    ...cur.desc,
                                    [editLang]: e.target.value,
                                  },
                                }))
                              }
                              className="w-full px-3 py-2 bg-white border border-[#D1CDC7] rounded-lg text-xs focus:outline-primary leading-relaxed"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: CERITA BRAND (/about) */}
      {activeTab === "atelier" && (
        <div className="space-y-6">
          {/* Card 1: Studio Photo & Manifesto Hero */}
          <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <div>
                <h2 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                  <span>🏛️</span>
                  <span>Bagian 1: Foto Studio &amp; Manifesto Pembuka</span>
                </h2>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Tampil di bagian paling atas halaman Cerita Kami (/about).
                </p>
              </div>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                Mode: {editLang === "id" ? "Bahasa Indonesia" : "English"}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Studio Photo Preview & Uploader */}
              <div className="lg:col-span-5 flex flex-col items-center text-center p-4 bg-[#FAF9F6] rounded-xl border border-[#E5E2DC]">
                <span className="text-xs font-bold text-neutral-800 mb-1 block">
                  Foto Studio Utama
                </span>
                <span className="text-[11px] text-neutral-500 mb-3 block">
                  Format landscape (rasio 16:9 / 16:10)
                </span>

                <div className="relative w-full h-44 rounded-xl overflow-hidden border border-[#D1CDC7] bg-white shadow-xs mb-3">
                  <Image
                    src={content.about.heroImage || "/images/about_hero.jpg"}
                    alt={content.about.heroImageAlt || "Studio Atmosphere"}
                    fill
                    unoptimized={(content.about.heroImage || "").startsWith(
                      "http"
                    )}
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
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        uploadImage(
                          file,
                          "aboutHero",
                          (url) =>
                            setContent((prev) => ({
                              ...prev,
                              about: { ...prev.about, heroImage: url },
                            })),
                          "Foto Studio berhasil diunggah! Jangan lupa klik Simpan."
                        );
                      }}
                      disabled={uploadingKey === "aboutHero"}
                      className="hidden"
                    />
                    <div className="w-full py-2 px-3 bg-primary hover:bg-primary/90 text-white rounded-lg text-xs font-semibold cursor-pointer text-center transition-all flex items-center justify-center gap-1.5 shadow-xs">
                      {uploadingKey === "aboutHero" ? (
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
                    value={content.about.heroImage}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        about: { ...prev.about, heroImage: e.target.value },
                      }))
                    }
                    placeholder="/images/about_hero.jpg"
                    className="w-full px-2.5 py-1.5 border border-[#D1CDC7] rounded-lg text-[11px] bg-white focus:outline-primary"
                  />
                </div>
              </div>

              {/* Right Column: Tagline, Title & Lead */}
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-neutral-800 block mb-1">
                    Badge Seksi ({langBadge})
                  </label>
                  <input
                    type="text"
                    value={content.about.tag[editLang]}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          tag: {
                            ...prev.about.tag,
                            [editLang]: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-800 block mb-1">
                    Judul Besar Manifesto ({langBadge})
                  </label>
                  <input
                    type="text"
                    value={content.about.title[editLang]}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          title: {
                            ...prev.about.title,
                            [editLang]: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-800 block mb-1">
                    Paragraf Pembuka / Lead ({langBadge})
                  </label>
                  <textarea
                    rows={4}
                    value={content.about.lead[editLang]}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          lead: {
                            ...prev.about.lead,
                            [editLang]: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary leading-relaxed"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Philosophy Quote, Brand Origin Story & Foto Bahan Baku */}
          <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 shadow-xs space-y-5">
            <div className="border-b border-neutral-100 pb-3">
              <h2 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                <span>📜</span>
                <span>
                  Bagian 2: Foto Bahan Baku, Kutipan Filosofi &amp; Kisah Dapur ({langBadge})
                </span>
              </h2>
              <p className="text-xs text-neutral-500 mt-0.5">
                Foto bahan halal pilihan, kutipan bergaris biru kobalt, serta cerita perjalanan Ate Cake Delights.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Foto Bahan Baku */}
              <div className="lg:col-span-5 flex flex-col items-center text-center p-4 bg-[#FAF9F6] rounded-xl border border-[#E5E2DC]">
                <span className="text-xs font-bold text-neutral-800 mb-1 block">
                  Foto Bahan Baku
                </span>
                <span className="text-[11px] text-neutral-500 mb-3 block">
                  Tampil di seksi Bahan Halal &amp; Filosofi (/about)
                </span>

                <div className="relative w-full h-44 rounded-xl overflow-hidden border border-[#D1CDC7] bg-white shadow-xs mb-3">
                  <Image
                    src={
                      content.about.ingredientsImage ||
                      "/images/about_ingredients.jpg"
                    }
                    alt="Foto Bahan Baku Halal"
                    fill
                    unoptimized={(
                      content.about.ingredientsImage || ""
                    ).startsWith("http")}
                    className="object-cover"
                  />
                </div>

                <div className="w-full space-y-2">
                  <label className="block w-full">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        uploadImage(
                          file,
                          "aboutIngredients",
                          (url) =>
                            setContent((prev) => ({
                              ...prev,
                              about: { ...prev.about, ingredientsImage: url },
                            })),
                          "Foto Bahan Baku berhasil diunggah! Jangan lupa klik Simpan."
                        );
                      }}
                      disabled={uploadingKey === "aboutIngredients"}
                      className="hidden"
                    />
                    <div className="w-full py-2 px-3 bg-primary hover:bg-primary/90 text-white rounded-lg text-xs font-semibold cursor-pointer text-center transition-all flex items-center justify-center gap-1.5 shadow-xs">
                      {uploadingKey === "aboutIngredients" ? (
                        <>
                          <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Mengunggah...</span>
                        </>
                      ) : (
                        <>
                          <span>📷</span>
                          <span>Unggah Foto Bahan Baku</span>
                        </>
                      )}
                    </div>
                  </label>

                  <input
                    type="text"
                    value={content.about.ingredientsImage}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          ingredientsImage: e.target.value,
                        },
                      }))
                    }
                    placeholder="/images/about_ingredients.jpg"
                    className="w-full px-2.5 py-1.5 border border-[#D1CDC7] rounded-lg text-[11px] bg-white focus:outline-primary"
                  />
                </div>
              </div>

              {/* Quote & Origin Text */}
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-neutral-800 block mb-1">
                    Kutipan Besar Puitis ({langBadge})
                  </label>
                  <textarea
                    rows={2}
                    value={content.about.quote[editLang]}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          quote: {
                            ...prev.about.quote,
                            [editLang]: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary italic text-primary font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-800 block mb-1">
                    Judul Kisah Dapur ({langBadge})
                  </label>
                  <input
                    type="text"
                    value={content.about.originTitle[editLang]}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          originTitle: {
                            ...prev.about.originTitle,
                            [editLang]: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-neutral-800 block mb-1">
                      Kisah Paragraf 1 ({langBadge})
                    </label>
                    <textarea
                      rows={4}
                      value={content.about.originText1[editLang]}
                      onChange={(e) =>
                        setContent((prev) => ({
                          ...prev,
                          about: {
                            ...prev.about,
                            originText1: {
                              ...prev.about.originText1,
                              [editLang]: e.target.value,
                            },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary leading-relaxed"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-neutral-800 block mb-1">
                      Kisah Paragraf 2 ({langBadge})
                    </label>
                    <textarea
                      rows={4}
                      value={content.about.originText2[editLang]}
                      onChange={(e) =>
                        setContent((prev) => ({
                          ...prev,
                          about: {
                            ...prev.about,
                            originText2: {
                              ...prev.about.originText2,
                              [editLang]: e.target.value,
                            },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary leading-relaxed"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Hampers & Gifting Note + Foto Hampers */}
          <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 shadow-xs space-y-5">
            <div className="border-b border-neutral-100 pb-3">
              <h2 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                <span>🎁</span>
                <span>
                  Bagian 3: Foto &amp; Pesan Kemasan Hampers / Custom Cake ({langBadge})
                </span>
              </h2>
              <p className="text-xs text-neutral-500 mt-0.5">
                Foto dan penjelasan mengenai kemasan hampers eksklusif &amp; Custom Cake.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Foto Hampers & Custom Cake */}
              <div className="lg:col-span-5 flex flex-col items-center text-center p-4 bg-[#FAF9F6] rounded-xl border border-[#E5E2DC]">
                <span className="text-xs font-bold text-neutral-800 mb-1 block">
                  Foto Hampers &amp; Custom Cake
                </span>
                <span className="text-[11px] text-neutral-500 mb-3 block">
                  Tampil di seksi Bingkisan &amp; Custom Cake (/about)
                </span>

                <div className="relative w-full h-44 rounded-xl overflow-hidden border border-[#D1CDC7] bg-white shadow-xs mb-3">
                  <Image
                    src={
                      content.about.hampersImage || "/images/about_hampers.jpg"
                    }
                    alt="Foto Hampers & Custom Cake"
                    fill
                    unoptimized={(content.about.hampersImage || "").startsWith(
                      "http"
                    )}
                    className="object-cover"
                  />
                </div>

                <div className="w-full space-y-2">
                  <label className="block w-full">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        uploadImage(
                          file,
                          "aboutHampers",
                          (url) =>
                            setContent((prev) => ({
                              ...prev,
                              about: { ...prev.about, hampersImage: url },
                            })),
                          "Foto Hampers & Custom Cake berhasil diunggah! Jangan lupa klik Simpan."
                        );
                      }}
                      disabled={uploadingKey === "aboutHampers"}
                      className="hidden"
                    />
                    <div className="w-full py-2 px-3 bg-primary hover:bg-primary/90 text-white rounded-lg text-xs font-semibold cursor-pointer text-center transition-all flex items-center justify-center gap-1.5 shadow-xs">
                      {uploadingKey === "aboutHampers" ? (
                        <>
                          <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Mengunggah...</span>
                        </>
                      ) : (
                        <>
                          <span>📷</span>
                          <span>Unggah Foto Hampers</span>
                        </>
                      )}
                    </div>
                  </label>

                  <input
                    type="text"
                    value={content.about.hampersImage}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        about: { ...prev.about, hampersImage: e.target.value },
                      }))
                    }
                    placeholder="/images/about_hampers.jpg"
                    className="w-full px-2.5 py-1.5 border border-[#D1CDC7] rounded-lg text-[11px] bg-white focus:outline-primary"
                  />
                </div>
              </div>

              {/* Hampers Copy */}
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-neutral-800 block mb-1">
                    Judul Seksi Hadiah / Hampers ({langBadge})
                  </label>
                  <input
                    type="text"
                    value={content.about.hampersTitle[editLang]}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          hampersTitle: {
                            ...prev.about.hampersTitle,
                            [editLang]: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-800 block mb-1">
                    Deskripsi Kemasan &amp; Pengalaman Hadiah ({langBadge})
                  </label>
                  <textarea
                    rows={4}
                    value={content.about.hampersDesc[editLang]}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          hampersDesc: {
                            ...prev.about.hampersDesc,
                            [editLang]: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3 py-2 border border-[#E5E2DC] rounded-lg text-xs focus:outline-primary leading-relaxed"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
