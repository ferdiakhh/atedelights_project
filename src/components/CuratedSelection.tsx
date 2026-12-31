"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";
import {
  LocalizedProduct,
  localizedProducts,
} from "@/data/translations";
import ProductDrawer from "@/components/ProductDrawer";
import PhotoCarousel from "@/components/PhotoCarousel";

export default function CuratedSelection() {
  const { language } = useLanguage();
  const { settings } = useStore();
  const [products, setProducts] = useState<LocalizedProduct[]>(localizedProducts);
  const [activeProduct, setActiveProduct] = useState<LocalizedProduct | null>(
    null
  );

  const isBatchClosed = settings.activeBatch?.status === "closed";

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

  // Opsi A: Filter out archived/hidden items (isVisible === false)
  const visibleProducts = products.filter(
    (product) => (product as LocalizedProduct & { isVisible?: boolean }).isVisible !== false
  );

  // When odd number of products on mobile (e.g. 5 items), make the first card a full-width featured spotlight so the remaining items form a balanced 2x2 grid
  const hasMobileFeatured = visibleProducts.length % 2 === 1 && visibleProducts.length > 1;

  return (
    <>
      <section
        id="collection"
        className="scroll-mt-16 sm:scroll-mt-20 bg-[#EFF4FB] border-t border-[#D8E5F6] rounded-t-[28px] sm:rounded-t-[36px] shadow-[0_-10px_30px_-18px_rgba(13,59,132,0.14)] py-10 sm:py-14 lg:py-20 px-4 sm:px-6 md:px-margin-desktop"
      >
        <div className="max-w-container-max mx-auto">
          <div className="text-center max-w-xl mx-auto mb-7 sm:mb-9 lg:mb-12">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-1.5 bg-white border border-[#D4E2F4] px-3.5 py-1 rounded-full shadow-2xs mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="font-label-caps text-[9.5px] sm:text-[10px] tracking-[0.18em] text-primary font-semibold uppercase">
                {language === "id"
                  ? `KATALOG AKTIF · ${visibleProducts.length} MENU`
                  : `ACTIVE CATALOG · ${visibleProducts.length} ITEMS`}
              </span>
            </div>

            <h2
              className="font-headline-lg text-[29px] sm:text-[36px] md:text-[42px] leading-[1.12] text-[#1c1b1b] mb-2 tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {language === "id" ? (
                <>
                  Menu Batch{" "}
                  <span className="text-[#0d3b84] italic">Minggu Ini.</span>
                </>
              ) : (
                <>
                  This Week&apos;s{" "}
                  <span className="text-[#0d3b84] italic">Batch Menu.</span>
                </>
              )}
            </h2>
            <p className="font-body-md text-on-surface-variant text-[13px] sm:text-[14.5px] leading-relaxed max-w-[300px] sm:max-w-md mx-auto">
              {language === "id"
                ? "Dipanggang segar di Bekasi · Klik menu untuk pilih varian & pesan."
                : "Freshly baked in Bekasi · Tap any menu to pick flavors & order."}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 lg:gap-7">
            {visibleProducts.map((product, index) => {
              const isAvailable =
                (product as LocalizedProduct & { isAvailable?: boolean })
                  .isAvailable !== false;
              const isFeaturedMobile = hasMobileFeatured && index === 0;

              const optionCount = product.options?.length || 0;

              const ctaLabel =
                !isAvailable && !isBatchClosed
                  ? language === "id"
                    ? "Slot Penuh"
                    : "Slot Full"
                  : optionCount > 1
                  ? language === "id"
                    ? "Lihat Varian"
                    : "View Flavors"
                  : language === "id"
                  ? "Lihat Detail"
                  : "View Details";

              const showArrow = isBatchClosed || isAvailable;
              const productImages =
                Array.isArray(product.images) && product.images.length > 0
                  ? product.images
                  : [product.imageUrl];

              return (
                <article
                  key={product.id}
                  onClick={() => setActiveProduct(product)}
                  className={`flex flex-col h-full group cursor-pointer border border-[#DCE7F5] bg-white transition-all duration-300 hover:shadow-[0_16px_34px_-14px_rgba(13,59,132,0.22)] hover:border-primary/40 shadow-[0_6px_20px_-12px_rgba(13,59,132,0.14)] relative ${
                    isFeaturedMobile
                      ? "col-span-2 md:col-span-1 rounded-[22px] p-3 sm:p-4"
                      : "col-span-1 rounded-[18px] md:rounded-[22px] p-2.5 sm:p-3.5 md:p-4"
                  }`}
                >
                  {/* Product Image / Multi-Photo Carousel */}
                  <div
                    className={`relative overflow-hidden bg-[#f5f3f0] ${
                      isFeaturedMobile
                        ? "h-48 sm:h-56 md:h-72 rounded-[15px] mb-3 md:mb-4"
                        : "aspect-square md:aspect-auto md:h-72 rounded-[13px] md:rounded-[16px] mb-2.5 md:mb-4"
                    }`}
                  >
                    <PhotoCarousel
                      images={productImages}
                      alt={product.imageAlt}
                      sizes={
                        isFeaturedMobile
                          ? "(max-width: 768px) 95vw, 33vw"
                          : "(max-width: 768px) 46vw, 33vw"
                      }
                      autoPlayMs={productImages.length > 1 ? 4400 + (index % 3) * 700 : 0}
                      interactive={productImages.length > 1}
                      showDots={productImages.length > 1}
                      showArrows={false}
                      dotPosition="bottom-left"
                      imgClassName="object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Top-Left Badge */}
                    {!isAvailable && !isBatchClosed ? (
                      <div className="absolute top-2 left-2 md:top-3 md:left-3 bg-neutral-900/85 text-white px-2 py-0.5 md:px-2.5 md:py-1 rounded-full text-[8px] md:text-[9px] font-label-caps tracking-wider backdrop-blur-xs uppercase">
                        {language === "id" ? "SLOT PENUH" : "SLOT FULL"}
                      </div>
                    ) : isFeaturedMobile ? (
                      <div className="absolute top-2.5 left-2.5 md:top-3 md:left-3 bg-[#FFF7DC]/95 backdrop-blur-xs border border-[#EBD89A] text-[#1c1b1b] px-2.5 py-1 rounded-full text-[8.5px] md:text-[9px] font-label-caps tracking-[0.12em] font-semibold uppercase shadow-2xs inline-flex items-center gap-1">
                        <span className="text-amber-500">★</span>
                        <span>
                          {optionCount > 1
                            ? `${language === "id" ? "Favorit" : "Featured"} · ${optionCount} ${language === "id" ? "Varian" : "Flavors"}`
                            : language === "id"
                            ? "Menu Unggulan"
                            : "Signature"}
                        </span>
                      </div>
                    ) : optionCount > 1 ? (
                      <div className="absolute top-2 left-2 md:top-3 md:left-3 bg-[#FFF7DC]/95 backdrop-blur-xs border border-[#EBD89A] text-[#1c1b1b] px-2 py-0.5 md:px-2.5 md:py-1 rounded-full text-[8px] md:text-[9px] font-label-caps tracking-[0.1em] font-semibold uppercase shadow-2xs">
                        {optionCount} {language === "id" ? "Varian" : "Flavors"}
                      </div>
                    ) : null}

                    {/* Desktop Price Pill (kept off small mobile 2-col squares for cleaner photos) */}
                    <div className="hidden md:block absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm border border-[#DCE7F5] px-3 py-1 rounded-full shadow-xs">
                      <span className="font-label-caps text-[10.5px] tracking-wider text-primary font-bold">
                        {optionCount > 1
                          ? `${language === "id" ? "Mulai" : "From"} ${product.price}`
                          : product.price}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  {isFeaturedMobile ? (
                    <div className="flex flex-col flex-grow text-left md:text-center px-0.5 md:px-1">
                      <div className="flex items-start justify-between gap-3 md:block">
                        <div className="min-w-0 flex-1">
                          <h3
                            className="font-headline-md text-[19px] sm:text-[21px] md:text-[22px] text-[#1c1b1b] mb-1 group-hover:text-primary transition-colors leading-snug"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                          >
                            {product.name}
                          </h3>
                          <p className="font-body-md text-on-surface-variant text-[12.5px] sm:text-[13.5px] line-clamp-2 leading-relaxed md:mb-4">
                            {product.description[language]}
                          </p>
                        </div>
                      </div>

                      {/* Mobile Featured Footer Row */}
                      <div className="mt-3 pt-2.5 border-t border-[#EFF4FB] flex items-center justify-between gap-2 md:hidden">
                        <div>
                          {optionCount > 1 && (
                            <span className="block font-label-caps text-[8.5px] tracking-[0.14em] text-on-surface-variant uppercase">
                              {language === "id" ? "Mulai dari" : "Starting from"}
                            </span>
                          )}
                          <span className="font-body-md text-[14.5px] font-bold text-primary">
                            {product.price}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 py-2 px-4 rounded-full bg-primary text-white font-label-caps text-[10px] tracking-[0.14em] uppercase font-semibold shadow-xs">
                          <span>{ctaLabel}</span>
                          {showArrow && <span>→</span>}
                        </span>
                      </div>

                      {/* Desktop Uniform Footer */}
                      <div className="hidden md:flex mt-auto pt-3 border-t border-[#EFF4FB] items-center justify-center">
                        <span className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-full bg-[#EFF4FB] group-hover:bg-primary text-primary group-hover:text-white font-label-caps text-[10.5px] tracking-[0.16em] uppercase font-semibold transition-colors">
                          <span>{ctaLabel}</span>
                          {showArrow && (
                            <span className="text-xs group-hover:translate-x-1 transition-transform">
                              →
                            </span>
                          )}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col flex-grow text-left md:text-center px-0.5 md:px-1">
                      <h3
                        className="font-headline-md text-[15px] sm:text-[17px] md:text-[22px] text-[#1c1b1b] mb-1 md:mb-1.5 group-hover:text-primary transition-colors leading-[1.22] line-clamp-2"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {product.name}
                      </h3>

                      {/* Description visible on sm+/desktop, hidden on compact 2-col mobile to keep cards crisp */}
                      <p className="hidden md:block font-body-md text-on-surface-variant text-[13.5px] mb-4 flex-grow line-clamp-2 leading-relaxed">
                        {product.description[language]}
                      </p>

                      {/* Mobile 2-Col Compact Price + Plus CTA Row */}
                      <div className="mt-auto pt-2 flex items-end justify-between gap-1.5 md:hidden">
                        <div className="min-w-0">
                          {optionCount > 1 && (
                            <span className="block font-label-caps text-[8px] tracking-[0.12em] text-on-surface-variant uppercase leading-none mb-0.5">
                              {language === "id" ? "Mulai" : "From"}
                            </span>
                          )}
                          <span className="font-body-md text-[12.5px] sm:text-[13.5px] font-bold text-primary whitespace-nowrap block leading-tight">
                            {product.price}
                          </span>
                        </div>
                        <span
                          aria-hidden="true"
                          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs sm:text-sm leading-none font-medium shadow-xs group-hover:scale-105 transition-transform flex-shrink-0"
                        >
                          <span className="group-hover:translate-x-0.5 transition-transform">
                            →
                          </span>
                        </span>
                      </div>

                      {/* Desktop Uniform Footer */}
                      <div className="hidden md:flex mt-auto pt-3 border-t border-[#EFF4FB] items-center justify-center">
                        <span className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-full bg-[#EFF4FB] group-hover:bg-primary text-primary group-hover:text-white font-label-caps text-[10.5px] tracking-[0.16em] uppercase font-semibold transition-colors">
                          <span>{ctaLabel}</span>
                          {showArrow && (
                            <span className="text-xs group-hover:translate-x-1 transition-transform">
                              →
                            </span>
                          )}
                        </span>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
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
