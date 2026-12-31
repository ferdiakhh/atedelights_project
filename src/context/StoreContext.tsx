"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { DBStoreSettings } from "@/lib/dataStore";
import { defaultPageContent, type DBPageContent } from "@/types/content";

const DEFAULT_WHATSAPP = "6282125212260";
const DEFAULT_INSTAGRAM = "@atedelights.bks";

const defaultStoreSettings: DBStoreSettings = {
  storeName: "Ate Cake Delights",
  whatsappNumber: DEFAULT_WHATSAPP,
  instagramHandle: DEFAULT_INSTAGRAM,
  operatingHours: {
    en: "PO: Mon–Wed (08:00–19:00 WIB) · Delivery: Fri & Sat",
    id: "PO: Senin–Rabu (08.00–19.00 WIB) · Kirim: Jumat & Sabtu",
  },
  activeBatch: {
    enabled: true,
    name: "PO BATCH 4",
    status: "closed",
    orderWindow: "Senin – Rabu (08.00 – 19.00 WIB)",
    deliveryWindow: "Jumat & Sabtu",
    customNote: "Minggu ini PO sedang istirahat dulu ya Sobat Manis 💛",
  },
  announcement: {
    enabled: true,
    text: {
      en: "Weekly PO is resting this week — Custom Cake inquiries are open anytime via WhatsApp!",
      id: "Minggu ini PO sedang istirahat dulu ya Sobat Manis 💛 Custom Cake tetap bisa konsultasi via WhatsApp!",
    },
  },
};

export interface StoreContextType {
  settings: DBStoreSettings;
  content: DBPageContent;
  whatsappNumber: string;
  instagramHandle: string;
  loading: boolean;
}

const StoreContext = createContext<StoreContextType>({
  settings: defaultStoreSettings,
  content: defaultPageContent,
  whatsappNumber: DEFAULT_WHATSAPP,
  instagramHandle: DEFAULT_INSTAGRAM,
  loading: true,
});

function normalizeWhatsapp(raw?: string): string {
  const digits = (raw || "").replace(/[^0-9]/g, "");
  return digits || DEFAULT_WHATSAPP;
}

function normalizeInstagram(raw?: string): string {
  const trimmed = (raw || "").trim();
  if (!trimmed) return DEFAULT_INSTAGRAM;
  return trimmed.startsWith("@") ? trimmed : `@${trimmed}`;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<DBStoreSettings>(defaultStoreSettings);
  const [content, setContent] = useState<DBPageContent>(defaultPageContent);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;

    async function loadStoreData() {
      try {
        const [settingsRes, contentRes] = await Promise.all([
          fetch("/api/settings").catch(() => null),
          fetch("/api/content").catch(() => null),
        ]);

        if (!isMounted) return;

        if (settingsRes && settingsRes.ok) {
          const settingsJson = await settingsRes.json();
          if (settingsJson.success && settingsJson.data) {
            const incoming = settingsJson.data as Partial<DBStoreSettings>;
            setSettings((prev) => ({
              ...prev,
              ...incoming,
              whatsappNumber: normalizeWhatsapp(
                incoming.whatsappNumber || prev.whatsappNumber
              ),
              instagramHandle: normalizeInstagram(
                incoming.instagramHandle || prev.instagramHandle
              ),
              operatingHours: {
                ...prev.operatingHours,
                ...(incoming.operatingHours || {}),
              },
              activeBatch: {
                ...prev.activeBatch,
                ...(incoming.activeBatch || {}),
              },
              announcement: {
                ...prev.announcement,
                ...(incoming.announcement || {}),
                text: {
                  ...prev.announcement.text,
                  ...(incoming.announcement?.text || {}),
                },
              },
            }));
          }
        }

        if (contentRes && contentRes.ok) {
          const contentJson = await contentRes.json();
          if (contentJson.success && contentJson.data) {
            const incoming = contentJson.data as Partial<DBPageContent>;
            setContent((prev) => ({
              ...prev,
              ...incoming,
              hero: {
                ...prev.hero,
                ...(incoming.hero || {}),
                tag: { ...prev.hero.tag, ...(incoming.hero?.tag || {}) },
                titleLine1: {
                  ...prev.hero.titleLine1,
                  ...(incoming.hero?.titleLine1 || {}),
                },
                titleLine2: {
                  ...prev.hero.titleLine2,
                  ...(incoming.hero?.titleLine2 || {}),
                },
                desc: { ...prev.hero.desc, ...(incoming.hero?.desc || {}) },
                exploreBtn: {
                  ...prev.hero.exploreBtn,
                  ...(incoming.hero?.exploreBtn || {}),
                },
                chatBtn: {
                  ...prev.hero.chatBtn,
                  ...(incoming.hero?.chatBtn || {}),
                },
                socialProof: {
                  ...prev.hero.socialProof,
                  ...(incoming.hero?.socialProof || {}),
                },
                images:
                  Array.isArray(incoming.hero?.images) &&
                  incoming.hero.images.length > 0
                    ? incoming.hero.images
                    : prev.hero.images,
              },
              howToOrder: {
                ...prev.howToOrder,
                ...(incoming.howToOrder || {}),
                badge: {
                  ...prev.howToOrder.badge,
                  ...(incoming.howToOrder?.badge || {}),
                },
                quote: {
                  ...prev.howToOrder.quote,
                  ...(incoming.howToOrder?.quote || {}),
                },
                step1Title: {
                  ...prev.howToOrder.step1Title,
                  ...(incoming.howToOrder?.step1Title || {}),
                },
                step1Desc: {
                  ...prev.howToOrder.step1Desc,
                  ...(incoming.howToOrder?.step1Desc || {}),
                },
                step2Title: {
                  ...prev.howToOrder.step2Title,
                  ...(incoming.howToOrder?.step2Title || {}),
                },
                step2Desc: {
                  ...prev.howToOrder.step2Desc,
                  ...(incoming.howToOrder?.step2Desc || {}),
                },
                step3Title: {
                  ...prev.howToOrder.step3Title,
                  ...(incoming.howToOrder?.step3Title || {}),
                },
                step3Desc: {
                  ...prev.howToOrder.step3Desc,
                  ...(incoming.howToOrder?.step3Desc || {}),
                },
                cta: {
                  ...prev.howToOrder.cta,
                  ...(incoming.howToOrder?.cta || {}),
                },
                imageUrl:
                  incoming.howToOrder?.imageUrl || prev.howToOrder.imageUrl,
                imageAlt:
                  incoming.howToOrder?.imageAlt || prev.howToOrder.imageAlt,
                paymentMethods:
                  incoming.howToOrder?.paymentMethods ??
                  prev.howToOrder.paymentMethods,
              },
              customCake: {
                ...prev.customCake,
                ...(incoming.customCake || {}),
                enabled:
                  incoming.customCake?.enabled ?? prev.customCake.enabled,
                tag: {
                  ...prev.customCake.tag,
                  ...(incoming.customCake?.tag || {}),
                },
                title: {
                  ...prev.customCake.title,
                  ...(incoming.customCake?.title || {}),
                },
                subtitle: {
                  ...prev.customCake.subtitle,
                  ...(incoming.customCake?.subtitle || {}),
                },
                note: {
                  ...prev.customCake.note,
                  ...(incoming.customCake?.note || {}),
                },
                cta: {
                  ...prev.customCake.cta,
                  ...(incoming.customCake?.cta || {}),
                },
                items: incoming.customCake?.items ?? prev.customCake.items,
              },
              about: {
                ...prev.about,
                ...(incoming.about || {}),
                tag: { ...prev.about.tag, ...(incoming.about?.tag || {}) },
                title: {
                  ...prev.about.title,
                  ...(incoming.about?.title || {}),
                },
                lead: { ...prev.about.lead, ...(incoming.about?.lead || {}) },
                quote: {
                  ...prev.about.quote,
                  ...(incoming.about?.quote || {}),
                },
                originTitle: {
                  ...prev.about.originTitle,
                  ...(incoming.about?.originTitle || {}),
                },
                originText1: {
                  ...prev.about.originText1,
                  ...(incoming.about?.originText1 || {}),
                },
                originText2: {
                  ...prev.about.originText2,
                  ...(incoming.about?.originText2 || {}),
                },
                hampersTitle: {
                  ...prev.about.hampersTitle,
                  ...(incoming.about?.hampersTitle || {}),
                },
                hampersDesc: {
                  ...prev.about.hampersDesc,
                  ...(incoming.about?.hampersDesc || {}),
                },
                ingredientsImage:
                  incoming.about?.ingredientsImage ||
                  prev.about.ingredientsImage,
                hampersImage:
                  incoming.about?.hampersImage || prev.about.hampersImage,
              },
              atelier: {
                ...prev.atelier,
                ...(incoming.atelier || {}),
                badge: {
                  ...prev.atelier.badge,
                  ...(incoming.atelier?.badge || {}),
                },
                title: {
                  ...prev.atelier.title,
                  ...(incoming.atelier?.title || {}),
                },
                quote: {
                  ...prev.atelier.quote,
                  ...(incoming.atelier?.quote || {}),
                },
                desc: {
                  ...prev.atelier.desc,
                  ...(incoming.atelier?.desc || {}),
                },
              },
            }));
          }
        }
      } catch {
        // Retain safe defaults on network failure
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadStoreData();

    return () => {
      isMounted = false;
    };
  }, []);

  const whatsappNumber = normalizeWhatsapp(settings.whatsappNumber);
  const instagramHandle = normalizeInstagram(settings.instagramHandle);

  return (
    <StoreContext.Provider
      value={{
        settings,
        content,
        whatsappNumber,
        instagramHandle,
        loading,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
