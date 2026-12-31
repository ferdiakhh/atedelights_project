"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";
import { translations } from "@/data/translations";

export default function Footer() {
  const { language } = useLanguage();
  const { content, settings, whatsappNumber, instagramHandle } = useStore();
  const t = translations.footer;
  const paymentT = translations.payment;

  const cleanIgHandle = instagramHandle.replace(/^@/, "");
  const isBatchClosed = settings.activeBatch?.status === "closed";

  const operatingHoursText =
    settings.operatingHours?.[language] || t.hours[language];

  const paymentMethodsList = (content.howToOrder?.paymentMethods || [])
    .map((m) => m.replace(/\s*\([^)]*\)\s*/g, "").trim())
    .filter(Boolean);
  const paymentMethodsText =
    paymentMethodsList.length > 0
      ? paymentMethodsList.join(" · ")
      : "BSI · GoPay · ShopeePay";

  const waText = isBatchClosed
    ? language === "en"
      ? encodeURIComponent(
          `Hello Ate Cake Delights (${instagramHandle}), I would like to ask about the next weekly Pre-Order schedule or consult about a Custom Cake.`
        )
      : encodeURIComponent(
          `Halo Ate Cake Delights (${instagramHandle}), saya ingin tanya jadwal Pre-Order batch berikutnya atau konsultasi Custom Cake.`
        )
    : language === "en"
    ? encodeURIComponent(
        `Hello Ate Cake Delights (${instagramHandle}), I would like to inquire about the weekly pre-order bakes.`
      )
    : encodeURIComponent(
        `Halo Ate Cake Delights (${instagramHandle}), saya ingin tanya menu dan jadwal pre-order batch minggu ini.`
      );

  const waLink = `https://wa.me/${whatsappNumber}?text=${waText}`;

  return (
    <footer
      id="hours"
      className="bg-primary text-[#F9F8F5] px-margin-mobile md:px-margin-desktop py-16 w-full"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-container-max mx-auto">
        <div className="col-span-1 flex flex-col gap-6">
          <Link href="/" className="inline-block w-fit">
            <div className="bg-white p-2.5 rounded-xl w-fit shadow-md flex items-center justify-center hover:opacity-95 transition-opacity">
              <Image
                src="/images/ate_logo.jpg"
                alt="ATE Bakehouse Logo"
                width={64}
                height={64}
                className="h-12 w-auto object-contain"
              />
            </div>
          </Link>
          <p className="font-body-md text-[14px] opacity-85 leading-relaxed">
            {t.studioTitle[language]}
            <br />
            {t.studioLocation}
          </p>
        </div>

        <div className="col-span-1 flex flex-col gap-4 font-body-md text-[14px]">
          <p className="font-label-caps text-[11px] tracking-[0.2em] opacity-60 mb-2">
            {t.quickLinksTitle[language]}
          </p>
          <Link
            className="hover:text-white transition-colors duration-300 cursor-pointer opacity-80"
            href="/#collection"
          >
            {t.linkCollection[language]}
          </Link>
          <Link
            className="hover:text-white transition-colors duration-300 cursor-pointer opacity-80"
            href="/#custom-cake"
          >
            {translations.nav.customCake[language]}
          </Link>
          <Link
            className="hover:text-white transition-colors duration-300 cursor-pointer opacity-80"
            href="/about"
          >
            {t.linkAtelier[language]}
          </Link>
          <a
            className="hover:text-white transition-colors duration-300 cursor-pointer opacity-80"
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.linkConcierge[language]}
          </a>
          <p className="mt-3 opacity-85 leading-relaxed">{operatingHoursText}</p>
          <p className="opacity-80 text-[13px]">
            {paymentT.label[language]}: {paymentMethodsText}
          </p>
        </div>

        <div className="col-span-1 flex flex-col gap-4 font-body-md text-[14px]">
          <p className="font-label-caps text-[11px] tracking-[0.2em] opacity-60 mb-2">
            {t.socialTitle[language]}
          </p>
          <a
            className="hover:text-white transition-colors duration-300 cursor-pointer opacity-80"
            href={`https://instagram.com/${cleanIgHandle}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram ({instagramHandle})
          </a>
          <a
            className="hover:text-white transition-colors duration-300 cursor-pointer opacity-80"
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp (+{whatsappNumber})
          </a>
          <p className="mt-auto opacity-60 text-[12px]">{t.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
