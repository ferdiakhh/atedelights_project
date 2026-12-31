"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";
import { translations } from "@/data/translations";
import PhotoCarousel from "@/components/PhotoCarousel";

const FALLBACK_HERO_CAROUSEL = [
  "/images/products/slice-cheesecake.jpg",
  "/images/products/baby-cheesecake-box.jpg",
  "/images/products/tiramisu.jpg",
  "/images/about_hampers.jpg",
];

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

  const heroImages = useMemo(() => {
    if (Array.isArray(heroContent?.images) && heroContent.images.length > 0) {
      const cleaned = heroContent.images.map((u) => u.trim()).filter(Boolean);
      if (cleaned.length > 0) return cleaned;
    }
    return [imageUrl, ...FALLBACK_HERO_CAROUSEL.filter((u) => u !== imageUrl)];
  }, [heroContent?.images, imageUrl]);
  const socialProofText =
    heroContent?.socialProof?.[language] ||
    translations.socialProof.batchSoldOut[language];
  const halalTrustText = translations.socialProof.halalBekasi[language];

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
    <section className="px-4 sm:px-6 md:px-margin-desktop pt-3 pb-5 sm:pt-4 sm:pb-6 md:pt-6 lg:py-8 min-h-[calc(100svh-76px)] sm:min-h-[calc(100svh-86px)] flex flex-col justify-between lg:justify-center lg:mb-6">
      <div className="w-full max-w-container-max mx-auto flex-1 lg:flex-none flex flex-col">
        {/* MOBILE VIEW (< lg): Full-Screen Photo-First Boutique Pastel Card (@atedelights.bks) */}
        <div className="flex flex-col items-center text-center flex-1 justify-between lg:hidden">
          <div className="w-full flex flex-col items-center flex-1 justify-center">
            {/* Outer Pastel Boutique Frame */}
            <div className="w-full max-w-[400px] mx-auto rounded-[28px] bg-gradient-to-b from-[#DCE8F8] via-[#E8F0FA] to-[#FFF8DF]/70 p-2.5 border border-[#C7DAF0] shadow-[0_12px_32px_-12px_rgba(13,59,132,0.16)]">
              {/* Inner Photo Container (Auto-Carousel + Swipe) */}
              <div className="relative h-[45svh] min-h-[300px] max-h-[430px] w-full rounded-[21px] overflow-hidden bg-[#F5F2EC] group">
                <PhotoCarousel
                  images={heroImages}
                  alt={imageAlt}
                  priority
                  sizes="(max-width: 640px) 380px, 400px"
                  autoPlayMs={3800}
                  interactive
                  showDots
                  showArrows={false}
                  dotPosition="bottom-left"
                />

                {/* Floating Sticker Badge (Top-Left inside photo) */}
                <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 bg-[#FFF7DC]/95 backdrop-blur-sm border border-[#EBD89A] px-3 py-1 rounded-full shadow-sm max-w-[calc(100%-24px)]">
                  <span className="text-amber-500 text-[10px] leading-none flex-shrink-0">
                    ★
                  </span>
                  <span className="font-label-caps text-[9.5px] tracking-[0.12em] text-[#1c1b1b] font-semibold truncate">
                    {socialProofText}
                  </span>
                </div>

                {/* Floating Trust Micro-Pill (Bottom-Right inside photo) */}
                <div className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 bg-white/[0.92] backdrop-blur-md border border-[#DCE7F5] px-2.5 py-1 rounded-full shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span className="font-label-caps text-[9px] tracking-[0.12em] text-primary font-semibold whitespace-nowrap">
                    {halalTrustText}
                  </span>
                </div>
              </div>
            </div>

            {/* Editorial Headline */}
            <h1
              className="font-headline-lg text-[32px] sm:text-[38px] leading-[1.12] tracking-tight text-[#1c1b1b] mt-5 mb-2.5 max-w-[360px]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              <span>{titleLine1}</span>{" "}
              <span className="text-[#0d3b84] italic">{titleLine2}</span>
            </h1>

            {/* Complete, Clean Description (No mid-word clipping) */}
            <p className="font-body-md text-[13.5px] sm:text-[14.5px] text-on-surface-variant leading-[1.55] max-w-[340px] mx-auto mb-5">
              {desc}
            </p>

            {/* Modern Pill CTA Row */}
            <div className="w-full max-w-[360px] mx-auto flex items-center gap-2.5">
              <Link
                href="/#collection"
                className="flex-[1.35] bg-primary text-white font-label-caps font-semibold text-[10.5px] tracking-[0.16em] py-3.5 px-4 rounded-full shadow-md shadow-primary/20 hover:opacity-95 active:scale-[0.98] transition-all text-center whitespace-nowrap"
              >
                {exploreBtn}
              </Link>
              <a
                className="flex-1 bg-[#FFF8DF] border border-[#E6D69E] text-primary font-label-caps font-semibold text-[10.5px] tracking-[0.13em] py-3.5 px-3.5 rounded-full hover:bg-[#FFF2C4] active:scale-[0.98] transition-all text-center whitespace-nowrap"
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {isBatchClosed
                  ? language === "en"
                    ? "Inquire PO →"
                    : "Tanya PO →"
                  : language === "en"
                  ? "Chat WA →"
                  : "Chat Minte →"}
              </a>
            </div>
          </div>

          {/* Subtle Scroll Cue anchoring the full-screen Hero */}
          <Link
            href="/#collection"
            className="mt-4 inline-flex items-center gap-1.5 font-label-caps text-[9.5px] tracking-[0.2em] text-on-surface-variant/65 hover:text-primary transition-colors uppercase py-1"
          >
            <span>
              {language === "id" ? "Gulir lihat menu" : "Scroll to explore"}
            </span>
            <span className="text-[11px] leading-none animate-bounce">↓</span>
          </Link>
        </div>

        {/* DESKTOP VIEW (lg:grid): Harmonized 2-Column Boutique Pastel Layout */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-12 xl:gap-16 items-center">
          <div className="flex flex-col justify-center">
            <span className="font-label-caps text-[11px] tracking-[0.2em] text-primary/80 font-semibold mb-3 block">
              {tag}
            </span>

            {/* Harmonized Butter-Cream Social Proof Pill */}
            <div className="inline-flex items-center gap-2 bg-[#FFF7DC] border border-[#EBD89A] px-3.5 py-1.5 rounded-full shadow-sm w-fit mb-5">
              <span className="text-amber-500 text-xs">★</span>
              <span className="font-label-caps text-[10px] tracking-[0.15em] text-primary font-semibold">
                {socialProofText}
              </span>
              <span className="text-on-surface-variant/40 text-xs">·</span>
              <span className="font-label-caps text-[10px] tracking-[0.14em] text-[#1c1b1b]/80 font-medium">
                {halalTrustText}
              </span>
            </div>

            <h1 className="font-display-xl text-[54px] xl:text-[68px] leading-[1.1] tracking-tight text-[#1c1b1b] mb-5">
              {titleLine1}
              <br />
              <span className="text-[#0d3b84] italic">{titleLine2}</span>
            </h1>
            <p className="font-body-lg text-[16px] xl:text-[17px] leading-relaxed text-on-surface-variant mb-8 max-w-lg">
              {desc}
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/#collection"
                className="bg-primary text-white font-label-caps font-semibold text-[11px] tracking-[0.2em] px-8 py-3.5 rounded-full hover:opacity-95 active:scale-[0.99] transition-all inline-block text-center shadow-md shadow-primary/20"
              >
                {exploreBtn}
              </Link>
              <a
                className="bg-[#FFF8DF] border border-[#E6D69E] text-primary font-label-caps font-semibold text-[11px] tracking-[0.14em] px-6 py-3.5 rounded-full hover:bg-[#FFF2C4] active:scale-[0.99] transition-all inline-block text-center"
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {chatBtn}
              </a>
            </div>
          </div>

          <div className="flex justify-end items-center">
            {/* Desktop Boutique Pastel Photo Frame */}
            <div className="w-full max-w-[460px] xl:max-w-[490px] rounded-[34px] bg-gradient-to-b from-[#DCE8F8] via-[#E8F0FA] to-[#FFF8DF]/75 p-3.5 border border-[#C7DAF0] shadow-[0_18px_44px_-16px_rgba(13,59,132,0.18)]">
              <div className="relative h-[min(500px,calc(100vh-170px))] w-full rounded-[24px] overflow-hidden bg-[#F5F2EC] group">
                <PhotoCarousel
                  images={heroImages}
                  alt={imageAlt}
                  priority
                  sizes="50vw"
                  autoPlayMs={4200}
                  interactive
                  showDots
                  showArrows
                  dotPosition="bottom-left"
                />

                {/* Floating Butter-Cream Sticker Badge */}
                <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 bg-[#FFF7DC]/95 backdrop-blur-sm border border-[#EBD89A] px-3.5 py-1.5 rounded-full shadow-sm">
                  <span className="text-amber-500 text-xs leading-none">★</span>
                  <span className="font-label-caps text-[10px] tracking-[0.13em] text-[#1c1b1b] font-semibold">
                    {socialProofText}
                  </span>
                </div>

                {/* Floating Trust Micro-Pill */}
                <div className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 bg-white/[0.92] backdrop-blur-md border border-[#DCE7F5] px-3 py-1.5 rounded-full shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span className="font-label-caps text-[10px] tracking-[0.13em] text-primary font-semibold">
                    {halalTrustText}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
