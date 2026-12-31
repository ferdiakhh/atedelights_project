"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function Footer() {
  const { language } = useLanguage();
  const t = translations.footer;
  const [whatsappNumber, setWhatsappNumber] = useState("6282125212260");

  useEffect(() => {
    async function fetchSettings() {
      try {
        const res = await fetch("/api/settings");
        const json = await res.json();
        if (json.success && json.data?.whatsappNumber) {
          setWhatsappNumber(json.data.whatsappNumber.replace(/[^0-9]/g, ""));
        }
      } catch (err) {}
    }
    fetchSettings();
  }, []);

  const waText =
    language === "en"
      ? encodeURIComponent("Hello Ate Cake Delights (@atedelights.co), I would like to inquire about the weekly pre-order bakes.")
      : encodeURIComponent("Halo Ate Cake Delights (@atedelights.co), saya ingin tanya menu dan jadwal pre-order batch minggu ini.");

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
          <p className="font-body-md text-[14px] opacity-80">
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
          <p className="mt-4 opacity-80">{t.hours[language]}</p>
        </div>

        <div className="col-span-1 flex flex-col gap-4 font-body-md text-[14px]">
          <p className="font-label-caps text-[11px] tracking-[0.2em] opacity-60 mb-2">
            {t.socialTitle[language]}
          </p>
          <a
            className="hover:text-white transition-colors duration-300 cursor-pointer opacity-80"
            href="https://instagram.com/atedelights.co"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram (@atedelights.co)
          </a>
          <a
            className="hover:text-white transition-colors duration-300 cursor-pointer opacity-80"
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp ({whatsappNumber ? `+${whatsappNumber}` : "+62 821-2521-2260"})
          </a>
          <p className="mt-auto opacity-60 text-[12px]">{t.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
