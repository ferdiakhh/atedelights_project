"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";
import { translations } from "@/data/translations";

export default function AtelierRitual() {
  const { language } = useLanguage();
  const { content, settings, whatsappNumber, instagramHandle } = useStore();

  const hto = content.howToOrder;
  const fallback = translations.atelier;
  const paymentT = translations.payment;

  const activeBatch = settings.activeBatch;
  const isBatchClosed = activeBatch?.status === "closed";

  const badge = hto?.badge?.[language] || fallback.badge[language];
  const quote = hto?.quote?.[language] || fallback.quote[language];
  const step1Title =
    hto?.step1Title?.[language] || fallback.step1Title[language];
  const step1Desc = hto?.step1Desc?.[language] || fallback.step1Desc[language];
  const step2Title =
    hto?.step2Title?.[language] || fallback.step2Title[language];
  const step2Desc = hto?.step2Desc?.[language] || fallback.step2Desc[language];
  const step3Title =
    hto?.step3Title?.[language] || fallback.step3Title[language];
  const step3Desc = hto?.step3Desc?.[language] || fallback.step3Desc[language];
  const cta = hto?.cta?.[language] || fallback.cta[language];

  const bName = activeBatch?.name || "PO BATCH";
  const waConsultMessage = isBatchClosed
    ? language === "en"
      ? encodeURIComponent(
          `Hello Ate Cake Delights (${instagramHandle}), I would like to ask about the next Pre-Order batch schedule or consult about a Custom Cake.`
        )
      : encodeURIComponent(
          `Halo Ate Cake Delights (${instagramHandle}), saya ingin tanya jadwal Pre-Order batch berikutnya atau konsultasi Custom Cake.`
        )
    : language === "en"
    ? encodeURIComponent(
        `Hello Ate Cake Delights (${instagramHandle}), I would like to consult about Pre-Order ${bName} slots and delivery.`
      )
    : encodeURIComponent(
        `Halo Ate Cake Delights (${instagramHandle}), saya ingin konsultasi dan tanya slot Pre-Order ${bName}.`
      );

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
              {badge}
            </span>
            <span className="h-px w-8 bg-primary/40" />
          </div>

          <h2
            className="font-headline-lg text-[22px] sm:text-[26px] lg:text-[30px] leading-[1.3] text-on-surface mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {quote}
          </h2>

          <div className="space-y-4 sm:space-y-5">
            {/* Step 1 */}
            <div className="border-t border-[#E5E2DC] pt-4">
              <div className="flex items-center gap-3 mb-1">
                <span className="font-label-caps text-[11px] text-primary font-bold tracking-[0.2em]">
                  {fallback.step1Tag}
                </span>
                <h3
                  className="font-headline-md text-lg sm:text-xl lg:text-[21px] text-on-surface"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {step1Title}
                </h3>
              </div>
              <p className="text-[13px] sm:text-[14px] text-on-surface-variant font-body-md pl-7 leading-relaxed">
                {step1Desc}
              </p>
            </div>

            {/* Step 2 */}
            <div className="border-t border-[#E5E2DC] pt-4">
              <div className="flex items-center gap-3 mb-1">
                <span className="font-label-caps text-[11px] text-primary font-bold tracking-[0.2em]">
                  {fallback.step2Tag}
                </span>
                <h3
                  className="font-headline-md text-lg sm:text-xl lg:text-[21px] text-on-surface"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {step2Title}
                </h3>
              </div>
              <p className="text-[13px] sm:text-[14px] text-on-surface-variant font-body-md pl-7 leading-relaxed">
                {step2Desc}
              </p>
            </div>

            {/* Step 3 */}
            <div className="border-t border-[#E5E2DC] pt-4">
              <div className="flex items-center gap-3 mb-1">
                <span className="font-label-caps text-[11px] text-primary font-bold tracking-[0.2em]">
                  {fallback.step3Tag}
                </span>
                <h3
                  className="font-headline-md text-lg sm:text-xl lg:text-[21px] text-on-surface"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {step3Title}
                </h3>
              </div>
              <p className="text-[13px] sm:text-[14px] text-on-surface-variant font-body-md pl-7 leading-relaxed">
                {step3Desc}
              </p>
            </div>
          </div>

          {/* Payment Methods Box */}
          <div className="mt-6 bg-[#FAF9F6] border border-[#E5E2DC] rounded-xl p-4 space-y-2.5">
            <span className="font-label-caps text-[10px] tracking-[0.18em] text-primary font-semibold uppercase block">
              {paymentT.label[language]}
            </span>
            <div className="flex flex-wrap gap-2">
              {paymentT.methods.map((method) => (
                <span
                  key={method}
                  className="bg-white border border-[#E5E2DC] px-3 py-1 rounded-full text-[12px] font-body-md text-on-surface font-medium shadow-2xs"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Consultation Link */}
          <div className="pt-5 border-t border-[#E5E2DC]/60 mt-5">
            <a
              href={waConsultLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:opacity-80 font-label-caps text-[11px] tracking-[0.18em] border-b border-primary/60 hover:border-primary pb-0.5 transition-all"
            >
              <span>{cta}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
