"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { DBTestimonial } from "@/lib/dataStore";

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<DBTestimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTesti, setEditingTesti] = useState<DBTestimonial | null>(null);
  const [uploadingProductImg, setUploadingProductImg] = useState(false);
  const [uploadingChatImg, setUploadingChatImg] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const [formData, setFormData] = useState<Partial<DBTestimonial>>({
    location: { en: "VERIFIED ORDER · SOUTH JAKARTA", id: "PESANAN TERVERIFIKASI · JAKARTA SELATAN" },
    imageUrl: "",
    imageAlt: "Foto unboxing kue pelanggan",
    chatImageUrl: "",
    chatImageAlt: "Screenshot chat WhatsApp testimoni",
    customerReview: { en: "", id: "" },
    conciergeReply: { en: "", id: "" },
    orderDetails: { en: "", id: "" },
    isPublished: true,
    displayOrder: 1,
  });

  useEffect(() => {
    loadTestimonials();
  }, []);

  async function loadTestimonials() {
    setLoading(true);
    try {
      const res = await fetch("/api/testimonials");
      const data = await res.json();
      if (data.success) {
        setTestimonials(data.data);
      }
    } catch (err) {
      console.error("Gagal memuat ulasan:", err);
    } finally {
      setLoading(false);
    }
  }

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  const handleOpenAdd = () => {
    setEditingTesti(null);
    setFormData({
      location: {
        en: "VERIFIED ORDER · SOUTH JAKARTA",
        id: "PESANAN TERVERIFIKASI · JAKARTA SELATAN",
      },
      imageUrl: "",
      imageAlt: "Foto unboxing kue pelanggan",
      chatImageUrl: "/images/chat_testi.jpg",
      chatImageAlt: "Screenshot chat WhatsApp testimoni",
      customerReview: {
        en: "The texture is incredible, so creamy and fragrant!",
        id: "Min, kuenya enak banget! Wangi dan beneran lumer di lidah.",
      },
      conciergeReply: {
        en: "Thank you for trusting Ate Cake Delights!",
        id: "Terima kasih banyak atas pesanannya Kak!",
      },
      orderDetails: {
        en: "Ordered: 1x Basque Cheesecake (Whole 16cm) · Instant Chilled Courier",
        id: "Pesanan: 1x Basque Cheesecake (Whole 16cm) · Kurir Instan Berpendingin",
      },
      isPublished: true,
      displayOrder: testimonials.length + 1,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (t: DBTestimonial) => {
    setEditingTesti(t);
    setFormData({
      ...t,
      location: { ...t.location },
      customerReview: { ...t.customerReview },
      conciergeReply: { ...t.conciergeReply },
      orderDetails: { ...t.orderDetails },
    });
    setIsModalOpen(true);
  };

  const handleTogglePublish = async (testi: DBTestimonial) => {
    const newStatus = !testi.isPublished;
    setTestimonials((prev) =>
      prev.map((t) => (t.id === testi.id ? { ...t, isPublished: newStatus } : t))
    );

    try {
      await fetch(`/api/testimonials/${testi.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: newStatus }),
      });
      showToast(
        `Ulasan ${testi.location.id}: ${newStatus ? "Ditampilkan di Web" : "Disembunyikan"}`
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (testi: DBTestimonial) => {
    if (!confirm(`Hapus ulasan dari "${testi.location.id}"?`)) return;

    try {
      const res = await fetch(`/api/testimonials/${testi.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setTestimonials((prev) => prev.filter((t) => t.id !== testi.id));
        showToast("Ulasan berhasil dihapus.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "imageUrl" | "chatImageUrl"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (field === "imageUrl") setUploadingProductImg(true);
    else setUploadingChatImg(true);

    const body = new FormData();
    body.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = await res.json();
      if (data.success && data.url) {
        setFormData((prev) => ({ ...prev, [field]: data.url }));
        showToast("Foto berhasil diunggah!");
      } else {
        alert(data.message || "Gagal mengunggah foto.");
      }
    } catch {
      alert("Terjadi kesalahan saat mengunggah foto.");
    } finally {
      if (field === "imageUrl") setUploadingProductImg(false);
      else setUploadingChatImg(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload: Partial<DBTestimonial> = {
      ...formData,
      location: {
        id: formData.location?.id?.trim() || "",
        en: formData.location?.en?.trim() || formData.location?.id?.trim() || "",
      },
      customerReview: {
        id: formData.customerReview?.id?.trim() || "",
        en:
          formData.customerReview?.en?.trim() ||
          formData.customerReview?.id?.trim() ||
          "",
      },
      orderDetails: {
        id: formData.orderDetails?.id?.trim() || "",
        en:
          formData.orderDetails?.en?.trim() ||
          formData.orderDetails?.id?.trim() ||
          "",
      },
      displayOrder: Number(formData.displayOrder) || 1,
    };

    try {
      let res;
      if (editingTesti) {
        res = await fetch(`/api/testimonials/${editingTesti.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        res = await fetch("/api/testimonials", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      const data = await res.json();
      if (data.success) {
        showToast(
          editingTesti
            ? "Ulasan berhasil diperbarui!"
            : "Ulasan baru berhasil ditambahkan!"
        );
        setIsModalOpen(false);
        loadTestimonials();
      } else {
        alert(data.message || "Gagal menyimpan ulasan.");
      }
    } catch {
      alert("Terjadi kesalahan saat menyimpan data.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-neutral-900 text-white px-5 py-3 rounded-lg shadow-xl text-xs flex items-center gap-2 border border-neutral-700 animate-fade-in">
          <span className="text-emerald-400 font-bold">✓</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header & Guidelines */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1
            className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Ulasan Pelanggan & Chat WhatsApp
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Format dual-foto: 1 Foto produk nyata dari pembeli + 1 Screenshot chat WhatsApp asli.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="bg-primary hover:bg-primary/90 text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-all cursor-pointer flex items-center gap-2"
        >
          <span>+</span>
          <span>Tambah Ulasan Baru</span>
        </button>
      </div>

      {/* Admin Tip Box */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-xs text-emerald-900 flex items-start gap-3">
        <span className="text-base">💡</span>
        <div>
          <span className="font-bold block mb-0.5">Panduan Format Screenshot WhatsApp:</span>
          <span>
            Screenshot chat yang diupload idealnya memiliki rasio <strong>Landscape (16:10 atau 16:9)</strong> agar teks chat percakapan terlihat jelas, tajam, dan tidak terpotong saat tampil di carousel depan.
          </span>
        </div>
      </div>

      {/* Testimonial List Grid */}
      {loading ? (
        <div className="bg-white border border-[#E5E2DC] rounded-xl p-12 text-center text-xs text-neutral-400">
          Memuat ulasan...
        </div>
      ) : testimonials.length === 0 ? (
        <div className="bg-white border border-[#E5E2DC] rounded-xl p-12 text-center text-xs text-neutral-500">
          Belum ada ulasan yang ditambahkan.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testi) => (
            <div
              key={testi.id}
              className="bg-white border border-[#E5E2DC] rounded-xl p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-neutral-100 mb-4">
                  <span className="text-[11px] font-bold text-primary tracking-wider uppercase">
                    {testi.location?.id || testi.location?.en}
                  </span>
                  <button
                    onClick={() => handleTogglePublish(testi)}
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full cursor-pointer transition-colors ${
                      testi.isPublished
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-neutral-100 text-neutral-600"
                    }`}
                  >
                    {testi.isPublished ? "Tampil di Web" : "Disembunyikan"}
                  </button>
                </div>

                {/* Dual Photos Preview */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {/* Photo 1: Product photo */}
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-neutral-400 uppercase font-semibold">
                      1. Foto Pelanggan
                    </span>
                    <div className="h-32 relative rounded-lg overflow-hidden bg-neutral-100 border border-[#D1CDC7]">
                      {testi.imageUrl ? (
                        <Image
                          src={testi.imageUrl}
                          alt="Customer Photo"
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full text-[10px] text-neutral-400">
                          Belum ada foto
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Photo 2: WhatsApp Chat Screenshot */}
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-emerald-600 uppercase font-semibold flex items-center gap-1">
                      <span>●</span>
                      <span>2. Chat WhatsApp</span>
                    </span>
                    <div className="h-32 relative rounded-lg overflow-hidden bg-[#EFEAE2] border border-[#D1CDC7]">
                      {testi.chatImageUrl ? (
                        <Image
                          src={testi.chatImageUrl}
                          alt="Chat Screenshot"
                          fill
                          className="object-contain"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full text-[10px] text-neutral-400">
                          Belum ada chat
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Review Text & Order Info */}
                <div className="space-y-1.5 text-xs">
                  <p className="text-neutral-800 font-medium italic">
                    &ldquo;{testi.customerReview?.id || testi.customerReview?.en}&rdquo;
                  </p>
                  <p className="text-[11px] text-neutral-500">
                    {testi.orderDetails?.id || testi.orderDetails?.en}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between mt-4">
                <span className="text-[11px] text-neutral-400">
                  Urutan Slide: #{testi.displayOrder}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEdit(testi)}
                    className="text-xs font-semibold px-3 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 rounded-md transition-colors cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(testi)}
                    className="text-xs font-semibold px-2 py-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Testimonial Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl border border-[#E5E2DC] max-w-2xl w-full max-h-[90vh] flex flex-col my-auto overflow-hidden animate-fade-in">
            {/* Modal Header */}
            <div className="p-5 border-b border-[#E5E2DC] flex items-center justify-between bg-[#FAF9F6]">
              <h2
                className="text-lg font-serif font-bold text-neutral-900"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {editingTesti ? "Edit Ulasan WhatsApp" : "Tambah Ulasan Baru"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-neutral-400 hover:text-neutral-800 text-xl font-bold cursor-pointer"
              >
                &times;
              </button>
            </div>

            {/* Modal Body / Form */}
            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-5">
              {/* Dual Image Uploads */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-neutral-50 rounded-xl border border-[#E5E2DC]">
                {/* 1. Customer Photo */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider">
                    Foto 1: Produk Pelanggan *
                  </label>
                  <div className="h-32 relative bg-white rounded-lg overflow-hidden border border-[#D1CDC7] flex items-center justify-center">
                    {formData.imageUrl ? (
                      <Image
                        src={formData.imageUrl}
                        alt="Preview"
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <span className="text-[11px] text-neutral-400">Pilih Foto</span>
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUpload(e, "imageUrl")}
                    disabled={uploadingProductImg}
                    className="block w-full text-[11px] text-neutral-600 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-[11px] file:bg-primary file:text-white cursor-pointer"
                  />
                  {uploadingProductImg && (
                    <p className="text-[10px] text-primary animate-pulse">Mengunggah...</p>
                  )}
                </div>

                {/* 2. WhatsApp Chat Screenshot */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-emerald-800 uppercase tracking-wider">
                    Foto 2: Screenshot WA Chat *
                  </label>
                  <div className="h-32 relative bg-[#EFEAE2] rounded-lg overflow-hidden border border-[#D1CDC7] flex items-center justify-center">
                    {formData.chatImageUrl ? (
                      <Image
                        src={formData.chatImageUrl}
                        alt="Chat Preview"
                        fill
                        className="object-contain"
                      />
                    ) : (
                      <span className="text-[11px] text-neutral-400">Pilih Screenshot</span>
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUpload(e, "chatImageUrl")}
                    disabled={uploadingChatImg}
                    className="block w-full text-[11px] text-neutral-600 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-[11px] file:bg-emerald-700 file:text-white cursor-pointer"
                  />
                  {uploadingChatImg && (
                    <p className="text-[10px] text-emerald-700 animate-pulse">Mengunggah...</p>
                  )}
                </div>
              </div>

              {/* Location Tag (ID & EN) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Label Lokasi (Indonesia)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="misal: PESANAN TERVERIFIKASI · JAKARTA SELATAN"
                    value={formData.location?.id || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        location: {
                          en: formData.location?.en || "",
                          id: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Label Lokasi (English)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. VERIFIED ORDER · SOUTH JAKARTA (opsional)"
                    value={formData.location?.en || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        location: {
                          en: e.target.value,
                          id: formData.location?.id || "",
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Review Text Quote (ID & EN) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Teks Ulasan / Pujian (Indonesia) *
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="misal: Min, basque cheesecake-nya beneran melting banget tengahnya!"
                    value={formData.customerReview?.id || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        customerReview: {
                          en: formData.customerReview?.en || "",
                          id: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Customer Review Quote (English)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. The Basque cheesecake center is so velvety and melting! (kosongkan = ikuti ID)"
                    value={formData.customerReview?.en || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        customerReview: {
                          en: e.target.value,
                          id: formData.customerReview?.id || "",
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Order Details & Courier info (ID & EN) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Detail Pesanan & Pengiriman (Indonesia)
                  </label>
                  <input
                    type="text"
                    placeholder="misal: Pesanan: 1x Basque Cheesecake · Kurir Instan"
                    value={formData.orderDetails?.id || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        orderDetails: {
                          en: formData.orderDetails?.en || "",
                          id: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Order Details & Delivery (English)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Ordered: 1x Basque Cheesecake · Instant Courier (kosongkan = ikuti ID)"
                    value={formData.orderDetails?.en || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        orderDetails: {
                          en: e.target.value,
                          id: formData.orderDetails?.id || "",
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Display Order */}
              <div className="max-w-xs">
                <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                  Urutan Slide Carousel
                </label>
                <input
                  type="number"
                  min={1}
                  value={formData.displayOrder ?? 1}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      displayOrder: Math.max(1, Number(e.target.value) || 1),
                    })
                  }
                  className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                />
              </div>

              {/* Status Tampilkan Toggle */}
              <div className="p-3 bg-neutral-50 rounded-lg border border-[#E5E2DC] flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-neutral-900 block">
                    Tampilkan di Carousel Depan
                  </span>
                  <span className="text-[11px] text-neutral-500">
                    Aktifkan untuk memunculkan ulasan ini pada seksi &ldquo;Kata Mereka&rdquo;.
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isPublished ?? true}
                    onChange={(e) =>
                      setFormData({ ...formData, isPublished: e.target.checked })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-[#E5E2DC] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-[#D1CDC7] text-neutral-700 text-xs font-semibold rounded-lg hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving || uploadingProductImg || uploadingChatImg}
                  className="px-5 py-2 bg-primary hover:bg-primary/90 text-white text-xs font-semibold rounded-lg shadow-sm transition-all cursor-pointer disabled:opacity-50"
                >
                  {saving ? "Menyimpan..." : "Simpan Ulasan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
