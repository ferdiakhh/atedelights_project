"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";
import { translations } from "@/data/translations";

export default function Hero() {
  const { language } = useLanguage();
  const { content, settings, whatsappNumber, instagramHandle } = useStore();

  const heroContent = content.hero;
  const activeBatch = settings.activeBatch;
  const isBatchClosed = activeBatch?.status === "closed";

  const tag = heroContent?.tag?.[language] || translations.hero.tag[language];
  const titleLine1 =
    heroContent?.titleLine1?.[language] ||
    translations.hero.titleLine1[language];
  const titleLine2 =
    heroContent?.titleLine2?.[language] ||
    translations.hero.titleLine2[language];
  const desc =
    heroContent?.desc?.[language] || translations.hero.desc[language];
  const exploreBtn =
    heroContent?.exploreBtn?.[language] ||
    translations.hero.exploreBtn[language];
  const chatBtn = isBatchClosed
    ? language === "en"
      ? "Next Batch / Custom Cake →"
      : "Tanya Jadwal PO / Custom Cake →"
    : heroContent?.chatBtn?.[language] || translations.hero.chatBtn[language];
  const imageUrl =
    heroContent?.imageUrl || "/images/products/slice-cheesecake.jpg";
  const imageAlt =
    heroContent?.imageAlt ||
    "Handcrafted Basque Cheesecake and artisanal halal pastries by Ate Cake Delights.";
  const socialProof =
    heroContent?.socialProof?.[language] ||
    translations.socialProof.batchSoldOut[language];

  const bName = activeBatch?.name || "PO BATCH";
  const dWin =
    activeBatch?.deliveryWindow ||
    (language === "en" ? "Fri & Sat" : "Jumat & Sabtu");

  const waMessage = isBatchClosed
    ? language === "en"
      ? encodeURIComponent(
          `Hello Ate Cake Delights (${instagramHandle}), I would like to ask about the next Pre-Order batch schedule or consult about a Custom Cake.`
        )
      : encodeURIComponent(
          `Halo Ate Cake Delights (${instagramHandle}), saya ingin tanya jadwal Pre-Order batch berikutnya atau konsultasi Custom Cake.`
        )
    : language === "en"
    ? encodeURIComponent(
        `Hello Ate Cake Delights (${instagramHandle}), I would like to inquire about joining Pre-Order ${bName} (Delivery: ${dWin}).`
      )
    : encodeURIComponent(
        `Halo Ate Cake Delights (${instagramHandle}), saya ingin tanya menu dan ketersediaan slot Pre-Order ${bName} (Pengiriman: ${dWin}).`
      );

  const waLink = `https://wa.me/${whatsappNumber}?text=${waMessage}`;

  return (
    <section className="px-4 sm:px-6 md:px-margin-desktop pt-4 pb-8 sm:pt-6 sm:pb-12 lg:py-6 lg:min-h-[calc(100vh-64px)] lg:flex lg:flex-col lg:justify-center lg:mb-6">
      <div className="w-full max-w-container-max mx-auto">
        {/* MOBILE VIEW (< lg): Natural Editorial Flow (Centered) */}
        <div className="flex flex-col items-center text-center lg:hidden">
          {/* Subtle Tagline */}
          <span className="font-label-caps text-[10px] sm:text-[11px] tracking-[0.22em] text-primary font-semibold mb-2 block uppercase">
            {tag}
          </span>

          {/* Social Proof Pill */}
          <div className="inline-flex items-center gap-1.5 bg-white border border-[#E5E2DC] px-3 py-1 rounded-full shadow-2xs mb-3">
            <span className="text-amber-500 text-[10px]">★</span>
            <span className="font-label-caps text-[9.5px] tracking-[0.14em] text-on-surface font-semibold">
              {socialProof}
            </span>
          </div>

          {/* Heading */}
          <h1
            className="font-headline-lg text-[30px] sm:text-[36px] leading-[1.14] text-on-surface mb-3 tracking-tight max-w-sm"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {titleLine1} {titleLine2}
          </h1>

          {/* The Star: Arch Pastry Frame */}
          <div className="relative h-[280px] sm:h-[330px] w-[230px] sm:w-[270px] rounded-t-full border border-[#E5E2DC] overflow-hidden shadow-md my-3 bg-white flex-shrink-0">
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              priority
              sizes="(max-width: 640px) 240px, 280px"
              className="object-cover"
              unoptimized={imageUrl.startsWith("http")}
            />
          </div>

          {/* Short Appetizing Description */}
          <p className="font-body-md text-[13.5px] sm:text-[14px] text-on-surface-variant leading-relaxed mb-4 max-w-xs sm:max-w-sm">
            {desc}
          </p>

          {/* Dual Action Buttons */}
          <div className="flex items-center justify-center gap-2.5 w-full max-w-[320px]">
            <Link
              href="/#collection"
              className="flex-1 bg-primary text-white font-label-caps text-[10.5px] tracking-[0.16em] py-2.5 px-3.5 rounded-full shadow-sm hover:opacity-90 active:scale-95 transition-all text-center whitespace-nowrap"
            >
              {exploreBtn}
            </Link>
            <a
              className="flex-1 border border-[#E5E2DC] bg-white text-on-surface hover:text-primary font-label-caps text-[10.5px] tracking-[0.14em] py-2.5 px-3.5 rounded-full transition-all text-center whitespace-nowrap shadow-2xs hover:border-primary/40 active:scale-95"
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              {isBatchClosed
                ? language === "en"
                  ? "Inquire WA →"
                  : "Tanya PO / WA →"
                : "Chat WA →"}
            </a>
          </div>
        </div>

        {/* DESKTOP VIEW (lg:grid): Original 2-Column Balanced Layout */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-12 xl:gap-16 items-center">
          <div className="flex flex-col justify-center">
            <span className="font-label-caps text-[11px] tracking-[0.2em] text-on-surface mb-3 block">
              {tag}
            </span>

            {/* Social Proof Pill */}
            <div className="inline-flex items-center gap-2 bg-white border border-[#E5E2DC] px-3.5 py-1.5 rounded-full shadow-2xs w-fit mb-5">
              <span className="text-amber-500 text-xs">★</span>
              <span className="font-label-caps text-[10px] tracking-[0.15em] text-primary font-semibold">
                {socialProof}
              </span>
              <span className="text-on-surface-variant/40 text-xs">·</span>
              <span className="font-label-caps text-[10px] tracking-[0.14em] text-on-surface-variant">
                {translations.socialProof.halalBekasi[language]}
              </span>
            </div>

            <h1 className="font-display-xl text-[54px] xl:text-[68px] leading-[1.12] text-on-surface mb-5">
              {titleLine1}
              <br />
              {titleLine2}
            </h1>
            <p className="font-body-lg text-[16px] xl:text-[17px] leading-relaxed text-on-surface-variant mb-8 max-w-lg">
              {desc}
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/#collection"
                className="bg-primary text-white font-label-caps text-[11px] tracking-[0.2em] px-8 py-3.5 rounded-full hover:bg-opacity-90 transition-colors inline-block text-center shadow-sm"
              >
                {exploreBtn}
              </Link>
              <a
                className="font-cta text-cta text-on-surface hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1"
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {chatBtn}
              </a>
            </div>
          </div>

          <div className="flex justify-end items-center">
            <div className="relative h-[min(520px,calc(100vh-140px))] w-full max-w-[440px] xl:max-w-[460px] rounded-t-full border border-[#E5E2DC] overflow-hidden shadow-sm">
              <Image
                src={imageUrl}
                alt={imageAlt}
                fill
                priority
                sizes="50vw"
                className="object-cover"
                unoptimized={imageUrl.startsWith("http")}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
