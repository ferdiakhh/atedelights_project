"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";
import { translations } from "@/data/translations";

export default function CustomCakeSection() {
  const { language } = useLanguage();
  const { whatsappNumber, settings } = useStore();
  const t = translations.customCake;
  const isBatchClosed = settings.activeBatch?.status === "closed";

  const generalWaLink = `https://wa.me/${whatsappNumber}?text=${t.waMessage(
    language
  )}`;

  return (
    <section
      id="custom-cake"
      className="scroll-mt-20 sm:scroll-mt-24 py-14 lg:py-22 px-margin-mobile md:px-margin-desktop bg-[#FAF9F6] border-t border-[#E5E2DC]"
    >
      <div className="max-w-container-max mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-px w-6 bg-primary/40" />
            <span className="font-label-caps text-[10px] sm:text-[11px] tracking-[0.22em] text-primary font-semibold uppercase">
              {t.tag[language]}
            </span>
            <span className="h-px w-6 bg-primary/40" />
          </div>

          <h2
            className="font-headline-lg text-headline-lg-mobile md:text-[38px] text-on-surface mb-3 tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t.title[language]}
          </h2>

          <p className="font-body-md text-on-surface-variant text-[14.5px] sm:text-[15.5px] leading-relaxed mb-5">
            {t.subtitle[language]}
          </p>

          {/* Always-Open Custom Cake Highlight Pill */}
          <div className="inline-flex items-center gap-2 bg-white border border-primary/25 px-4 py-2 rounded-full shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
            <span className="font-label-caps text-[10px] sm:text-[10.5px] tracking-[0.14em] text-primary font-semibold">
              {isBatchClosed
                ? language === "id"
                  ? "KONSULTASI CUSTOM CAKE TETAP BUKA MESKI PO MINGGUAN ISTIRAHAT"
                  : "CUSTOM CAKE CONSULTATIONS OPEN EVEN WHILE WEEKLY PO RESTS"
                : language === "id"
                ? "KONSULTASI CUSTOM CAKE TERBUKA KAPAN SAJA VIA WHATSAPP"
                : "CUSTOM CAKE CONSULTATIONS OPEN ANYTIME VIA WHATSAPP"}
            </span>
          </div>
        </div>

        {/* Custom Cake Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {t.items.map((item) => {
            const itemWaLink = `https://wa.me/${whatsappNumber}?text=${t.waMessage(
              language,
              item.name[language]
            )}`;

            return (
              <article
                key={item.id}
                className="flex flex-col h-full group bg-white border border-[#E5E2DC] rounded-sm p-4 transition-all duration-300 hover:shadow-lg hover:border-primary/40"
              >
                <div className="relative h-64 sm:h-72 overflow-hidden mb-5 bg-[#f5f3f0]">
                  <Image
                    src={item.imageUrl}
                    alt={item.name[language]}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Editorial Badge */}
                  <div className="absolute top-3 left-3 bg-white/92 backdrop-blur-xs border border-[#E5E2DC] px-2.5 py-1 rounded-full shadow-2xs">
                    <span className="font-label-caps text-[9px] tracking-[0.16em] text-primary font-semibold uppercase">
                      {item.badge[language]}
                    </span>
                  </div>

                  {/* Size Pill */}
                  <div className="absolute bottom-3 right-3 bg-primary/90 text-white px-3 py-1 rounded-full shadow-xs">
                    <span className="font-label-caps text-[9.5px] tracking-[0.16em] font-semibold">
                      {item.size}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col flex-grow text-center px-1">
                  <h3
                    className="font-headline-md text-xl md:text-[22px] text-on-surface mb-2 group-hover:text-primary transition-colors leading-snug"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {item.name[language]}
                  </h3>

                  <p className="font-body-md text-[13.5px] text-on-surface-variant leading-relaxed mb-5 flex-grow">
                    {item.desc[language]}
                  </p>

                  <a
                    href={itemWaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto pt-3.5 border-t border-[#F0EFEB] flex items-center justify-center gap-1.5 font-label-caps text-[10.5px] tracking-[0.2em] text-primary uppercase font-semibold hover:opacity-75 transition-opacity"
                  >
                    <span>
                      {language === "id"
                        ? "Konsultasi via WhatsApp"
                        : "Inquire via WhatsApp"}
                    </span>
                    <span className="text-xs group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom General Custom Cake Consultation Banner */}
        <div className="mt-10 lg:mt-12 bg-white border border-[#E5E2DC] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xs">
          <div className="text-center md:text-left max-w-xl">
            <span className="font-label-caps text-[10px] tracking-[0.2em] text-primary font-semibold uppercase block mb-1.5">
              {language === "id"
                ? "ULANG TAHUN · HAMPERS · HARI SPESIAL"
                : "BIRTHDAYS · GIFTING · SPECIAL MOMENTS"}
            </span>
            <p className="font-body-md text-[14px] sm:text-[15px] text-on-surface-variant leading-relaxed">
              {t.note[language]}
            </p>
          </div>

          <a
            href={generalWaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-white font-label-caps text-[11px] tracking-[0.18em] px-7 py-3.5 rounded-full hover:opacity-90 active:scale-[0.99] transition-all shadow-sm whitespace-nowrap flex-shrink-0"
          >
            {t.cta[language]}
          </a>
        </div>
      </div>
    </section>
  );
}
