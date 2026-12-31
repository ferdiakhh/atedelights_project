"use client";

import { LanguageProvider } from "@/context/LanguageContext";
import { StoreProvider } from "@/context/StoreContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <StoreProvider>{children}</StoreProvider>
    </LanguageProvider>
  );
}
