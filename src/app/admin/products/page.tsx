"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { DBProduct } from "@/lib/dataStore";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<DBProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [visibilityFilter, setVisibilityFilter] = useState<"all" | "active" | "archived">("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<DBProduct | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // Form states
  const [formData, setFormData] = useState<Partial<DBProduct>>({
    name: "",
    price: "",
    imageUrl: "",
    images: [],
    imageAlt: "",
    description: { en: "", id: "" },
    fullDescription: { en: "", id: "" },
    tastingNotes: { en: [], id: [] },
    ingredients: { en: [], id: [] },
    servingGuide: { en: "", id: "" },
    options: [],
    isAvailable: true,
    isVisible: true,
  });

  const [modalLang, setModalLang] = useState<"id" | "en">("id");
  const [tastingNotesInputId, setTastingNotesInputId] = useState("");
  const [tastingNotesInputEn, setTastingNotesInputEn] = useState("");
  const [ingredientsInputId, setIngredientsInputId] = useState("");
  const [ingredientsInputEn, setIngredientsInputEn] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    setLoading(true);
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      if (data.success) {
        setProducts(data.data);
      }
    } catch (err) {
      console.error("Gagal memuat produk:", err);
    } finally {
      setLoading(false);
    }
  }

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setModalLang("id");
    setFormData({
      name: "",
      price: "",
      imageUrl: "",
      imageAlt: "",
      description: { en: "", id: "" },
      fullDescription: { en: "", id: "" },
      tastingNotes: { en: [], id: [] },
      ingredients: { en: [], id: [] },
      servingGuide: { en: "", id: "" },
      options: [
        {
          name: { en: "Standard Portion", id: "Porsi Standar" },
          price: "",
          description: { en: "Freshly baked", id: "Dipanggang segar" },
        },
      ],
      isAvailable: true,
      isVisible: true,
    });
    setTastingNotesInputId("");
    setTastingNotesInputEn("");
    setIngredientsInputId("");
    setIngredientsInputEn("");
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p: DBProduct) => {
    setEditingProduct(p);
    setModalLang("id");
    const existingImages =
      Array.isArray(p.images) && p.images.length > 0
        ? [...p.images]
        : p.imageUrl
        ? [p.imageUrl]
        : [];
    setFormData({
      ...p,
      images: existingImages,
      imageUrl: existingImages[0] || p.imageUrl || "",
      description: { en: p.description?.en || "", id: p.description?.id || "" },
      fullDescription: {
        en: p.fullDescription?.en || "",
        id: p.fullDescription?.id || "",
      },
      tastingNotes: {
        en: [...(p.tastingNotes?.en || [])],
        id: [...(p.tastingNotes?.id || [])],
      },
      ingredients: {
        en: [...(p.ingredients?.en || [])],
        id: [...(p.ingredients?.id || [])],
      },
      servingGuide: {
        en: p.servingGuide?.en || "",
        id: p.servingGuide?.id || "",
      },
      options: p.options
        ? p.options.map((opt) => ({
            ...opt,
            name: { en: opt.name?.en || "", id: opt.name?.id || "" },
            description: {
              en: opt.description?.en || "",
              id: opt.description?.id || "",
            },
          }))
        : [],
      isVisible: p.isVisible ?? true,
    });
    setTastingNotesInputId((p.tastingNotes?.id || []).join(", "));
    setTastingNotesInputEn((p.tastingNotes?.en || []).join(", "));
    setIngredientsInputId((p.ingredients?.id || []).join(", "));
    setIngredientsInputEn((p.ingredients?.en || []).join(", "));
    setIsModalOpen(true);
  };

  const handleToggleVisibility = async (product: DBProduct) => {
    const nextVisible = !(product.isVisible !== false);
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, isVisible: nextVisible } : p))
    );

    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isVisible: nextVisible }),
      });
      if (!res.ok) {
        setProducts((prev) =>
          prev.map((p) => (p.id === product.id ? { ...p, isVisible: !nextVisible } : p))
        );
        showToast(`Gagal mengubah status etalase "${product.name}".`);
        return;
      }
      showToast(
        nextVisible
          ? `"${product.name}" sekarang aktif & tampil di etalase web.`
          : `"${product.name}" diarsipkan & disembunyikan dari etalase web.`
      );
    } catch (err) {
      console.error(err);
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, isVisible: !nextVisible } : p))
      );
      showToast(`Gagal mengubah status etalase "${product.name}".`);
    }
  };

  const handleToggleStock = async (product: DBProduct) => {
    const newStatus = !product.isAvailable;
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, isAvailable: newStatus } : p))
    );

    try {
      await fetch(`/api/products/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isAvailable: newStatus }),
      });
      showToast(
        `${product.name} sekarang: ${newStatus ? "Ready Stock" : "Stok Habis / PO"}`
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (product: DBProduct) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus "${product.name}"?`)) return;

    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== product.id));
        showToast(`Produk "${product.name}" berhasil dihapus.`);
      }
    } catch (err) {
      console.error(err);
    }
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
        setFormData((prev) => {
          const current =
            Array.isArray(prev.images) && prev.images.length > 0
              ? prev.images
              : prev.imageUrl
              ? [prev.imageUrl]
              : [];
          const nextImages = current.includes(data.url)
            ? current
            : [...current, data.url];
          return {
            ...prev,
            imageUrl: nextImages[0] || data.url,
            images: nextImages,
            imageAlt: prev.imageAlt || file.name,
          };
        });
        showToast("Foto berhasil ditambahkan ke galeri produk!");
      } else {
        alert(data.message || "Gagal mengunggah foto.");
      }
    } catch {
      alert("Terjadi kesalahan saat mengunggah foto.");
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  const handleAddOption = () => {
    setFormData((prev) => ({
      ...prev,
      options: [
        ...(prev.options || []),
        {
          name: { en: "Portion Variant", id: "Pilihan Varian Baru" },
          price: prev.price || "IDR 0",
          description: { en: "Freshly packaged", id: "Kemasan higienis" },
        },
      ],
    }));
  };

  const handleUpdateOption = (
    index: number,
    field: "name_id" | "name_en" | "price" | "desc_id" | "desc_en",
    val: string
  ) => {
    setFormData((prev) => {
      const opts = [...(prev.options || [])];
      if (!opts[index]) return prev;
      const currentOpt = opts[index];

      if (field === "name_id") {
        opts[index] = {
          ...currentOpt,
          name: { en: currentOpt.name?.en ?? "", id: val },
        };
      } else if (field === "name_en") {
        opts[index] = {
          ...currentOpt,
          name: { en: val, id: currentOpt.name?.id ?? "" },
        };
      } else if (field === "price") {
        opts[index] = {
          ...currentOpt,
          price: val,
        };
      } else if (field === "desc_id") {
        opts[index] = {
          ...currentOpt,
          description: { en: currentOpt.description?.en ?? "", id: val },
        };
      } else if (field === "desc_en") {
        opts[index] = {
          ...currentOpt,
          description: { en: val, id: currentOpt.description?.id ?? "" },
        };
      }

      return { ...prev, options: opts };
    });
  };

  const handleRemoveOption = (index: number) => {
    setFormData((prev) => {
      const opts = (prev.options || []).filter((_, i) => i !== index);
      return { ...prev, options: opts };
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) {
      alert("Nama kue dan harga wajib diisi.");
      return;
    }

    setSaving(true);

    // Process bilingual tasting notes & ingredients (graceful fallback EN -> ID)
    const tNotesId = tastingNotesInputId
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const tNotesEnRaw = tastingNotesInputEn
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const ingrsId = ingredientsInputId
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const ingrsEnRaw = ingredientsInputEn
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const descId = formData.description?.id?.trim() || "";
    const descEn = formData.description?.en?.trim() || descId;
    const fullDescId = formData.fullDescription?.id?.trim() || "";
    const fullDescEn = formData.fullDescription?.en?.trim() || fullDescId;
    const servingId = formData.servingGuide?.id?.trim() || "";
    const servingEn = formData.servingGuide?.en?.trim() || servingId;

    const normalizedOptions = (formData.options || []).map((opt) => {
      const optNameId = opt.name?.id?.trim() || opt.name?.en?.trim() || "";
      const optNameEn = opt.name?.en?.trim() || optNameId;
      const optDescId =
        opt.description?.id?.trim() || opt.description?.en?.trim() || "";
      const optDescEn = opt.description?.en?.trim() || optDescId;
      return {
        ...opt,
        name: { id: optNameId, en: optNameEn },
        description: { id: optDescId, en: optDescEn },
      };
    });

    const payload: Partial<DBProduct> = {
      ...formData,
      isVisible: formData.isVisible ?? true,
      description: { id: descId, en: descEn },
      fullDescription: { id: fullDescId, en: fullDescEn },
      tastingNotes: {
        id: tNotesId.length > 0 ? tNotesId : tNotesEnRaw,
        en: tNotesEnRaw.length > 0 ? tNotesEnRaw : tNotesId,
      },
      ingredients: {
        id: ingrsId.length > 0 ? ingrsId : ingrsEnRaw,
        en: ingrsEnRaw.length > 0 ? ingrsEnRaw : ingrsId,
      },
      servingGuide: { id: servingId, en: servingEn },
      options: normalizedOptions,
    };

    try {
      let res;
      if (editingProduct) {
        res = await fetch(`/api/products/${editingProduct.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      const data = await res.json();
      if (data.success) {
        showToast(
          editingProduct
            ? "Perubahan produk berhasil disimpan!"
            : "Kue baru berhasil ditambahkan!"
        );
        setIsModalOpen(false);
        loadProducts();
      } else {
        alert(data.message || "Gagal menyimpan produk.");
      }
    } catch {
      alert("Terjadi kesalahan saat menyimpan data.");
    } finally {
      setSaving(false);
    }
  };

  const activeCount = products.filter((p) => p.isVisible !== false).length;
  const archivedCount = products.filter((p) => p.isVisible === false).length;

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    if (!matchesSearch) return false;
    if (visibilityFilter === "active") return p.isVisible !== false;
    if (visibilityFilter === "archived") return p.isVisible === false;
    return true;
  });

  return (
    <div className="space-y-6">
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
            Koleksi Kue & Stok
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Kelola menu patisserie, upload foto kue, atur harga, dan atur ketersediaan harian.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="bg-primary hover:bg-primary/90 text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-all cursor-pointer flex items-center gap-2"
        >
          <span>+</span>
          <span>Tambah Kue Baru</span>
        </button>
      </div>

      {/* Search Bar, Filter Pills & Summary */}
      <div className="bg-white border border-[#E5E2DC] rounded-xl p-4 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder="Cari nama kue..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs placeholder:text-neutral-400 focus:outline-none focus:border-primary"
            />
            <span className="absolute left-3 top-2.5 text-neutral-400 text-xs">🔍</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setVisibilityFilter("all")}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer border ${
                visibilityFilter === "all"
                  ? "bg-neutral-900 text-white border-neutral-900"
                  : "bg-[#FAF9F6] text-neutral-600 border-[#D1CDC7] hover:bg-neutral-100"
              }`}
            >
              Semua ({products.length})
            </button>
            <button
              type="button"
              onClick={() => setVisibilityFilter("active")}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer border ${
                visibilityFilter === "active"
                  ? "bg-emerald-700 text-white border-emerald-700"
                  : "bg-[#FAF9F6] text-neutral-600 border-[#D1CDC7] hover:bg-neutral-100"
              }`}
            >
              Aktif di Etalase ({activeCount})
            </button>
            <button
              type="button"
              onClick={() => setVisibilityFilter("archived")}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer border ${
                visibilityFilter === "archived"
                  ? "bg-slate-700 text-white border-slate-700"
                  : "bg-[#FAF9F6] text-neutral-600 border-[#D1CDC7] hover:bg-neutral-100"
              }`}
            >
              Nonaktif / Arsip ({archivedCount})
            </button>
          </div>
        </div>

        <span className="text-xs text-neutral-500 font-medium self-start lg:self-auto">
          Menampilkan {filteredProducts.length} dari {products.length} menu kue
        </span>
      </div>

      {/* Product List Grid */}
      {loading ? (
        <div className="bg-white border border-[#E5E2DC] rounded-xl p-12 text-center text-xs text-neutral-400">
          Memuat koleksi kue...
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-white border border-[#E5E2DC] rounded-xl p-12 text-center text-xs text-neutral-500">
          {searchTerm
            ? <>Tidak ada kue yang cocok dengan pencarian &ldquo;{searchTerm}&rdquo;.</>
            : "Belum ada menu kue pada kategori filter ini."}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProducts.map((p) => {
            const isArchived = p.isVisible === false;
            return (
            <div
              key={p.id}
              className={`border rounded-xl overflow-hidden shadow-xs flex flex-col justify-between hover:shadow-md transition-all ${
                isArchived
                  ? "bg-neutral-50 border-neutral-300 opacity-75"
                  : "bg-white border-[#E5E2DC]"
              }`}
            >
              <div>
                {/* Product Image & Badges */}
                <div className="h-48 relative bg-neutral-100 overflow-hidden">
                  {p.imageUrl ? (
                    <Image
                      src={p.imageUrl}
                      alt={p.name}
                      fill
                      className={`object-cover ${isArchived ? "grayscale-[30%]" : ""}`}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-neutral-400">
                      Belum ada foto
                    </div>
                  )}

                  <div className="absolute top-2.5 right-2.5">
                    {isArchived ? (
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs bg-slate-700 text-white tracking-wide">
                        NONAKTIF / ARSIP
                      </span>
                    ) : (
                      <button
                        onClick={() => handleToggleStock(p)}
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs cursor-pointer transition-all ${
                          p.isAvailable
                            ? "bg-emerald-500 text-white"
                            : "bg-red-500 text-white"
                        }`}
                      >
                        {p.isAvailable ? "READY TODAY" : "STOK HABIS / PO"}
                      </button>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3
                      className="font-serif font-bold text-base text-neutral-900 leading-snug"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {p.name}
                    </h3>
                    <span className="font-semibold text-primary text-xs whitespace-nowrap">
                      {p.price}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-600 line-clamp-2 mt-1">
                    {p.description?.id || p.description?.en || "Belum ada deskripsi."}
                  </p>

                  {p.options && p.options.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-neutral-100 text-[11px] text-neutral-500">
                      <span className="font-semibold">{p.options.length} Varian Ukuran: </span>
                      <span>
                        {p.options.map((o) => o.name?.id || o.name?.en).join(", ")}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-4 pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-100 mt-2">
                <div className="flex items-center gap-2">
                  {!isArchived && (
                    <button
                      onClick={() => handleToggleStock(p)}
                      className="text-[11px] text-neutral-600 hover:text-neutral-900 font-medium cursor-pointer"
                    >
                      {p.isAvailable ? "Set Habis" : "Set Ready"}
                    </button>
                  )}
                  <button
                    onClick={() => handleToggleVisibility(p)}
                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-md border transition-colors cursor-pointer ${
                      isArchived
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {isArchived ? "Aktifkan" : "Arsipkan"}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEdit(p)}
                    className="text-xs font-semibold px-3 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 rounded-md transition-colors cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p)}
                    className="text-xs font-semibold px-2 py-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          );
          })}
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl border border-[#E5E2DC] max-w-2xl w-full max-h-[90vh] flex flex-col my-auto overflow-hidden animate-fade-in">
            {/* Modal Header */}
            <div className="p-5 border-b border-[#E5E2DC] flex items-center justify-between bg-[#FAF9F6]">
              <h2
                className="text-lg font-serif font-bold text-neutral-900"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {editingProduct ? `Edit Kue: ${editingProduct.name}` : "Tambah Kue Baru"}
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
              {/* Product Name & Price */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Nama Kue *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="misal: Basque Cheesecake"
                    value={formData.name || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Harga Tampilan *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="misal: IDR 75,000"
                    value={formData.price || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Visibility / Archive Toggle */}
              <div className="p-3 bg-[#FAF9F6] rounded-lg border border-[#E5E2DC] flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-neutral-900 block">
                    Tampilkan di Etalase Web (Aktif)
                  </span>
                  <span className="text-[11px] text-neutral-500">
                    Jika dimatikan, menu tetap tersimpan aman di Admin sebagai arsip dan disembunyikan dari etalase pelanggan.
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                  <input
                    type="checkbox"
                    checked={formData.isVisible ?? true}
                    onChange={(e) =>
                      setFormData({ ...formData, isVisible: e.target.checked })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              {/* Status Ready Toggle */}
              <div className="p-3 bg-neutral-50 rounded-lg border border-[#E5E2DC] flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-neutral-900 block">
                    Status Ketersediaan Batch
                  </span>
                  <span className="text-[11px] text-neutral-500">
                    Kue bisa langsung dipesan hari ini atau pre-order.
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                  <input
                    type="checkbox"
                    checked={formData.isAvailable ?? true}
                    onChange={(e) =>
                      setFormData({ ...formData, isAvailable: e.target.checked })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>

              {/* Multi-Photo Product Gallery Upload */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider">
                      Galeri Foto Produk ({(formData.images || (formData.imageUrl ? [formData.imageUrl] : [])).length} foto)
                    </label>
                    <p className="text-[11px] text-neutral-500">
                      Unggah lebih dari 1 foto agar otomatis tampil sebagai carousel di etalase &amp; detail produk.
                    </p>
                  </div>
                </div>

                {/* Gallery Thumbnails */}
                {((formData.images && formData.images.length > 0) || formData.imageUrl) && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                    {(formData.images && formData.images.length > 0
                      ? formData.images
                      : formData.imageUrl
                      ? [formData.imageUrl]
                      : []
                    ).map((imgUrl, idx, arr) => (
                      <div
                        key={`${imgUrl}-${idx}`}
                        className="relative group aspect-square rounded-lg overflow-hidden border border-[#D1CDC7] bg-neutral-100"
                      >
                        <Image
                          src={imgUrl}
                          alt={`Foto ${idx + 1}`}
                          fill
                          sizes="120px"
                          unoptimized={imgUrl.startsWith("http")}
                          className="object-cover"
                        />
                        <span className="absolute top-1 left-1 bg-black/65 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                          {idx === 0 ? "#1 Utama" : `#${idx + 1}`}
                        </span>
                        <div className="absolute inset-x-0 bottom-0 bg-black/70 px-1.5 py-1 flex items-center justify-between gap-1">
                          {idx > 0 ? (
                            <button
                              type="button"
                              onClick={() => {
                                const next = [...arr];
                                const [picked] = next.splice(idx, 1);
                                next.unshift(picked);
                                setFormData((prev) => ({
                                  ...prev,
                                  imageUrl: next[0],
                                  images: next,
                                }));
                              }}
                              className="text-[9px] text-amber-200 hover:text-white font-semibold cursor-pointer"
                            >
                              Jadikan #1
                            </button>
                          ) : (
                            <span className="text-[9px] text-emerald-300 font-semibold">
                              Utama
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              const next = arr.filter((_, i) => i !== idx);
                              setFormData((prev) => ({
                                ...prev,
                                imageUrl: next[0] || "",
                                images: next,
                              }));
                            }}
                            className="text-[9px] text-red-300 hover:text-red-100 font-semibold cursor-pointer"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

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
                  <p className="text-[11px] text-neutral-500">
                    Atau ubah/tempelkan URL foto utama (#1):
                  </p>
                  <input
                    type="text"
                    placeholder="https://... atau /images/products/..."
                    value={formData.imageUrl || ""}
                    onChange={(e) => {
                      const val = e.target.value;
                      setFormData((prev) => {
                        const rest = (prev.images || []).slice(1);
                        return {
                          ...prev,
                          imageUrl: val,
                          images: val ? [val, ...rest] : rest,
                        };
                      });
                    }}
                    className="w-full px-3 py-1.5 bg-[#FAF9F6] border border-[#D1CDC7] rounded-md text-xs text-neutral-900 focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Short Descriptions (ID & EN) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Deskripsi Ringkas (Indonesia)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="misal: Kerak karamel terpanggang sempurna, tengah lumer"
                    value={formData.description?.id || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: {
                          en: formData.description?.en || "",
                          id: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Deskripsi Ringkas (English)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Classic scorched exterior, creamy center"
                    value={formData.description?.en || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: {
                          en: e.target.value,
                          id: formData.description?.id || "",
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Full Descriptions (ID & EN) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Deskripsi Lengkap (Indonesia)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Ceritakan detail tekstur, aroma, dan keistimewaan kue ini di laci detail produk..."
                    value={formData.fullDescription?.id || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        fullDescription: {
                          en: formData.fullDescription?.en ?? "",
                          id: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Deskripsi Lengkap (English)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Full story, texture, and flavor notes shown in product drawer (blank = fallback to ID)"
                    value={formData.fullDescription?.en || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        fullDescription: {
                          en: e.target.value,
                          id: formData.fullDescription?.id ?? "",
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary leading-relaxed"
                  />
                </div>
              </div>

              {/* Language Toggle for Detailed Bilingual Fields */}
              <div className="pt-2 border-t border-[#E5E2DC] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-neutral-800 block">
                    Detail Bilingual (Rasa, Bahan, Penyajian & Varian)
                  </span>
                  <span className="text-[11px] text-neutral-500">
                    Pilih bahasa editor. Jika kolom English dikosongkan, otomatis mengikuti teks Indonesia saat disimpan.
                  </span>
                </div>
                <div className="inline-flex rounded-lg border border-[#D1CDC7] bg-[#FAF9F6] p-0.5 self-start sm:self-auto flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setModalLang("id")}
                    className={`px-3 py-1.5 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                      modalLang === "id"
                        ? "bg-primary text-white shadow-xs"
                        : "text-neutral-600 hover:text-neutral-900"
                    }`}
                  >
                    Bahasa Indonesia (ID)
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalLang("en")}
                    className={`px-3 py-1.5 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                      modalLang === "en"
                        ? "bg-primary text-white shadow-xs"
                        : "text-neutral-600 hover:text-neutral-900"
                    }`}
                  >
                    English (EN)
                  </button>
                </div>
              </div>

              {/* Tasting Notes & Ingredients */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Karakter Rasa ({modalLang.toUpperCase()}) · Pisahkan Koma
                  </label>
                  <input
                    type="text"
                    placeholder={
                      modalLang === "id"
                        ? "misal: Tengah Lumer Lembut, Kerak Karamel"
                        : "e.g. Molten Velvet Center, Scorched Caramel Crust"
                    }
                    value={
                      modalLang === "id" ? tastingNotesInputId : tastingNotesInputEn
                    }
                    onChange={(e) =>
                      modalLang === "id"
                        ? setTastingNotesInputId(e.target.value)
                        : setTastingNotesInputEn(e.target.value)
                    }
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Bahan Halal Utama ({modalLang.toUpperCase()}) · Pisahkan Koma
                  </label>
                  <input
                    type="text"
                    placeholder={
                      modalLang === "id"
                        ? "misal: Cream Cheese Halal, Telur Pilihan"
                        : "e.g. Halal Cream Cheese, Free-Range Eggs"
                    }
                    value={
                      modalLang === "id" ? ingredientsInputId : ingredientsInputEn
                    }
                    onChange={(e) =>
                      modalLang === "id"
                        ? setIngredientsInputId(e.target.value)
                        : setIngredientsInputEn(e.target.value)
                    }
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Saran Penyajian & Penyimpanan */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <span>🍽️</span>
                  <span>
                    Saran Penyajian & Penyimpanan ({modalLang.toUpperCase()})
                  </span>
                </label>
                <textarea
                  rows={2}
                  placeholder={
                    modalLang === "id"
                      ? "misal: Paling nikmat dinikmati saat dingin, atau diamkan 10–15 menit di suhu ruang. Tahan hingga 4 hari di dalam kulkas."
                      : "e.g. Best enjoyed chilled or rested 10–15 mins at room temperature. Keeps up to 4 days refrigerated."
                  }
                  value={formData.servingGuide?.[modalLang] || ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      servingGuide: {
                        en:
                          modalLang === "en"
                            ? e.target.value
                            : formData.servingGuide?.en ?? "",
                        id:
                          modalLang === "id"
                            ? e.target.value
                            : formData.servingGuide?.id ?? "",
                      },
                    })
                  }
                  className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-xs text-neutral-900 focus:outline-none focus:border-primary"
                />
                <p className="text-[11px] text-neutral-500 mt-1">
                  Info ini akan tampil di kotak &ldquo;SARAN PENYAJIAN &amp; PENYIMPANAN&rdquo; pada detail kue saat pelanggan ingin memesan.
                </p>
              </div>

              {/* Varian Ukuran & Porsi (Options) */}
              <div className="pt-3 border-t border-[#E5E2DC] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-800 uppercase tracking-wider">
                      Pilihan Ukuran & Porsi (Varian · {modalLang.toUpperCase()})
                    </label>
                    <p className="text-[11px] text-neutral-500">
                      Varian ini akan tampil sebagai kartu pilihan saat pelanggan mengklik kue di etalase depan.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddOption}
                    className="self-start sm:self-auto text-xs font-semibold px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <span>+</span>
                    <span>Tambah Varian Ukuran</span>
                  </button>
                </div>

                {/* Variant Option Cards */}
                <div className="space-y-3">
                  {(formData.options || []).length === 0 ? (
                    <div className="p-4 bg-neutral-50 rounded-lg text-center text-xs text-neutral-500 border border-dashed border-[#D1CDC7]">
                      Belum ada varian ukuran. Klik tombol <strong>+ Tambah Varian Ukuran</strong> di atas.
                    </div>
                  ) : (
                    (formData.options || []).map((opt, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 bg-[#FAF9F6] border border-[#D1CDC7] rounded-xl space-y-2.5 relative"
                      >
                        <div className="flex items-center justify-between gap-2 border-b border-[#E5E2DC] pb-2">
                          <span className="text-[10.5px] font-bold text-primary uppercase tracking-wider">
                            Varian #{idx + 1} · {modalLang.toUpperCase()}
                          </span>
                          {(formData.options || []).length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveOption(idx)}
                              className="text-[11px] text-red-600 hover:text-red-700 font-semibold cursor-pointer"
                            >
                              ✕ Hapus Varian Ini
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="text-[10px] font-semibold text-neutral-700 uppercase block mb-1">
                              Nama Varian / Porsi ({modalLang.toUpperCase()}) {modalLang === "id" ? "*" : ""}
                            </label>
                            <input
                              type="text"
                              required={modalLang === "id"}
                              placeholder={
                                modalLang === "id"
                                  ? "misal: Per Potong (Single Slice) atau Kotak Isi 6"
                                  : "e.g. Single Slice or Box of 6 (blank = fallback to ID)"
                              }
                              value={opt.name?.[modalLang] || ""}
                              onChange={(e) =>
                                handleUpdateOption(
                                  idx,
                                  modalLang === "id" ? "name_id" : "name_en",
                                  e.target.value
                                )
                              }
                              className="w-full px-2.5 py-1.5 bg-white border border-[#D1CDC7] rounded-md text-xs text-neutral-900 focus:outline-none focus:border-primary"
                            />
                          </div>

                          <div>
                            <label className="text-[10px] font-semibold text-neutral-700 uppercase block mb-1">
                              Harga Varian *
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="misal: IDR 75,000"
                              value={opt.price || ""}
                              onChange={(e) =>
                                handleUpdateOption(idx, "price", e.target.value)
                              }
                              className="w-full px-2.5 py-1.5 bg-white border border-[#D1CDC7] rounded-md text-xs text-neutral-900 focus:outline-none focus:border-primary"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] font-semibold text-neutral-700 uppercase block mb-1">
                            Keterangan Kemasan / Jumlah Porsi ({modalLang.toUpperCase()})
                          </label>
                          <input
                            type="text"
                            placeholder={
                              modalLang === "id"
                                ? "misal: Dikemas rapi dalam kotak individual atau Cocok untuk 6–8 porsi"
                                : "e.g. Neatly packed in individual box (blank = fallback to ID)"
                            }
                            value={opt.description?.[modalLang] || ""}
                            onChange={(e) =>
                              handleUpdateOption(
                                idx,
                                modalLang === "id" ? "desc_id" : "desc_en",
                                e.target.value
                              )
                            }
                            className="w-full px-2.5 py-1.5 bg-white border border-[#D1CDC7] rounded-md text-xs text-neutral-900 focus:outline-none focus:border-primary"
                          />
                        </div>
                      </div>
                    ))
                  )}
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
                  {saving ? "Menyimpan..." : "Simpan Kue"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
