"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";
import { journalItems as fallbackJournalItems } from "@/data/journal";

interface DisplayJournalItem {
  id: string;
  imageUrl: string;
  imageAlt: string;
  caption?: string;
  displayOrder?: number;
}

const defaultItems: DisplayJournalItem[] = fallbackJournalItems.map(
  (item, idx) => ({
    ...item,
    displayOrder: idx + 1,
  })
);

export default function JournalGrid() {
  const { language } = useLanguage();
  const t = translations.journal;
  const [items, setItems] = useState<DisplayJournalItem[]>(defaultItems);

  useEffect(() => {
    let isMounted = true;

    async function loadJournal() {
      try {
        const res = await fetch("/api/journal");
        if (!res.ok || !isMounted) return;
        const json = await res.json();
        if (
          json.success &&
          Array.isArray(json.data) &&
          json.data.length > 0 &&
          isMounted
        ) {
          const sorted = [...(json.data as DisplayJournalItem[])].sort(
            (a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999)
          );
          setItems(sorted);
        }
      } catch {
        // Keep fallback journal items on network error
      }
    }

    loadJournal();

    return () => {
      isMounted = false;
    };
  }, []);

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
        {items.map((item) => (
          <div
            key={item.id}
            className="aspect-square relative overflow-hidden bg-[#E5E2DC] group cursor-pointer"
          >
            <Image
              src={item.imageUrl}
              alt={item.imageAlt || item.caption || "Ate Cake Delights Journal"}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              unoptimized={item.imageUrl?.startsWith("http")}
            />
            {item.caption?.trim() && (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/35 to-transparent p-3 pt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <p className="font-body-md text-[12px] text-white leading-snug line-clamp-2">
                  {item.caption}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
