"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function Hero() {
  const { language } = useLanguage();
  const [heroData, setHeroData] = useState({
    tag: translations.hero.tag,
    titleLine1: translations.hero.titleLine1,
    titleLine2: translations.hero.titleLine2,
    desc: translations.hero.desc,
    exploreBtn: translations.hero.exploreBtn,
    chatBtn: translations.hero.chatBtn,
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCgYrms0fo2la7sdeI0_Cp_it_u9Cz1SXJyJDZ_F63NvYBTs9KiUiIbgu9hiFr-jLxOkQLp2ZDNVbxWdFwxa8h70zJfqt3BPyeaMFgdbj1beYlIlIqMxBkcUNnhkC0Ux8LmL9lQsfUmP9aLhzuGdzjhYcDX3ZkjyEP7Pfg34M1SnnbfOasV5NeH5qgcdD-RbxnSZPo-m3VQhPjvfxibPgpfJSYCqpnl21tp-NANcbr3O-fhX7RQ9spHig",
    imageAlt:
      "High-end editorial food photography of a single blue-glazed entremet pastry on a minimal cream ceramic plate.",
  });
  const [whatsappNumber, setWhatsappNumber] = useState("6281234567890");

  useEffect(() => {
    async function fetchHeroAndSettings() {
      try {
        const [contentRes, settingsRes] = await Promise.all([
          fetch("/api/content").catch(() => null),
          fetch("/api/settings").catch(() => null),
        ]);

        if (contentRes && contentRes.ok) {
          const contentJson = await contentRes.json();
          if (contentJson.success && contentJson.data?.hero) {
            setHeroData((prev) => ({
              ...prev,
              ...contentJson.data.hero,
            }));
          }
        }

        if (settingsRes && settingsRes.ok) {
          const settingsJson = await settingsRes.json();
          if (settingsJson.success && settingsJson.data) {
            if (settingsJson.data.whatsappNumber) {
              setWhatsappNumber(settingsJson.data.whatsappNumber.replace(/[^0-9]/g, ""));
            }
            if (settingsJson.data.activeBatch) {
              setActiveBatch(settingsJson.data.activeBatch);
            }
          }
        }
      } catch (err) {
        // Fallback to defaults
      }
    }
    fetchHeroAndSettings();
  }, []);

  const [activeBatch, setActiveBatch] = useState<any>(null);

  const t = heroData;

  const bName = activeBatch?.name || "PO BATCH 2";
  const dWin = activeBatch?.deliveryWindow || (language === "en" ? "Fri & Sat" : "Jumat & Sabtu");

  const waMessage =
    language === "en"
      ? encodeURIComponent(`Hello Ate Cake Delights (@atedelights.co), I would like to inquire about joining Pre-Order ${bName} (Delivery: ${dWin}).`)
      : encodeURIComponent(`Halo Ate Cake Delights (@atedelights.co), saya ingin tanya menu dan ketersediaan slot Pre-Order ${bName} (Pengiriman: ${dWin}).`);

  const waLink = `https://wa.me/${whatsappNumber}?text=${waMessage}`;

  return (
    <section className="px-4 sm:px-6 md:px-margin-desktop pt-4 pb-8 sm:pt-6 sm:pb-12 lg:py-6 lg:min-h-[calc(100vh-64px)] lg:flex lg:flex-col lg:justify-center lg:mb-6">
      <div className="w-full max-w-container-max mx-auto">
        {/* MOBILE VIEW (< lg): Natural Editorial Flow (Centered) */}
        <div className="flex flex-col items-center text-center lg:hidden">
          {/* Subtle Tagline */}
          <span className="font-label-caps text-[10px] sm:text-[11px] tracking-[0.22em] text-primary font-semibold mb-2 block uppercase">
            {t.tag[language]}
          </span>

          {/* Heading */}
          <h1
            className="font-headline-lg text-[30px] sm:text-[36px] leading-[1.14] text-on-surface mb-3 tracking-tight max-w-sm"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t.titleLine1[language]} {t.titleLine2[language]}
          </h1>

          {/* The Star: Arch Pastry Frame */}
          <div className="relative h-[280px] sm:h-[330px] w-[230px] sm:w-[270px] rounded-t-full border border-[#E5E2DC] overflow-hidden shadow-md my-3 bg-white flex-shrink-0">
            <Image
              src={t.imageUrl}
              alt={t.imageAlt || "Ate Cake Delights Star Pastry"}
              fill
              priority
              sizes="(max-width: 640px) 240px, 280px"
              className="object-cover"
            />
          </div>

          {/* Short Appetizing Description */}
          <p className="font-body-md text-[13.5px] sm:text-[14px] text-on-surface-variant leading-relaxed mb-4 max-w-xs sm:max-w-sm">
            {t.desc[language]}
          </p>

          {/* Dual Action Buttons */}
          <div className="flex items-center justify-center gap-2.5 w-full max-w-[320px]">
            <Link
              href="/#collection"
              className="flex-1 bg-primary text-white font-label-caps text-[10.5px] tracking-[0.16em] py-2.5 px-3.5 rounded-full shadow-sm hover:opacity-90 active:scale-95 transition-all text-center whitespace-nowrap"
            >
              {t.exploreBtn[language]}
            </Link>
            <a
              className="flex-1 border border-[#E5E2DC] bg-white text-on-surface hover:text-primary font-label-caps text-[10.5px] tracking-[0.14em] py-2.5 px-3.5 rounded-full transition-all text-center whitespace-nowrap shadow-2xs hover:border-primary/40 active:scale-95"
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              {language === "en" ? "Chat WA →" : "Chat WA →"}
            </a>
          </div>
        </div>

        {/* DESKTOP VIEW (lg:grid): Original 2-Column Balanced Layout */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-12 xl:gap-16 items-center">
          <div className="flex flex-col justify-center">
            <span className="font-label-caps text-[11px] tracking-[0.2em] text-on-surface mb-4 block">
              {t.tag[language]}
            </span>
            <h1 className="font-display-xl text-[54px] xl:text-[68px] leading-[1.12] text-on-surface mb-5">
              {t.titleLine1[language]}
              <br />
              {t.titleLine2[language]}
            </h1>
            <p className="font-body-lg text-[16px] xl:text-[17px] leading-relaxed text-on-surface-variant mb-8 max-w-lg">
              {t.desc[language]}
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/#collection"
                className="bg-primary text-white font-label-caps text-[11px] tracking-[0.2em] px-8 py-3.5 rounded-full hover:bg-opacity-90 transition-colors inline-block text-center shadow-sm"
              >
                {t.exploreBtn[language]}
              </Link>
              <a
                className="font-cta text-cta text-on-surface hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1"
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.chatBtn[language]}
              </a>
            </div>
          </div>

          <div className="flex justify-end items-center">
            <div className="relative h-[min(520px,calc(100vh-140px))] w-full max-w-[440px] xl:max-w-[460px] rounded-t-full border border-[#E5E2DC] overflow-hidden shadow-sm">
              <Image
                src={t.imageUrl}
                alt={t.imageAlt || "Ate Cake Delights Star Pastry"}
                fill
                priority
                sizes="50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

