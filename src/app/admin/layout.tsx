"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSupabase, setIsSupabase] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        setIsAuthenticated(data.authenticated);
        setIsSupabase(data.isSupabaseConfigured);

        if (!data.authenticated && !isLoginPage) {
          router.replace("/admin/login");
        }
      } catch {
        if (!isLoginPage) {
          router.replace("/admin/login");
        }
      } finally {
        setCheckingAuth(false);
      }
    }
    checkAuth();
  }, [pathname, isLoginPage, router]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setIsAuthenticated(false);
    router.push("/admin/login");
  };

  // If on login page, render cleanly without admin chrome
  if (isLoginPage) {
    return <>{children}</>;
  }

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-xs text-neutral-500 font-medium">Memuat portal admin...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const navItems = [
    { href: "/admin", label: "Ringkasan", icon: "📊", exact: true },
    { href: "/admin/products", label: "Koleksi Kue & Stok", icon: "🎂" },
    { href: "/admin/content", label: "Konten & Foto Web", icon: "✍️" },
    { href: "/admin/testimonials", label: "Ulasan & Chat WA", icon: "💬" },
    { href: "/admin/journal", label: "Visual Journal", icon: "📸" },
    { href: "/admin/settings", label: "Pengaturan Toko", icon: "⚙️" },
  ];

  return (
    <div className="min-h-screen bg-[#F5F4F0] flex flex-col md:flex-row text-neutral-800">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-[#E5E2DC] h-screen sticky top-0 justify-between p-5 z-20">
        <div>
          {/* Logo & App Title */}
          <div className="flex items-center gap-3 pb-6 border-b border-[#E5E2DC]">
            <div className="p-2 bg-[#F9F8F5] rounded-xl border border-[#E5E2DC]">
              <Image
                src="/images/ate_logo.jpg"
                alt="Ate Cake Delights"
                width={36}
                height={36}
                className="h-7 w-auto object-contain mix-blend-multiply"
              />
            </div>
            <div>
              <h2
                className="text-base font-serif font-bold text-neutral-900 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Ate Delights
              </h2>
              <span className="text-[10px] text-neutral-500 font-semibold tracking-wider uppercase">
                Owner Dashboard
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="mt-6 space-y-1.5">
            {navItems.map((item) => {
              const isActive = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? "bg-primary text-white shadow-xs font-semibold"
                      : "text-neutral-600 hover:bg-[#F9F8F5] hover:text-neutral-900"
                  }`}
                >
                  <span className="text-base leading-none">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="pt-4 border-t border-[#E5E2DC] space-y-3">
          {/* Database Connection Status Badge */}
          <div className="px-3 py-2 bg-[#FAF9F6] rounded-lg border border-[#E5E2DC] text-[11px] flex items-center justify-between">
            <span className="text-neutral-500 font-medium">Database:</span>
            {isSupabase ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Supabase
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-blue-700 font-semibold">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                Penyimpanan Lokal
              </span>
            )}
          </div>

          {/* Visit Website Link */}
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3 py-2 text-xs text-neutral-600 hover:text-primary hover:bg-[#F9F8F5] rounded-lg transition-colors"
          >
            <span>Lihat Toko Customer</span>
            <span className="text-xs">&rarr;</span>
          </a>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer font-medium"
          >
            <span>⎋</span>
            <span>Keluar (Logout)</span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Navigation Bar */}
      <header className="md:hidden bg-white border-b border-[#E5E2DC] px-4 py-3 sticky top-0 z-30 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Image
            src="/images/ate_logo.jpg"
            alt="Ate Cake Delights"
            width={30}
            height={30}
            className="h-6 w-auto mix-blend-multiply"
          />
          <span
            className="text-sm font-serif font-bold text-neutral-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Ate Admin
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-neutral-700 hover:text-primary border border-[#E5E2DC] rounded-lg text-xs flex items-center gap-1 cursor-pointer"
          >
            <span>{mobileMenuOpen ? "✕ Tutup" : "☰ Menu"}</span>
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#E5E2DC] px-4 py-3 space-y-2 z-20 shadow-md">
          {navItems.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium ${
                  isActive
                    ? "bg-primary text-white font-semibold"
                    : "text-neutral-700 hover:bg-neutral-50"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
          <div className="pt-2 border-t border-neutral-100 flex items-center justify-between">
            <a
              href="/"
              target="_blank"
              className="text-xs text-neutral-600 hover:text-primary py-1"
            >
              Lihat Web Customer &rarr;
            </a>
            <button
              onClick={handleLogout}
              className="text-xs text-red-600 font-medium py-1"
            >
              Logout ⎋
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
