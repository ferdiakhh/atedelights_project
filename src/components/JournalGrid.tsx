"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";
import { journalItems } from "@/data/journal";

export default function JournalGrid() {
  const { language } = useLanguage();
  const t = translations.journal;

  return (
    <section
      id="journal"
      className="scroll-mt-16 sm:scroll-mt-20 py-14 lg:py-20 px-margin-mobile md:px-margin-desktop"
    >
      <div className="text-center mb-8">
        <h2 className="font-label-caps text-[11px] tracking-[0.2em] text-on-surface">
          {t.title[language]}
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-container-max mx-auto">
        {journalItems.map((item) => (
          <div
            key={item.id}
            className="aspect-square relative overflow-hidden bg-[#E5E2DC] group cursor-pointer"
          >
            <Image
              src={item.imageUrl}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
