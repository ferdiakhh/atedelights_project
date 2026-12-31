import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "Ate Cake Delights — Freshly Baked & 100% Halal Patisserie (Bekasi & Jabodetabek)",
  description:
    "Freshly baked Basque Cheesecake, Lemon Bars, Cookies Pie, Classic Tiramisu, and Custom Cakes crafted with 100% halal & quality ingredients. Delivery across Bekasi & Jabodetabek. Ate Cake Delights (@atedelights.bks).",
  keywords: [
    "Ate Cake Delights",
    "ATE Delights",
    "atedelights.bks",
    "Halal Patisserie Bekasi",
    "Basque Cheesecake Bekasi",
    "Basque Cheesecake Jabodetabek",
    "Lemon Bars",
    "Cookies Pie",
    "Classic Tiramisu Halal",
    "Custom Cake Bekasi",
    "Freshly Baked",
  ],
  openGraph: {
    title: "Ate Cake Delights (@atedelights.bks) — Freshly Baked & 100% Halal Patisserie",
    description:
      "Basque Cheesecake, Lemon Bars, Cookies Pie, Tiramisu, and Custom Cakes made with 100% halal & quality ingredients. Delivery across Bekasi & Jabodetabek.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable @next/next/no-page-custom-font -- Root App Router layout loads Google Fonts globally to avoid Next.js 16.3.5 Turbopack NextFontGoogleFontFileReplacer bug */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        {/* eslint-enable @next/next/no-page-custom-font */}
      </head>
      <body className="bg-[#F9F8F5] text-on-surface antialiased overflow-x-hidden font-body-md">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
