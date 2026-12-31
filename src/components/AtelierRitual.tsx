"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function AtelierRitual() {
  const { language } = useLanguage();
  const [howToOrderData, setHowToOrderData] = useState({
    badge: translations.atelier.badge,
    quote: translations.atelier.quote,
    step1Tag: translations.atelier.step1Tag,
    step1Title: translations.atelier.step1Title,
    step1Desc: translations.atelier.step1Desc,
    step2Tag: translations.atelier.step2Tag,
    step2Title: translations.atelier.step2Title,
    step2Desc: translations.atelier.step2Desc,
    step3Tag: translations.atelier.step3Tag,
    step3Title: translations.atelier.step3Title,
    step3Desc: translations.atelier.step3Desc,
    cta: translations.atelier.cta,
  });
  const [whatsappNumber, setWhatsappNumber] = useState("6281234567890");

  useEffect(() => {
    async function fetchContentAndSettings() {
      try {
        const [contentRes, settingsRes] = await Promise.all([
          fetch("/api/content").catch(() => null),
          fetch("/api/settings").catch(() => null),
        ]);

        if (contentRes && contentRes.ok) {
          const contentJson = await contentRes.json();
          if (contentJson.success && contentJson.data?.howToOrder) {
            const hto = contentJson.data.howToOrder;
            setHowToOrderData((prev) => ({
              ...prev,
              badge: hto.badge || prev.badge,
              quote: hto.quote || prev.quote,
              step1Title: hto.step1Title || prev.step1Title,
              step1Desc: hto.step1Desc || prev.step1Desc,
              step2Title: hto.step2Title || prev.step2Title,
              step2Desc: hto.step2Desc || prev.step2Desc,
              step3Title: hto.step3Title || prev.step3Title,
              step3Desc: hto.step3Desc || prev.step3Desc,
              cta: hto.cta || prev.cta,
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
        // Fallback to default
      }
    }
    fetchContentAndSettings();
  }, []);

  const [activeBatch, setActiveBatch] = useState<any>(null);

  const t = howToOrderData;

  const bName = activeBatch?.name || "PO BATCH 2";
  const waConsultMessage =
    language === "en"
      ? encodeURIComponent(`Hello Ate Cake Delights (@atedelights.co), I would like to consult about Pre-Order ${bName} slots and delivery.`)
      : encodeURIComponent(`Halo Ate Cake Delights (@atedelights.co), saya ingin konsultasi dan tanya slot Pre-Order ${bName}.`);

  const waConsultLink = `https://wa.me/${whatsappNumber}?text=${waConsultMessage}`;

  return (
    <section
      id="how-to-order"
      className="scroll-mt-16 sm:scroll-mt-20 py-14 lg:py-20 px-margin-mobile md:px-margin-desktop bg-white border-t border-[#E5E2DC]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-container-max mx-auto">
        {/* Visual Storytelling Photo */}
        <div className="h-[360px] sm:h-[440px] lg:h-[520px] relative overflow-hidden rounded-sm shadow-sm">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAPFIHLmP_Y5RAbi5Kai_JGWTYdlO3Az-iBV3P1J8HlZKNaHLrC_oTq4oWCMYJ8DdHXo5UWAFoXhYILltYqsI-2tw3cdIosu3Enj68mTpCwza-P12m-vG3JRi6CBcgtIkLxRpTMHT6CWmhMeHbfczeu2goMH-_kPqOlqYozmQRJQm-At_thlRv1iFu28U18zSRaOC_wuOefTfyclbV6sLb2KmF5TrLc3K1ZFWhfuBSINNrFvU6c5j4uA"
            alt="Warm black and white photography of professional baker crafting dough with care."
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* How to Order Steps */}
        <div className="flex flex-col justify-center max-w-lg lg:ml-6">
          {/* Section Tag */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-primary text-[10px] sm:text-[11px] font-label-caps tracking-[0.2em] uppercase font-semibold">
              {t.badge[language]}
            </span>
            <span className="h-px w-8 bg-primary/40" />
          </div>

          <h2
            className="font-headline-lg text-[22px] sm:text-[26px] lg:text-[30px] leading-[1.3] text-on-surface mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t.quote[language]}
          </h2>

          <div className="space-y-4 sm:space-y-5">
            {/* Step 1 */}
            <div className="border-t border-[#E5E2DC] pt-4">
              <div className="flex items-center gap-3 mb-1">
                <span className="font-label-caps text-[11px] text-primary font-bold tracking-[0.2em]">
                  {t.step1Tag}
                </span>
                <h3
                  className="font-headline-md text-lg sm:text-xl lg:text-[21px] text-on-surface"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {t.step1Title[language]}
                </h3>
              </div>
              <p className="text-[13px] sm:text-[14px] text-on-surface-variant font-body-md pl-7 leading-relaxed">
                {t.step1Desc[language]}
              </p>
            </div>

            {/* Step 2 */}
            <div className="border-t border-[#E5E2DC] pt-4">
              <div className="flex items-center gap-3 mb-1">
                <span className="font-label-caps text-[11px] text-primary font-bold tracking-[0.2em]">
                  {t.step2Tag}
                </span>
                <h3
                  className="font-headline-md text-lg sm:text-xl lg:text-[21px] text-on-surface"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {t.step2Title[language]}
                </h3>
              </div>
              <p className="text-[13px] sm:text-[14px] text-on-surface-variant font-body-md pl-7 leading-relaxed">
                {t.step2Desc[language]}
              </p>
            </div>

            {/* Step 3 */}
            <div className="border-t border-[#E5E2DC] pt-4">
              <div className="flex items-center gap-3 mb-1">
                <span className="font-label-caps text-[11px] text-primary font-bold tracking-[0.2em]">
                  {t.step3Tag}
                </span>
                <h3
                  className="font-headline-md text-lg sm:text-xl lg:text-[21px] text-on-surface"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {t.step3Title[language]}
                </h3>
              </div>
              <p className="text-[13px] sm:text-[14px] text-on-surface-variant font-body-md pl-7 leading-relaxed">
                {t.step3Desc[language]}
              </p>
            </div>
          </div>

          {/* Quick Consultation Link */}
          <div className="pt-6 border-t border-[#E5E2DC]/60 mt-4">
            <a
              href={waConsultLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:opacity-80 font-label-caps text-[11px] tracking-[0.18em] border-b border-primary/60 hover:border-primary pb-0.5 transition-all"
            >
              <span>{t.cta[language]}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
