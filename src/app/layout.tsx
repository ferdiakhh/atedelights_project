import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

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
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`bg-[#F9F8F5] text-on-surface antialiased overflow-x-hidden font-body-md ${playfair.variable} ${inter.variable}`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
