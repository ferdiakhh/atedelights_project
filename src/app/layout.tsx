import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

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
  title: "Ate Cake Delights — Freshly Baked & Halal Patisserie (Jabodetabek)",
  description:
    "Freshly baked cakes and pastries made with halal & quality ingredients. Delivery around Jabodetabek. Ate Cake Delights (@atedelights.co).",
  keywords: [
    "Ate Cake Delights",
    "ATE Delights",
    "atedelights.co",
    "Halal Patisserie",
    "Basque Cheesecake Jabodetabek",
    "Canelé Halal",
    "Bakery Jakarta",
    "Freshly Baked",
  ],
  openGraph: {
    title: "Ate Cake Delights — Freshly Baked & Halal Patisserie",
    description:
      "Freshly baked with halal & quality ingredients. Delivery around Jabodetabek.",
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
