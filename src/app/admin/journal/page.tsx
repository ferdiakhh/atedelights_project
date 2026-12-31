"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { DBJournalItem } from "@/lib/dataStore";

export default function AdminJournalPage() {
  const [items, setItems] = useState<DBJournalItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<DBJournalItem | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const [formData, setFormData] = useState<{
    imageUrl: string;
    imageAlt: string;
    caption: string;
    displayOrder: number;
  }>({
    imageUrl: "",
    imageAlt: "",
    caption: "",
    displayOrder: 1,
  });

  async function loadJournal() {
    setLoading(true);
    try {
      const res = await fetch("/api/journal");
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        const sorted = [...data.data].sort(
          (a: DBJournalItem, b: DBJournalItem) =>
            (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
        );
        setItems(sorted);
      }
    } catch (err) {
      console.error("Gagal memuat Visual Journal:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;
    async function fetchInitialJournal() {
      try {
        const res = await fetch("/api/journal");
        const data = await res.json();
        if (!cancelled && data.success && Array.isArray(data.data)) {
          const sorted = [...data.data].sort(
            (a: DBJournalItem, b: DBJournalItem) =>
              (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
          );
          setItems(sorted);
        }
      } catch (err) {
        console.error("Gagal memuat Visual Journal:", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void fetchInitialJournal();
    return () => {
      cancelled = true;
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  const handleOpenAdd = () => {
    setEditingItem(null);
    const maxOrder = items.reduce(
      (max, item) => Math.max(max, item.displayOrder || 0),
      0
    );
    setFormData({
      imageUrl: "",
      imageAlt: "",
      caption: "",
      displayOrder: maxOrder + 1,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: DBJournalItem) => {
    setEditingItem(item);
    setFormData({
      imageUrl: item.imageUrl || "",
      imageAlt: item.imageAlt || "",
      caption: item.caption || "",
      displayOrder: item.displayOrder ?? 1,
    });
    setIsModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    const body = new FormData();
    body.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body,
      });
      const data = await res.json();
      if (data.success && data.url) {
        setFormData((prev) => ({
          ...prev,
          imageUrl: data.url,
          imageAlt: prev.imageAlt || file.name.replace(/\.[^.]+$/, ""),
        }));
        showToast("Foto journal berhasil diunggah!");
      } else {
        alert(data.message || "Gagal mengunggah foto.");
      }
    } catch {
      alert("Terjadi kesalahan saat mengunggah foto.");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.imageUrl.trim()) {
      alert("Foto atau URL gambar wajib diisi.");
      return;
    }

    setSaving(true);
    const payload = {
      imageUrl: formData.imageUrl.trim(),
      imageAlt:
        formData.imageAlt.trim() ||
        formData.caption.trim() ||
        "Ate Cake Delights Visual Journal",
      caption: formData.caption.trim(),
      displayOrder: Number(formData.displayOrder) || 1,
    };

    try {
      const res = editingItem
        ? await fetch(`/api/journal/${editingItem.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/journal", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });

      const data = await res.json();
      if (res.ok && data.success) {
        showToast(
          editingItem
            ? "Foto Visual Journal berhasil diperbarui!"
            : "Foto baru berhasil ditambahkan ke Visual Journal!"
        );
        setIsModalOpen(false);
        loadJournal();
      } else {
        alert(data.message || "Gagal menyimpan foto journal.");
      }
    } catch {
      alert("Terjadi kesalahan saat menyimpan data.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: DBJournalItem) => {
    const label = item.caption || item.imageAlt || `#${item.displayOrder}`;
    if (!confirm(`Hapus foto Visual Journal "${label}"?`)) return;

    try {
      const res = await fetch(`/api/journal/${item.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setItems((prev) => prev.filter((i) => i.id !== item.id));
        showToast("Foto Visual Journal berhasil dihapus.");
      } else {
        const data = await res.json().catch(() => ({}));
        alert(data.message || "Gagal menghapus foto journal.");
      }
    } catch {
      alert("Terjadi kesalahan saat menghapus foto.");
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-neutral-900 text-white px-5 py-3 rounded-lg shadow-xl text-xs flex items-center gap-2 border border-neutral-700 animate-fade-in">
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
            Visual Journal
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Kelola galeri foto suasana dapur, tekstur kue, dan momen baking untuk seksi Visual Journal di halaman utama.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="bg-primary hover:bg-primary/90 text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-all cursor-pointer flex items-center gap-2"
        >
          <span>+</span>
          <span>Tambah Foto Journal</span>
        </button>
      </div>

      {/* Info Bar */}
      <div className="bg-[#FAF9F6] border border-[#E5E2DC] rounded-xl p-4 text-xs text-neutral-700 flex items-start gap-3">
        <span className="text-base">📸</span>
        <div>
          <span className="font-bold text-neutral-900 block mb-0.5">
            Tips Kurasi Galeri Visual Journal:
          </span>
          <span>
            Gunakan foto beresolusi baik dengan pencahayaan hangat. Atur <strong>Urutan Tampil</strong> (angka kecil tampil lebih awal) agar komposisi grid terlihat harmonis di halaman depan.
          </span>
        </div>
      </div>

      {/* Journal Grid */}
      {loading ? (
        <div className="bg-white border border-[#E5E2DC] rounded-xl p-12 text-center text-xs text-neutral-400">
          Memuat galeri Visual Journal...
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white border border-[#E5E2DC] rounded-xl p-12 text-center space-y-3">
          <p className="text-xs text-neutral-500">
            Belum ada foto di Visual Journal.
          </p>
          <button
            onClick={handleOpenAdd}
            className="bg-primary hover:bg-primary/90 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-all cursor-pointer"
          >
            + Tambah Foto Pertama
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#E5E2DC] rounded-xl overflow-hidden shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                {/* Image Preview */}
                <div className="relative h-56 bg-[#FAF9F6] overflow-hidden">
                  {item.imageUrl ? (
                    <Image
                      src={item.imageUrl}
                      alt={item.imageAlt || "Visual Journal"}
                      fill
                      unoptimized={item.imageUrl.startsWith("http")}
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-neutral-400">
                      Belum ada foto
                    </div>
                  )}

                  {/* Display Order Badge */}
                  <div className="absolute top-2.5 left-2.5">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-neutral-900/80 text-white backdrop-blur-xs">
                      Urutan #{item.displayOrder}
                    </span>
                  </div>
                </div>

                {/* Caption & Alt */}
                <div className="p-4 space-y-1.5">
                  <p className="text-xs font-semibold text-neutral-900 line-clamp-2">
                    {item.caption ? (
                      item.caption
                    ) : (
                      <span className="text-neutral-400 italic font-normal">
                        Tanpa caption
                      </span>
                    )}
                  </p>
                  {item.imageAlt && (
                    <p className="text-[11px] text-neutral-500 line-clamp-1">
                      Alt: {item.imageAlt}
                    </p>
                  )}
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-4 py-3 border-t border-neutral-100 flex items-center justify-between bg-[#FAF9F6]/60">
                <span className="text-[11px] text-neutral-400 font-medium">
                  Order: {item.displayOrder}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEdit(item)}
                    className="text-xs font-semibold px-3 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 rounded-md transition-colors cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item)}
                    className="text-xs font-semibold px-2.5 py-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl border border-[#E5E2DC] max-w-lg w-full max-h-[90vh] flex flex-col my-auto overflow-hidden animate-fade-in">
            {/* Modal Header */}
            <div className="p-5 border-b border-[#E5E2DC] flex items-center justify-between bg-[#FAF9F6]">
              <h2
                className="text-lg font-serif font-bold text-neutral-900"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {editingItem ? "Edit Foto Visual Journal" : "Tambah Foto Visual Journal"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-neutral-400 hover:text-neutral-800 text-xl font-bold cursor-pointer"
              >
                &times;
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-5">
              {/* Photo Preview & Upload */}
              <div className="space-y-3">
                <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider">
                  Foto Journal *
                </label>

                <div className="relative w-full h-48 rounded-xl overflow-hidden bg-[#FAF9F6] border border-[#D1CDC7] flex items-center justify-center">
                  {formData.imageUrl ? (
                    <Image
                      src={formData.imageUrl}
                      alt={formData.imageAlt || "Preview"}
                      fill
                      unoptimized={formData.imageUrl.startsWith("http")}
                      className="object-cover"
                    />
                  ) : (
                    <span className="text-xs text-neutral-400">
                      Pratinjau foto akan tampil di sini
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={uploadingImage}
                    className="block w-full text-xs text-neutral-600 file:mr-3 file:py-2 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-white hover:file:bg-primary/90 cursor-pointer"
                  />
                  {uploadingImage && (
                    <p className="text-[11px] text-primary font-medium animate-pulse">
                      Mengunggah foto...
                    </p>
                  )}

                  <div>
                    <label className="block text-[11px] text-neutral-500 mb-1">
                      Atau tempel URL foto langsung:
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="/images/products/slice-cheesecake.jpg atau https://..."
                      value={formData.imageUrl}
                      onChange={(e) =>
                        setFormData({ ...formData, imageUrl: e.target.value })
                      }
                      className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>
              </div>

              {/* Caption */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                  Caption Foto
                </label>
                <input
                  type="text"
                  placeholder="misal: Freshly baked Basque Cheesecake Batch 4"
                  value={formData.caption}
                  onChange={(e) =>
                    setFormData({ ...formData, caption: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                />
                <p className="text-[11px] text-neutral-500 mt-1">
                  Tampil halus saat kursor mengarah ke foto di halaman utama.
                </p>
              </div>

              {/* Image Alt & Display Order */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Deskripsi Alt (SEO)
                  </label>
                  <input
                    type="text"
                    placeholder="misal: Potongan Basque Cheesecake karamel"
                    value={formData.imageAlt}
                    onChange={(e) =>
                      setFormData({ ...formData, imageAlt: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Urutan Tampil
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={formData.displayOrder}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        displayOrder: Math.max(1, Number(e.target.value) || 1),
                      })
                    }
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                  />
                </div>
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
                  disabled={saving || uploadingImage}
                  className="px-5 py-2 bg-primary hover:bg-primary/90 text-white text-xs font-semibold rounded-lg shadow-sm transition-all cursor-pointer disabled:opacity-50"
                >
                  {saving ? "Menyimpan..." : "Simpan Foto"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
