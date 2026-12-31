import fs from "fs";
import path from "path";
import { getSupabaseAdminClient, isSupabaseConfigured } from "./supabaseClient";
import { localizedProducts } from "@/data/translations";
import { conciergeLogs } from "@/data/testimonials";
import { journalItems } from "@/data/journal";

export interface DBProduct {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
  images?: string[];
  imageAlt: string;
  description: { en: string; id: string };
  fullDescription: { en: string; id: string };
  tastingNotes: { en: string[]; id: string[] };
  ingredients: { en: string[]; id: string[] };
  servingGuide: { en: string; id: string };
  options: Array<{
    name: { en: string; id: string };
    price: string;
    description?: { en: string; id: string };
  }>;
  isAvailable: boolean;
  isVisible?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface DBTestimonial {
  id: string;
  location: { en: string; id: string };
  imageUrl: string;
  imageAlt: string;
  chatImageUrl: string;
  chatImageAlt: string;
  customerReview: { en: string; id: string };
  conciergeReply: { en: string; id: string };
  orderDetails: { en: string; id: string };
  isPublished: boolean;
  displayOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface DBJournalItem {
  id: string;
  imageUrl: string;
  imageAlt: string;
  caption?: string;
  displayOrder: number;
}

export interface DBActiveBatch {
  enabled: boolean;
  name: string;
  status: "open" | "full" | "closed";
  orderWindow: string;
  deliveryWindow: string;
  customNote?: string;
}

export interface DBStoreSettings {
  storeName: string;
  whatsappNumber: string;
  instagramHandle: string;
  operatingHours: { en: string; id: string };
  activeBatch: DBActiveBatch;
  announcement: {
    enabled: boolean;
    text: { en: string; id: string };
  };
}

import {
  DBPageContent,
  CustomCakeContentItem,
  defaultPageContent,
} from "@/types/content";
export { defaultPageContent };
export type { DBPageContent, CustomCakeContentItem };

interface LocalStoreSchema {
  products: DBProduct[];
  testimonials: DBTestimonial[];
  journal: DBJournalItem[];
  settings: DBStoreSettings;
  content?: DBPageContent;
}

const STORE_PATH = path.join(process.cwd(), "src", "data", "store.json");

// Helper to seed default data
function getDefaultStore(): LocalStoreSchema {
  const defaultProducts: DBProduct[] = localizedProducts.map((p) => {
    const productWithFlags = p as typeof p & {
      isAvailable?: boolean;
      isVisible?: boolean;
    };
    return {
      id: p.id,
      name: p.name,
      price: p.price,
      imageUrl: p.imageUrl,
      imageAlt: p.imageAlt,
      description: p.description,
      fullDescription: p.fullDescription,
      tastingNotes: p.tastingNotes,
      ingredients: p.ingredients,
      servingGuide: p.servingGuide,
      options: p.options,
      isAvailable: productWithFlags.isAvailable ?? true,
      isVisible: productWithFlags.isVisible ?? true,
    };
  });

  const defaultTestimonials: DBTestimonial[] = conciergeLogs.map((log, idx) => ({
    id: log.id,
    location:
      typeof log.location === "object"
        ? log.location
        : { en: log.location, id: log.location },
    imageUrl: log.imageUrl,
    imageAlt: log.imageAlt,
    chatImageUrl: log.chatImageUrl || "/images/chat_testi.jpg",
    chatImageAlt: log.chatImageAlt || "Screenshot chat WhatsApp",
    customerReview:
      typeof log.customerReview === "object"
        ? log.customerReview
        : { en: log.customerReview, id: log.customerReview },
    conciergeReply:
      typeof log.conciergeReply === "object"
        ? log.conciergeReply
        : { en: log.conciergeReply, id: log.conciergeReply },
    orderDetails:
      typeof log.orderDetails === "object"
        ? log.orderDetails
        : { en: log.orderDetails, id: log.orderDetails },
    isPublished: true,
    displayOrder: idx + 1,
  }));

  const defaultJournal: DBJournalItem[] = journalItems.map((j, idx) => ({
    id: j.id,
    imageUrl: j.imageUrl,
    imageAlt: j.imageAlt,
    caption: j.caption || "",
    displayOrder: idx + 1,
  }));

  const defaultSettings: DBStoreSettings = {
    storeName: "Ate Cake Delights",
    whatsappNumber: "6282125212260",
    instagramHandle: "@atedelights.bks",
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
        en: "💛 PO BATCH 4 is resting this week. Custom Cakes remain open via WhatsApp!",
        id: "💛 Minggu ini PO sedang istirahat dulu ya Sobat Manis. Custom Cake tetap buka via WhatsApp!",
      },
    },
  };

  return {
    products: defaultProducts,
    testimonials: defaultTestimonials,
    journal: defaultJournal,
    settings: defaultSettings,
  };
}

// Local File Store Utilities
function readLocalStore(): LocalStoreSchema {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      const initial = getDefaultStore();
      writeLocalStore(initial);
      return initial;
    }
    const raw = fs.readFileSync(STORE_PATH, "utf8");
    return JSON.parse(raw);
  } catch (error) {
    console.error("Failed to read local store:", error);
    return getDefaultStore();
  }
}

function writeLocalStore(data: LocalStoreSchema): void {
  if (process.env.VERCEL === "1") {
    return;
  }
  try {
    fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch (error) {
    console.error("Failed to write local store:", error);
  }
}

// ============================================================================
// REPOSITORY METHODS (Supabase with Local Fallback)
// ============================================================================

export async function getProducts(): Promise<DBProduct[]> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdminClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return data.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          imageUrl: item.image_url,
          images:
            Array.isArray(item.images) && item.images.length > 0
              ? item.images
              : [item.image_url].filter(Boolean),
          imageAlt: item.image_alt || "",
          description: {
            en: item.description_en || "",
            id: item.description_id || "",
          },
          fullDescription: {
            en: item.full_description_en || "",
            id: item.full_description_id || "",
          },
          tastingNotes: {
            en: item.tasting_notes_en || [],
            id: item.tasting_notes_id || [],
          },
          ingredients: {
            en: item.ingredients_en || [],
            id: item.ingredients_id || [],
          },
          servingGuide: {
            en: item.serving_guide_en || "",
            id: item.serving_guide_id || "",
          },
          options: item.options || [],
          isAvailable: item.is_available ?? true,
          isVisible: item.is_visible ?? true,
          createdAt: item.created_at,
          updatedAt: item.updated_at,
        }));
      }
    }
  }

  // Fallback to local store
  return readLocalStore().products.map((p) => ({
    ...p,
    images:
      Array.isArray(p.images) && p.images.length > 0
        ? p.images
        : [p.imageUrl].filter(Boolean),
    isVisible: p.isVisible ?? true,
  }));
}

export async function saveProduct(product: DBProduct): Promise<DBProduct> {
  const now = new Date().toISOString();
  product.updatedAt = now;
  if (!product.createdAt) product.createdAt = now;
  product.isVisible = product.isVisible ?? true;
  const normalizedImages =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images.map((u) => u.trim()).filter(Boolean)
      : product.imageUrl
      ? [product.imageUrl]
      : [];
  product.images = normalizedImages;
  if (!product.imageUrl && normalizedImages.length > 0) {
    product.imageUrl = normalizedImages[0];
  }

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdminClient();
    if (supabase) {
      const basePayload = {
        id: product.id,
        name: product.name,
        price: product.price,
        image_url: product.imageUrl,
        image_alt: product.imageAlt || "",
        description_en: product.description?.en || "",
        description_id: product.description?.id || "",
        full_description_en: product.fullDescription?.en || "",
        full_description_id: product.fullDescription?.id || "",
        tasting_notes_en: product.tastingNotes?.en || [],
        tasting_notes_id: product.tastingNotes?.id || [],
        ingredients_en: product.ingredients?.en || [],
        ingredients_id: product.ingredients?.id || [],
        serving_guide_en: product.servingGuide?.en || "",
        serving_guide_id: product.servingGuide?.id || "",
        options: product.options || [],
        is_available: product.isAvailable ?? true,
        updated_at: now,
      };

      const fullPayload: Record<string, unknown> = {
        ...basePayload,
        is_visible: product.isVisible ?? true,
        images: normalizedImages,
      };

      const { error } = await supabase.from("products").upsert(fullPayload);
      if (error) {
        const errorText =
          `${error.message || ""} ${error.details || ""} ${error.hint || ""}`.toLowerCase();
        if (errorText.includes("images") || errorText.includes("is_visible")) {
          const retryPayload: Record<string, unknown> = { ...fullPayload };
          if (errorText.includes("images")) delete retryPayload.images;
          if (errorText.includes("is_visible")) delete retryPayload.is_visible;
          const { error: retryError } = await supabase
            .from("products")
            .upsert(retryPayload);
          if (retryError) {
            const { error: baseRetryError } = await supabase
              .from("products")
              .upsert(basePayload);
            if (baseRetryError) {
              console.error("Supabase product upsert retry error:", baseRetryError);
            }
          }
        } else {
          console.error("Supabase product upsert error:", error);
        }
      }
    }
  }

  // Also update local store
  const store = readLocalStore();
  const existingIdx = store.products.findIndex((p) => p.id === product.id);
  if (existingIdx >= 0) {
    store.products[existingIdx] = product;
  } else {
    store.products.unshift(product);
  }
  writeLocalStore(store);

  return product;
}

export async function deleteProduct(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdminClient();
    if (supabase) {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) console.error("Supabase product delete error:", error);
    }
  }

  const store = readLocalStore();
  store.products = store.products.filter((p) => p.id !== id);
  writeLocalStore(store);
  return true;
}

export async function getTestimonials(): Promise<DBTestimonial[]> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdminClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .order("display_order", { ascending: true });

      if (!error && data && data.length > 0) {
        return data.map((item) => ({
          id: item.id,
          location: {
            en: item.location_en || "",
            id: item.location_id || "",
          },
          imageUrl: item.image_url,
          imageAlt: item.image_alt || "",
          chatImageUrl: item.chat_image_url || "/images/chat_testi.jpg",
          chatImageAlt: item.chat_image_alt || "",
          customerReview: {
            en: item.customer_review_en || "",
            id: item.customer_review_id || "",
          },
          conciergeReply: {
            en: item.concierge_reply_en || "",
            id: item.concierge_reply_id || "",
          },
          orderDetails: {
            en: item.order_details_en || "",
            id: item.order_details_id || "",
          },
          isPublished: item.is_published ?? true,
          displayOrder: item.display_order || 0,
          createdAt: item.created_at,
          updatedAt: item.updated_at,
        }));
      }
    }
  }

  return readLocalStore().testimonials;
}

export async function saveTestimonial(
  testi: DBTestimonial
): Promise<DBTestimonial> {
  const now = new Date().toISOString();
  testi.updatedAt = now;
  if (!testi.createdAt) testi.createdAt = now;

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdminClient();
    if (supabase) {
      const payload = {
        id: testi.id,
        location_en: testi.location?.en || "",
        location_id: testi.location?.id || "",
        image_url: testi.imageUrl,
        image_alt: testi.imageAlt || "",
        chat_image_url: testi.chatImageUrl || "/images/chat_testi.jpg",
        chat_image_alt: testi.chatImageAlt || "",
        customer_review_en: testi.customerReview?.en || "",
        customer_review_id: testi.customerReview?.id || "",
        concierge_reply_en: testi.conciergeReply?.en || "",
        concierge_reply_id: testi.conciergeReply?.id || "",
        order_details_en: testi.orderDetails?.en || "",
        order_details_id: testi.orderDetails?.id || "",
        is_published: testi.isPublished ?? true,
        display_order: testi.displayOrder || 0,
        updated_at: now,
      };

      const { error } = await supabase.from("testimonials").upsert(payload);
      if (error) console.error("Supabase testimonial upsert error:", error);
    }
  }

  const store = readLocalStore();
  const existingIdx = store.testimonials.findIndex((t) => t.id === testi.id);
  if (existingIdx >= 0) {
    store.testimonials[existingIdx] = testi;
  } else {
    store.testimonials.unshift(testi);
  }
  writeLocalStore(store);

  return testi;
}

export async function deleteTestimonial(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdminClient();
    if (supabase) {
      const { error } = await supabase
        .from("testimonials")
        .delete()
        .eq("id", id);
      if (error) console.error("Supabase testimonial delete error:", error);
    }
  }

  const store = readLocalStore();
  store.testimonials = store.testimonials.filter((t) => t.id !== id);
  writeLocalStore(store);
  return true;
}

export async function getJournalItems(): Promise<DBJournalItem[]> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdminClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("journal_items")
        .select("*")
        .order("display_order", { ascending: true });

      if (!error && data && data.length > 0) {
        return data.map((item) => ({
          id: item.id,
          imageUrl: item.image_url,
          imageAlt: item.image_alt || "",
          caption: item.caption || "",
          displayOrder: item.display_order || 0,
        }));
      }
    }
  }

  const localJournal = readLocalStore().journal || [];
  return [...localJournal].sort(
    (a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)
  );
}

export async function saveJournalItem(
  item: DBJournalItem
): Promise<DBJournalItem> {
  const normalized: DBJournalItem = {
    id: item.id,
    imageUrl: item.imageUrl,
    imageAlt: item.imageAlt || "",
    caption: item.caption || "",
    displayOrder: typeof item.displayOrder === "number" ? item.displayOrder : 0,
  };

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdminClient();
    if (supabase) {
      const payload = {
        id: normalized.id,
        image_url: normalized.imageUrl,
        image_alt: normalized.imageAlt,
        caption: normalized.caption || "",
        display_order: normalized.displayOrder,
      };

      const { error } = await supabase.from("journal_items").upsert(payload);
      if (error) console.error("Supabase journal upsert error:", error);
    }
  }

  const store = readLocalStore();
  if (!Array.isArray(store.journal)) {
    store.journal = [];
  }
  const existingIdx = store.journal.findIndex((j) => j.id === normalized.id);
  if (existingIdx >= 0) {
    store.journal[existingIdx] = normalized;
  } else {
    store.journal.push(normalized);
  }
  store.journal.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
  writeLocalStore(store);

  return normalized;
}

export async function deleteJournalItem(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdminClient();
    if (supabase) {
      const { error } = await supabase
        .from("journal_items")
        .delete()
        .eq("id", id);
      if (error) console.error("Supabase journal delete error:", error);
    }
  }

  const store = readLocalStore();
  store.journal = (store.journal || []).filter((j) => j.id !== id);
  writeLocalStore(store);
  return true;
}

export async function getStoreSettings(): Promise<DBStoreSettings> {
  const defaultBatch: DBActiveBatch = {
    enabled: true,
    name: "PO BATCH 4",
    status: "closed",
    orderWindow: "Senin – Rabu (08.00 – 19.00 WIB)",
    deliveryWindow: "Jumat & Sabtu",
    customNote: "Minggu ini PO sedang istirahat dulu ya Sobat Manis 💛",
  };

  const defaultOperatingHours = {
    en: "PO: Mon–Wed (08:00–19:00 WIB) · Delivery: Fri & Sat",
    id: "PO: Senin–Rabu (08.00–19.00 WIB) · Kirim: Jumat & Sabtu",
  };

  const defaultAnnouncement = {
    enabled: true,
    text: {
      en: "💛 PO BATCH 4 is resting this week. Custom Cakes remain open via WhatsApp!",
      id: "💛 Minggu ini PO sedang istirahat dulu ya Sobat Manis. Custom Cake tetap buka via WhatsApp!",
    },
  };

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdminClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("store_settings")
        .select("value")
        .eq("key", "general")
        .single();

      if (!error && data && data.value) {
        const val = data.value as Partial<DBStoreSettings>;
        return {
          ...val,
          storeName: val.storeName || "Ate Cake Delights",
          whatsappNumber: val.whatsappNumber || "6282125212260",
          instagramHandle: val.instagramHandle || "@atedelights.bks",
          operatingHours: val.operatingHours || defaultOperatingHours,
          activeBatch: {
            ...defaultBatch,
            ...(val.activeBatch || {}),
          },
          announcement: val.announcement || defaultAnnouncement,
        } as DBStoreSettings;
      }
    }
  }

  const local = readLocalStore().settings;
  return {
    ...local,
    storeName: local?.storeName || "Ate Cake Delights",
    whatsappNumber: local?.whatsappNumber || "6282125212260",
    instagramHandle: local?.instagramHandle || "@atedelights.bks",
    operatingHours: local?.operatingHours || defaultOperatingHours,
    activeBatch: {
      ...defaultBatch,
      ...(local?.activeBatch || {}),
    },
    announcement: local?.announcement || defaultAnnouncement,
  };
}

export async function saveStoreSettings(
  settings: DBStoreSettings
): Promise<DBStoreSettings> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdminClient();
    if (supabase) {
      const { error } = await supabase
        .from("store_settings")
        .upsert({ key: "general", value: settings, updated_at: new Date().toISOString() });
      if (error) console.error("Supabase settings upsert error:", error);
    }
  }

  const store = readLocalStore();
  store.settings = settings;
  writeLocalStore(store);

  return settings;
}

function mergePageContent(
  base: DBPageContent,
  incoming?: Partial<DBPageContent> | null
): DBPageContent {
  const src = incoming || {};
  const srcHero = src.hero || ({} as Partial<DBPageContent["hero"]>);
  const srcHowToOrder =
    src.howToOrder || ({} as Partial<DBPageContent["howToOrder"]>);
  const srcCustomCake =
    src.customCake || ({} as Partial<DBPageContent["customCake"]>);
  const srcAbout = src.about || ({} as Partial<DBPageContent["about"]>);
  const srcAtelier = src.atelier || ({} as Partial<DBPageContent["atelier"]>);

  const baseCustomCake = base.customCake || defaultPageContent.customCake;

  return {
    hero: {
      ...base.hero,
      ...srcHero,
      socialProof: {
        ...(base.hero.socialProof || defaultPageContent.hero.socialProof),
        ...(srcHero.socialProof || {}),
      },
    },
    howToOrder: {
      ...base.howToOrder,
      ...srcHowToOrder,
      paymentMethods: Array.isArray(srcHowToOrder.paymentMethods)
        ? srcHowToOrder.paymentMethods
        : base.howToOrder.paymentMethods ||
          defaultPageContent.howToOrder.paymentMethods,
    },
    customCake: {
      ...baseCustomCake,
      ...srcCustomCake,
      enabled:
        typeof srcCustomCake.enabled === "boolean"
          ? srcCustomCake.enabled
          : baseCustomCake.enabled,
      tag: {
        ...baseCustomCake.tag,
        ...(srcCustomCake.tag || {}),
      },
      title: {
        ...baseCustomCake.title,
        ...(srcCustomCake.title || {}),
      },
      subtitle: {
        ...baseCustomCake.subtitle,
        ...(srcCustomCake.subtitle || {}),
      },
      note: {
        ...baseCustomCake.note,
        ...(srcCustomCake.note || {}),
      },
      cta: {
        ...baseCustomCake.cta,
        ...(srcCustomCake.cta || {}),
      },
      items: Array.isArray(srcCustomCake.items)
        ? srcCustomCake.items
        : baseCustomCake.items,
    },
    about: {
      ...base.about,
      ...srcAbout,
    },
    atelier: {
      ...(base.atelier || defaultPageContent.atelier),
      ...srcAtelier,
    },
  };
}

export async function getPageContent(): Promise<DBPageContent> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdminClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("store_settings")
        .select("value")
        .eq("key", "page_content")
        .single();

      if (!error && data && data.value) {
        return mergePageContent(
          defaultPageContent,
          data.value as Partial<DBPageContent>
        );
      }
    }
  }

  const store = readLocalStore();
  if (store.content) {
    return mergePageContent(defaultPageContent, store.content);
  }

  return defaultPageContent;
}

export async function savePageContent(
  content: Partial<DBPageContent>
): Promise<DBPageContent> {
  const current = await getPageContent();
  const merged = mergePageContent(current, content);

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdminClient();
    if (supabase) {
      const { error } = await supabase
        .from("store_settings")
        .upsert({
          key: "page_content",
          value: merged,
          updated_at: new Date().toISOString(),
        });
      if (error) console.error("Supabase content upsert error:", error);
    }
  }

  const store = readLocalStore();
  store.content = merged;
  writeLocalStore(store);

  return merged;
}

export async function resetPageContent(): Promise<DBPageContent> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdminClient();
    if (supabase) {
      const { error } = await supabase
        .from("store_settings")
        .upsert({
          key: "page_content",
          value: defaultPageContent,
          updated_at: new Date().toISOString(),
        });
      if (error) console.error("Supabase content reset error:", error);
    }
  }

  const store = readLocalStore();
  store.content = defaultPageContent;
  writeLocalStore(store);

  return defaultPageContent;
}

