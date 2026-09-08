import { createClient, SupabaseClient } from "@supabase/supabase-js";

const getCleanUrl = (url: string) => {
  return url.trim().replace(/\/rest\/v1\/?$/, "").replace(/\/+$/, "");
};

const supabaseUrl = getCleanUrl(process.env.NEXT_PUBLIC_SUPABASE_URL || "");
const supabaseAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "").trim();
const supabaseServiceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();

export const isSupabaseConfigured = (): boolean => {
  const url = getCleanUrl(process.env.NEXT_PUBLIC_SUPABASE_URL || "");
  const key = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "").trim();
  return Boolean(
    url &&
      key &&
      !url.includes("your-project") &&
      !key.includes("your-anon-key")
  );
};

let clientInstance: SupabaseClient | null = null;
let adminClientInstance: SupabaseClient | null = null;
let cachedUrl = "";
let cachedAnonKey = "";
let cachedServiceKey = "";

export const getSupabaseClient = (): SupabaseClient | null => {
  if (!isSupabaseConfigured()) {
    return null;
  }
  const currentUrl = getCleanUrl(process.env.NEXT_PUBLIC_SUPABASE_URL || "");
  const currentAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "").trim();

  if (!clientInstance || cachedUrl !== currentUrl || cachedAnonKey !== currentAnonKey) {
    cachedUrl = currentUrl;
    cachedAnonKey = currentAnonKey;
    clientInstance = createClient(currentUrl, currentAnonKey);
  }
  return clientInstance;
};

export const getSupabaseAdminClient = (): SupabaseClient | null => {
  if (!isSupabaseConfigured()) {
    return null;
  }
  const currentUrl = getCleanUrl(process.env.NEXT_PUBLIC_SUPABASE_URL || "");
  const currentAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "").trim();
  const currentServiceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  const key = currentServiceKey || currentAnonKey;

  if (!adminClientInstance || cachedUrl !== currentUrl || cachedServiceKey !== key) {
    cachedUrl = currentUrl;
    cachedServiceKey = key;
    adminClientInstance = createClient(currentUrl, key);
  }
  return adminClientInstance;
};
