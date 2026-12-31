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
              hero: { ...prev.hero, ...(incoming.hero || {}) },
              howToOrder: {
                ...prev.howToOrder,
                ...(incoming.howToOrder || {}),
              },
              about: { ...prev.about, ...(incoming.about || {}) },
              atelier: { ...prev.atelier, ...(incoming.atelier || {}) },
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
