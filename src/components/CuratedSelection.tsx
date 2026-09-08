"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import {
  LocalizedProduct,
  localizedProducts,
  translations,
} from "@/data/translations";
import ProductDrawer from "@/components/ProductDrawer";

export default function CuratedSelection() {
  const { language } = useLanguage();
  const t = translations.curated;
  const [products, setProducts] = useState<LocalizedProduct[]>(localizedProducts);
  const [activeProduct, setActiveProduct] = useState<LocalizedProduct | null>(
    null
  );

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (data.success && data.data && data.data.length > 0) {
          setProducts(data.data);
        }
      } catch (err) {
        console.error("Using default local products:", err);
      }
    }
    fetchProducts();
  }, []);

  return (
    <>
      <section
        id="collection"
        className="scroll-mt-16 sm:scroll-mt-20 py-12 lg:py-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto"
      >
        <div className="text-center mb-8 lg:mb-10">
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-[38px] text-on-surface mb-3 tracking-tight">
            {t.title[language]}
          </h2>
          <p className="font-body-md text-on-surface-variant text-[15px]">
            {t.subtitle[language]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product) => {
            const isAvailable = (product as any).isAvailable !== false;

            return (
              <article
                key={product.id}
                onClick={() => setActiveProduct(product)}
                className="flex flex-col h-full group cursor-pointer border border-[#E5E2DC] p-4 bg-white transition-all duration-300 hover:shadow-lg hover:border-primary/40 rounded-sm relative"
              >
                <div className="h-72 sm:h-80 relative overflow-hidden mb-5 bg-[#f5f3f0]">
                  <Image
                    src={product.imageUrl}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Stock Status Badge */}
                  {!isAvailable ? (
                    <div className="absolute top-3 left-3 bg-neutral-900/85 text-white px-2.5 py-1 text-[9px] font-label-caps tracking-widest backdrop-blur-xs uppercase">
                      {language === "id" ? "PO / HABIS" : "SOLD OUT / PO"}
                    </div>
                  ) : null}
                </div>

                <div className="flex flex-col flex-grow text-center">
                  <h3 className="font-headline-md text-xl md:text-2xl mb-1.5 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="font-body-md text-on-surface-variant text-[14px] mb-3 flex-grow line-clamp-2">
                    {product.description[language]}
                  </p>
                  <p className="font-label-caps text-[13px] tracking-wider text-on-surface font-semibold mb-3">
                    {product.price}
                  </p>

                  {/* Clean Editorial Action (Original Concept) */}
                  <div className="mt-auto pt-3.5 border-t border-[#F0EFEB] flex items-center justify-center gap-1.5 font-label-caps text-[11px] tracking-[0.22em] text-primary uppercase font-semibold group-hover:text-primary/75 transition-colors">
                    <span>
                      + {isAvailable
                        ? language === "id"
                          ? "Pesan via WhatsApp"
                          : "Inquire via WhatsApp"
                        : language === "id"
                        ? "Stok Habis / PO"
                        : "Sold Out / PO"}
                    </span>
                    {isAvailable && (
                      <span className="text-xs group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Product Detail Drawer */}
      <ProductDrawer
        product={activeProduct}
        isOpen={Boolean(activeProduct)}
        onClose={() => setActiveProduct(null)}
      />
    </>
  );
}
