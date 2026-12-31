"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";
import { useCart } from "@/context/CartContext";
import { translations } from "@/data/translations";
import CartDrawer from "@/components/CartDrawer";

export default function Navbar() {
  const { language, setLanguage } = useLanguage();
  const { settings, whatsappNumber, instagramHandle } = useStore();
  const { totalItems, setIsCartOpen } = useCart();
  const t = translations.nav;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const activeBatch = settings.activeBatch;
  const isBatchClosed = activeBatch?.status === "closed";
  const cleanIgHandle = instagramHandle.replace(/^@/, "");

  // Ref-counted body scroll lock when mobile menu is open
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prevCount = Number(document.body.dataset.scrollLocks || "0");
    document.body.dataset.scrollLocks = String(prevCount + 1);
    document.body.style.overflow = "hidden";

    return () => {
      const nextCount = Math.max(
        0,
        Number(document.body.dataset.scrollLocks || "1") - 1
      );
      if (nextCount === 0) {
        delete document.body.dataset.scrollLocks;
        document.body.style.overflow = "";
      } else {
        document.body.dataset.scrollLocks = String(nextCount);
      }
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId?: string
  ) => {
    setIsMobileMenuOpen(false);
    if (
      targetId &&
      typeof window !== "undefined" &&
      window.location.pathname === "/"
    ) {
      e.preventDefault();
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          window.history.pushState(null, "", `#${targetId}`);
        }
      }, 100);
    }
  };

  const waOrderText = isBatchClosed
    ? language === "en"
      ? encodeURIComponent(
          `Hello Ate Cake Delights (${instagramHandle}),\n\nI would like to ask about the next weekly Pre-Order schedule or consult for a Custom Cake. Thank you!`
        )
      : encodeURIComponent(
          `Halo Ate Cake Delights (${instagramHandle}),\n\nSaya ingin tanya jadwal Pre-Order batch berikutnya atau konsultasi Custom Cake. Terima kasih!`
        )
    : language === "en"
    ? encodeURIComponent(
        `Hello Ate Cake Delights (${instagramHandle}),\n\nI would like to join Pre-Order ${
          activeBatch?.name || "Batch"
        }.\nPlease let me know the available menu slots for delivery (${
          activeBatch?.deliveryWindow || "Fri & Sat"
        }).`
      )
    : encodeURIComponent(
        `Halo Ate Cake Delights (${instagramHandle}),\n\nSaya ingin ikut Pre-Order ${
          activeBatch?.name || "Batch"
        }.\nApakah slot untuk pengiriman (${
          activeBatch?.deliveryWindow || "Jumat & Sabtu"
        }) masih tersedia?`
      );

  const waCtaLink = `https://wa.me/${whatsappNumber}?text=${waOrderText}`;

  const closedAnnouncementNote =
    activeBatch?.customNote?.trim() ||
    (language === "id"
      ? "Minggu ini PO sedang istirahat dulu ya Sobat Manis 💛"
      : "Regular weekly PO is taking a short rest this week 💛");

  return (
    <>
      <header className="fixed top-0 w-full z-40 transition-all duration-300">
        {/* Top Announcement Bar (Weekly Batch Drop Status) */}
        {activeBatch?.enabled &&
          (isBatchClosed ? (
            <aside
              aria-label="Announcement"
              className="bg-[#FFF7DC] text-[#1c1b1b] text-[10.5px] sm:text-[11px] font-body-md py-1.5 px-3 sm:px-4 text-center border-b border-[#EBDCA6] flex items-center justify-center gap-1.5 sm:gap-2.5 relative overflow-hidden"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />

              {/* Mobile (< sm): Concise centered line with zero mid-word cutoff */}
              <div className="flex sm:hidden items-center justify-center gap-1.5 min-w-0">
                <span className="font-medium text-[#1c1b1b] whitespace-nowrap">
                  {language === "id" ? "PO Istirahat" : "PO Resting"}
                </span>
                <span className="opacity-35">·</span>
                <Link
                  href="/#custom-cake"
                  onClick={(e) => handleNavClick(e, "custom-cake")}
                  className="underline decoration-primary/50 text-primary hover:opacity-80 font-label-caps text-[9.5px] tracking-[0.1em] font-semibold whitespace-nowrap"
                >
                  {language === "id" ? "Custom Cake Buka →" : "Custom Cake Open →"}
                </Link>
              </div>

              {/* Tablet & Desktop (sm:+): Full announcement note + links */}
              <div className="hidden sm:flex items-center gap-2 min-w-0 truncate">
                <span className="font-medium text-[#1c1b1b] truncate">
                  {closedAnnouncementNote}
                </span>
                <span className="opacity-35">·</span>
                <Link
                  href="/#custom-cake"
                  onClick={(e) => handleNavClick(e, "custom-cake")}
                  className="underline decoration-primary/50 text-primary hover:opacity-80 font-label-caps text-[10px] tracking-[0.12em] font-semibold flex-shrink-0"
                >
                  {language === "id" ? "Custom Cake Buka →" : "Custom Cake Open →"}
                </Link>
                <span className="opacity-35 hidden md:inline">·</span>
                <a
                  href={waCtaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden md:inline underline decoration-[#1c1b1b]/40 text-on-surface-variant hover:text-primary font-label-caps text-[10px] tracking-[0.12em] flex-shrink-0"
                >
                  {language === "id" ? "Tanya Jadwal PO" : "Inquire Next Batch"}
                </a>
              </div>
            </aside>
          ) : (
            <aside
              aria-label="Announcement"
              className="bg-[#0d3b84] text-[#F9F8F5] text-[10px] sm:text-[11px] font-label-caps tracking-[0.1em] sm:tracking-[0.15em] py-1.5 px-3 sm:px-4 text-center border-b border-[#0a2f6b] flex items-center justify-center gap-1.5 sm:gap-2.5 relative overflow-hidden"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                  activeBatch.status === "open"
                    ? "bg-emerald-300 animate-pulse"
                    : "bg-amber-300"
                }`}
              />

              {/* Mobile (< sm): Concise centered status without clipping */}
              <div className="flex sm:hidden items-center justify-center gap-1.5 min-w-0 truncate">
                <strong className="text-white uppercase font-bold whitespace-nowrap">
                  {activeBatch.name}{" "}
                  {activeBatch.status === "open"
                    ? language === "id"
                      ? "DIBUKA"
                      : "OPEN"
                    : language === "id"
                    ? "SLOT PENUH"
                    : "SOLD OUT"}
                </strong>
                {activeBatch.status === "open" && (
                  <>
                    <span className="opacity-50">·</span>
                    <span className="text-[#DCE8F8] font-medium truncate">
                      {language === "id" ? "Kirim" : "Delivery"}{" "}
                      {activeBatch.deliveryWindow}
                    </span>
                  </>
                )}
              </div>

              {/* Tablet & Desktop (sm:+): Full schedule details + WA link */}
              <div className="hidden sm:flex items-center gap-2 min-w-0 truncate">
                <strong className="text-white uppercase font-bold">
                  {activeBatch.name}{" "}
                  {activeBatch.status === "open"
                    ? language === "id"
                      ? "DIBUKA!"
                      : "OPEN!"
                    : language === "id"
                    ? "SLOT PENUH"
                    : "SOLD OUT"}
                </strong>
                <span className="opacity-45">·</span>
                <span className="text-[#DCE8F8]">
                  Order: {activeBatch.orderWindow}
                </span>
                <span className="opacity-45">·</span>
                <span className="text-[#DCE8F8]">
                  Delivery: {activeBatch.deliveryWindow}
                </span>
                {activeBatch.customNote && (
                  <>
                    <span className="opacity-45 hidden md:inline">·</span>
                    <span className="text-[#FFE89E] hidden md:inline truncate">
                      {activeBatch.customNote}
                    </span>
                  </>
                )}
              </div>
              {activeBatch.status === "open" && (
                <a
                  href={waCtaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-1 underline text-[#FFF4C4] hover:text-white flex-shrink-0 text-[10px] font-semibold hidden sm:inline"
                >
                  {language === "id" ? "Pesan via WA →" : "Order via WA →"}
                </a>
              )}
            </aside>
          ))}

        <nav className="bg-[#F9F8F5]/95 backdrop-blur-md border-b border-[#E5E2DC]/60 w-full transition-all duration-300">
          <div className="flex justify-between items-center px-4 sm:px-6 md:px-margin-desktop py-2 md:py-2.5 max-w-container-max mx-auto relative">
            {/* Desktop Left: Navigation Links */}
            <div className="hidden md:flex items-center">
              <div className="flex gap-3 lg:gap-5 xl:gap-6 font-label-caps text-[9.5px] lg:text-[10.5px] xl:text-[11px] tracking-[0.1em] lg:tracking-[0.14em] text-on-surface whitespace-nowrap">
                <Link
                  className="hover:text-primary transition-colors duration-300 cursor-pointer"
                  href="/#collection"
                  onClick={(e) => handleNavClick(e, "collection")}
                >
                  {t.collection[language]}
                </Link>
                <Link
                  className="hover:text-primary transition-colors duration-300 cursor-pointer"
                  href="/#custom-cake"
                  onClick={(e) => handleNavClick(e, "custom-cake")}
                >
                  {t.customCake[language]}
                </Link>
                <Link
                  className="hover:text-primary transition-colors duration-300 cursor-pointer"
                  href="/#how-to-order"
                  onClick={(e) => handleNavClick(e, "how-to-order")}
                >
                  {t.howToOrder[language]}
                </Link>
                <Link
                  className="hidden lg:inline hover:text-primary transition-colors duration-300 cursor-pointer"
                  href="/#testimonials"
                  onClick={(e) => handleNavClick(e, "testimonials")}
                >
                  {t.testimonials[language]}
                </Link>
                <Link
                  className="hover:text-primary transition-colors duration-300 cursor-pointer"
                  href="/about"
                >
                  {t.atelier[language]}
                </Link>
              </div>
            </div>

            {/* Mobile Left: Hamburger Button (Clean & Frameless) */}
            <div className="flex md:hidden items-center">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-1.5 -ml-1.5 flex items-center justify-center text-on-surface hover:text-primary active:scale-90 transition-all cursor-pointer"
                aria-label="Open navigation menu"
              >
                <span className="material-symbols-outlined text-[24px]">
                  menu
                </span>
              </button>
            </div>

            {/* Center Brand Logo (Desktop & Mobile) */}
            <div className="absolute left-1/2 -translate-x-1/2 flex justify-center items-center pointer-events-auto">
              <Link
                href="/"
                className="flex items-center justify-center hover:opacity-90 transition-opacity"
              >
                <Image
                  src="/images/ate_logo.jpg"
                  alt="Ate Cake Delights Logo"
                  width={120}
                  height={120}
                  priority
                  className="h-9 sm:h-10 md:h-[50px] w-auto object-contain mix-blend-multiply"
                />
              </Link>
            </div>

            {/* Right Controls */}
            <div className="flex items-center justify-end gap-1.5 sm:gap-3.5 lg:gap-5 md:w-1/3">
              {/* Location Badge (Always 1 Line) */}
              <span className="hidden xl:block font-label-caps text-[11px] tracking-[0.18em] text-on-surface whitespace-nowrap flex-shrink-0">
                {t.location}
              </span>

              {/* Desktop Minimalist Language Switcher (Hidden on Mobile; moved to Drawer) */}
              <div className="hidden md:flex items-center font-label-caps text-[11px] tracking-wider text-on-surface-variant flex-shrink-0">
                <button
                  onClick={() => setLanguage("id")}
                  className={`hover:text-primary transition-colors cursor-pointer py-1 px-1 ${
                    language === "id"
                      ? "font-bold text-primary"
                      : "opacity-40 hover:opacity-80"
                  }`}
                  aria-label="Bahasa Indonesia"
                >
                  ID
                </button>
                <span className="opacity-25 text-[9px] mx-0.5">/</span>
                <button
                  onClick={() => setLanguage("en")}
                  className={`hover:text-primary transition-colors cursor-pointer py-1 px-1 ${
                    language === "en"
                      ? "font-bold text-primary"
                      : "opacity-40 hover:opacity-80"
                  }`}
                  aria-label="English"
                >
                  EN
                </button>
              </div>

              {/* Order Bag Button (Desktop & Mobile — sole right action on mobile) */}
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsCartOpen(true);
                }}
                className="relative p-1.5 sm:p-2 -mr-1 md:mr-0 rounded-full text-on-surface hover:text-primary hover:bg-[#eae7e4]/60 active:scale-95 transition-all cursor-pointer flex items-center justify-center flex-shrink-0"
                aria-label={
                  language === "id"
                    ? `Buka keranjang pesanan (${totalItems} item)`
                    : `Open order bag (${totalItems} items)`
                }
              >
                <span className="material-symbols-outlined text-[22px]">
                  shopping_bag
                </span>
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-[#F9F8F5] text-[10px] font-bold flex items-center justify-center leading-none shadow-sm">
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </button>

              {/* Desktop Full CTA Button */}
              <a
                href={waCtaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex bg-primary text-white font-label-caps text-[11px] tracking-[0.18em] px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity shadow-sm whitespace-nowrap flex-shrink-0"
              >
                {t.cta[language]}
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Slide-Over Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 animate-fade-in"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Menu Panel */}
          <div className="relative z-50 w-[86%] max-w-sm bg-[#F9F8F5] h-full shadow-2xl flex flex-col justify-between p-6 sm:p-7 border-r border-[#E5E2DC] animate-slide-in-left overflow-y-auto">
            {/* Drawer Top: DIRECTORY & [CLOSE] */}
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#E5E2DC]">
                <span className="font-label-caps text-[11px] tracking-[0.22em] text-on-surface-variant uppercase font-semibold">
                  {t.drawerDirectory[language]}
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="border border-[#D1CDC7] px-3 py-1 text-[10px] tracking-[0.16em] font-label-caps text-on-surface hover:bg-[#eae7e4] transition-colors flex items-center gap-1.5 cursor-pointer rounded-sm"
                  aria-label="Close menu"
                >
                  <span className="text-[11px] leading-none">&times;</span>
                  <span>[{t.drawerClose[language]}]</span>
                </button>
              </div>

              {/* Numbered Editorial Navigation Links */}
              <div className="flex flex-col gap-4 sm:gap-5 py-6">
                {t.drawerItems.map((item) => (
                  <Link
                    key={item.num}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.targetId)}
                    className="group flex items-baseline gap-3.5 text-on-surface hover:text-primary transition-colors cursor-pointer"
                  >
                    <span
                      className="text-[14px] sm:text-[15px] text-neutral-400 group-hover:text-primary transition-colors select-none font-serif w-6 flex-shrink-0"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {item.num}
                    </span>
                    <span
                      className="text-[23px] sm:text-[25px] leading-tight font-medium text-on-surface group-hover:text-primary transition-colors"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {item.title[language]}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Bottom Area: Language Switcher, Trust Badges, CTA & Meta */}
            <div className="mt-auto pt-3">
              {/* Sleek Segmented ID | EN Language Switcher */}
              <div className="flex items-center justify-between py-3.5 mb-3.5 border-y border-[#E5E2DC]">
                <span className="font-label-caps text-[10px] tracking-[0.16em] text-on-surface-variant font-semibold uppercase">
                  Bahasa / Language
                </span>
                <div
                  className="inline-flex items-center p-0.5 rounded-full bg-[#E8F0FA] border border-[#C7DAF0]"
                  role="group"
                  aria-label="Language switcher"
                >
                  <button
                    type="button"
                    onClick={() => setLanguage("id")}
                    aria-pressed={language === "id"}
                    className={`px-3.5 py-1 rounded-full font-label-caps text-[10px] tracking-[0.14em] font-semibold transition-all cursor-pointer ${
                      language === "id"
                        ? "bg-primary text-white shadow-sm"
                        : "text-primary/70 hover:text-primary"
                    }`}
                  >
                    ID
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage("en")}
                    aria-pressed={language === "en"}
                    className={`px-3.5 py-1 rounded-full font-label-caps text-[10px] tracking-[0.14em] font-semibold transition-all cursor-pointer ${
                      language === "en"
                        ? "bg-primary text-white shadow-sm"
                        : "text-primary/70 hover:text-primary"
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>

              {/* 3 Trust Badges placed right above the border separator */}
              <div className="space-y-1.5 pb-4 text-[11.5px] text-on-surface-variant font-body-md">
                <p className="flex items-center gap-2">
                  <span className="text-primary font-bold text-[10px]">✦</span>
                  <span>
                    {language === "id"
                      ? "100% Bahan Halal & Berkualitas"
                      : "100% Halal & Quality Ingredients"}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-primary font-bold text-[10px]">✦</span>
                  <span>
                    {language === "id"
                      ? "Dipanggang Segar di Hari Pengiriman"
                      : "Freshly Baked on Dispatch Day"}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-primary font-bold text-[10px]">✦</span>
                  <span>
                    {language === "id"
                      ? "Pengiriman Bekasi & Jabodetabek"
                      : "Delivery across Bekasi & Jabodetabek"}
                  </span>
                </p>
              </div>

              {/* Border Separator & CTA Area */}
              <div className="border-t border-[#E5E2DC] pt-4 flex flex-col gap-3.5">
                <a
                  href={waCtaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-primary text-white font-label-caps text-[10.5px] tracking-[0.2em] py-3 rounded-full text-center hover:opacity-90 active:scale-[0.99] transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  <span>{t.cta[language]}</span>
                  <span>&rarr;</span>
                </a>

                <div className="flex items-center justify-between text-[11px] text-on-surface-variant">
                  <a
                    href={`https://instagram.com/${cleanIgHandle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors underline"
                  >
                    {instagramHandle}
                  </a>
                  <span className="font-label-caps text-[10px] tracking-wider">
                    {t.location}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Site-Wide Multi-Item Order Bag Drawer & Floating Pill */}
      <CartDrawer />
    </>
  );
}
