"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        router.push("/admin");
        router.refresh();
      } else {
        setError(data.message || "Password salah. Silakan coba lagi.");
      }
    } catch (err) {
      setError("Gagal menghubungi server. Periksa koneksi Anda.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md bg-white border border-[#E5E2DC] rounded-xl shadow-lg p-8 sm:p-10 relative">
        {/* Brand Logo & Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="bg-[#F9F8F5] p-3 rounded-2xl border border-[#E5E2DC] mb-4">
            <Image
              src="/images/ate_logo.jpg"
              alt="Ate Cake Delights"
              width={60}
              height={60}
              className="h-12 w-auto object-contain mix-blend-multiply"
              priority
            />
          </div>
          <h1
            className="text-2xl font-serif font-bold text-[#111827] tracking-tight mb-1"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Portal Owner & Admin
          </h1>
          <p className="text-xs text-neutral-500 tracking-wide uppercase font-medium">
            Ate Cake Delights · Content Management
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-3.5 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs flex items-center gap-2">
            <span className="font-bold text-sm">⚠</span>
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-2">
              Password / PIN Akses
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password admin..."
                required
                className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#D1CDC7] rounded-lg text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 text-xs font-medium cursor-pointer"
              >
                {showPassword ? "Sembunyikan" : "Lihat"}
              </button>
            </div>
            <p className="mt-2 text-[11px] text-neutral-500">
              Default password lokal:{" "}
              <code className="bg-neutral-100 px-1.5 py-0.5 rounded text-primary font-mono font-semibold">
                atedelights2026
              </code>
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-3 rounded-lg text-sm tracking-wider uppercase transition-all shadow-md active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
          >
            {loading ? (
              <span>Memverifikasi...</span>
            ) : (
              <>
                <span>Masuk ke Dashboard</span>
                <span>&rarr;</span>
              </>
            )}
          </button>
        </form>

        {/* Footer info */}
        <div className="mt-8 pt-6 border-t border-[#E5E2DC] text-center">
          <a
            href="/"
            className="text-xs text-neutral-500 hover:text-primary transition-colors inline-flex items-center gap-1"
          >
            <span>&larr;</span>
            <span>Kembali ke Website Utama</span>
          </a>
        </div>
      </div>
    </div>
  );
}
