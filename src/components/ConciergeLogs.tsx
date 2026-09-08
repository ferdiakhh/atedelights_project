"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";
import { conciergeLogs } from "@/data/testimonials";

export default function ConciergeLogs() {
  const { language } = useLanguage();
  const t = translations.conciergeLogs;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [logs, setLogs] = useState(conciergeLogs);

  useEffect(() => {
    async function fetchTestimonials() {
      try {
        const res = await fetch("/api/testimonials");
        const data = await res.json();
        if (data.success && data.data && data.data.length > 0) {
          const published = data.data.filter(
            (item: any) => item.isPublished !== false
          );
          if (published.length > 0) {
            setLogs(published);
          }
        }
      } catch (err) {
        console.error("Using default local testimonials:", err);
      }
    }
    fetchTestimonials();
  }, []);

  // Helper for localized strings
  const getLocalized = (val: string | { en: string; id: string }) => {
    if (typeof val === "string") return val;
    return val[language] || val.id || "";
  };

  // Detect active card on scroll
  const handleScroll = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const scrollLeft = container.scrollLeft;
    const firstCard = container.firstElementChild as HTMLElement;
    if (!firstCard) return;

    const cardWidth = firstCard.clientWidth;
    const gap = 16; // gap-4 on mobile
    const index = Math.round(scrollLeft / (cardWidth + gap));
    const clampedIndex = Math.min(logs.length - 1, Math.max(0, index));
    setActiveIndex(clampedIndex);
  };

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const cards = container.children;
    if (cards[index]) {
      const targetCard = cards[index] as HTMLElement;
      container.scrollTo({
        left: targetCard.offsetLeft - container.offsetLeft - (window.innerWidth < 640 ? 16 : 24),
        behavior: "smooth",
      });
      setActiveIndex(index);
    }
  };

  const handlePrev = () => {
    scrollToIndex(Math.max(0, activeIndex - 1));
  };

  const handleNext = () => {
    scrollToIndex(Math.min(logs.length - 1, activeIndex + 1));
  };

  return (
    <section id="testimonials" className="scroll-mt-16 sm:scroll-mt-20 py-12 lg:py-20 border-t border-b border-[#E5E2DC] bg-[#FAF9F6] overflow-hidden">
      <div className="w-full">
        {/* Section Header with Title & Desktop Navigation Arrows */}
        <div className="px-4 sm:px-6 md:px-margin-desktop max-w-container-max mx-auto flex flex-col sm:flex-row sm:items-end justify-between mb-8 lg:mb-10 gap-4">
          <div>
            <span className="text-primary text-[10px] sm:text-[11px] font-label-caps tracking-[0.2em] uppercase mb-2 block font-semibold">
              {t.tag[language]}
            </span>
            <h2
              className="font-display-lg text-[22px] sm:text-[28px] text-on-surface tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {t.title[language]}
            </h2>
          </div>

          {/* Desktop & Tablet Navigation Controls */}
          <div className="hidden sm:flex items-center gap-2.5 self-end">
            <button
              onClick={handlePrev}
              disabled={activeIndex === 0}
              aria-label="Previous review"
              className="w-10 h-10 rounded-full border border-[#E5E2DC] bg-white flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-all active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed shadow-2xs"
            >
              <span className="text-base leading-none">←</span>
            </button>
            <button
              onClick={handleNext}
              disabled={activeIndex === logs.length - 1}
              aria-label="Next review"
              className="w-10 h-10 rounded-full border border-[#E5E2DC] bg-white flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-all active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed shadow-2xs"
            >
              <span className="text-base leading-none">→</span>
            </button>
          </div>
        </div>

        {/* Carousel Track: Perfect alignment with page margin and natural peek */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-5 pt-1 px-4 sm:px-6 md:px-margin-desktop no-scrollbar"
        >
          {logs.map((log) => (
            <div
              key={log.id}
              className="w-[84vw] max-w-[360px] sm:max-w-none sm:w-[540px] lg:w-[600px] shrink-0 snap-start bg-[#F9F8F5] border border-[#E5E2DC] p-4 sm:p-5 lg:p-6 rounded-2xl shadow-xs transition-all duration-300 hover:border-primary/40 hover:shadow-md flex flex-col justify-between"
            >
              {/* 1. Card Top Bar: Verified Location & WhatsApp Badge (Full Card Width) */}
              <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-[#EAE6DF]">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                  <span className="text-primary text-[9px] sm:text-[10.5px] font-label-caps tracking-[0.14em] sm:tracking-[0.16em] uppercase font-semibold">
                    {getLocalized(log.location)}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[#0b7344] bg-[#E8F8EE] border border-[#25D366]/30 text-[8.5px] sm:text-[9px] font-label-caps tracking-wider px-2 py-0.5 rounded-full font-semibold shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]"></span>
                  WhatsApp
                </span>
              </div>

              {/* 2. Dual Photos Container: Stacked on Mobile, Side-by-Side on Tablet/Desktop */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 flex-1 items-stretch">
                {/* Foto Produk Pelanggan */}
                <div className="w-full sm:w-1/2 aspect-[16/10] rounded-xl overflow-hidden relative shadow-2xs shrink-0 bg-[#f0eee9] group">
                  <Image
                    src={log.imageUrl}
                    alt={log.imageAlt}
                    fill
                    sizes="(max-width: 640px) 80vw, 300px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2 left-2 bg-black/60 backdrop-blur-xs text-white text-[8.5px] sm:text-[9px] font-label-caps tracking-wider px-2 py-0.5 rounded-md uppercase font-medium z-10">
                    {language === "en" ? "Customer Photo" : "Foto Pelanggan"}
                  </span>
                </div>

                {/* Screenshot WhatsApp Chat (100% Utuh & Tidak Terpotong) */}
                <div className="w-full sm:w-1/2 aspect-[16/10] rounded-xl overflow-hidden relative border border-[#E5E2DC] shadow-2xs bg-white group flex items-center justify-center p-1">
                  <Image
                    src={log.chatImageUrl || "/images/chat_testi.jpg"}
                    alt={log.chatImageAlt || "Screenshot chat WhatsApp testimoni"}
                    fill
                    sizes="(max-width: 640px) 80vw, 300px"
                    className="object-contain object-center group-hover:scale-102 transition-transform duration-300"
                  />
                </div>
              </div>

              {/* 3. Bottom Order Details Snippet with Divider */}
              <div className="mt-3.5 pt-2.5 border-t border-[#EAE6DF]">
                <p className="text-[10px] sm:text-[11px] text-on-surface-variant/85 font-body-sm leading-normal">
                  {getLocalized(log.orderDetails)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Indicator Dots & Slide Counter */}
        <div className="px-4 sm:px-6 md:px-margin-desktop max-w-container-max mx-auto flex items-center justify-between sm:justify-center gap-3 mt-4">
          {/* Mobile slide counter (e.g. 01 / 04) */}
          <span className="sm:hidden font-label-caps text-[11px] text-on-surface-variant/70 tracking-widest">
            0{activeIndex + 1} / 0{logs.length}
          </span>

          {/* Dots Indicator */}
          <div className="flex items-center gap-1.5">
            {logs.map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollToIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-6 bg-primary"
                    : "w-1.5 bg-[#D1CCC4] hover:bg-primary/40"
                }`}
              />
            ))}
          </div>

          {/* Mobile Swipe Hint */}
          <span className="sm:hidden font-label-caps text-[10px] text-primary tracking-widest uppercase">
            Geser →
          </span>
        </div>
      </div>
    </section>
  );
}
