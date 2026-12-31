"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";
import { useCart, formatIdr, parseIdrPrice } from "@/context/CartContext";
import {
  LocalizedProduct,
  LocalizedProductOption,
  translations,
} from "@/data/translations";
import PhotoCarousel from "@/components/PhotoCarousel";
import PhotoLightbox from "@/components/PhotoLightbox";

interface ProductDrawerProps {
  product: LocalizedProduct | null;
  isOpen: boolean;
  onClose: () => void;
}

type AccordionKey = "ingredients" | "serving" | "schedule" | null;

export default function ProductDrawer({
  product,
  isOpen,
  onClose,
}: ProductDrawerProps) {
  const { language } = useLanguage();
  const { content, settings, whatsappNumber } = useStore();
  const { addItem, setIsCartOpen } = useCart();
  const t = translations.drawer;
  const cartT = translations.cart;

  const activeBatch = settings.activeBatch;
  const isBatchClosed = activeBatch?.status === "closed";

  const paymentMethodsFull =
    content.howToOrder?.paymentMethods &&
    content.howToOrder.paymentMethods.length > 0
      ? content.howToOrder.paymentMethods
      : translations.payment.methods;

  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const [selection, setSelection] = useState<{
    productId: string | null;
    option: LocalizedProductOption | null;
    quantity: number;
    photoIndex: number;
    openAccordion: AccordionKey;
  }>({
    productId: null,
    option: null,
    quantity: 1,
    photoIndex: 0,
    openAccordion: null,
  });

  const defaultOption =
    product && product.options && product.options.length > 0
      ? product.options[0]
      : null;

  const isCurrentProduct =
    isOpen && product !== null && selection.productId === product.id;

  const selectedOption = isCurrentProduct ? selection.option : defaultOption;
  const quantity = isCurrentProduct ? selection.quantity : 1;
  const photoIndex = isCurrentProduct ? selection.photoIndex : 0;
  const openAccordion = isCurrentProduct ? selection.openAccordion : null;

  const handleClose = useCallback(() => {
    setIsLightboxOpen(false);
    setSelection({
      productId: null,
      option: null,
      quantity: 1,
      photoIndex: 0,
      openAccordion: null,
    });
    onClose();
  }, [onClose]);

  const handleSelectOption = (opt: LocalizedProductOption) => {
    if (!product) return;
    setSelection({
      productId: product.id,
      option: opt,
      quantity: 1,
      photoIndex,
      openAccordion,
    });
  };

  const handleUpdateQuantity = (nextQty: number) => {
    if (!product) return;
    setSelection({
      productId: product.id,
      option: selectedOption,
      quantity: Math.min(99, Math.max(1, nextQty)),
      photoIndex,
      openAccordion,
    });
  };

  const handleToggleAccordion = (key: Exclude<AccordionKey, null>) => {
    if (!product) return;
    setSelection({
      productId: product.id,
      option: selectedOption,
      quantity,
      photoIndex,
      openAccordion: openAccordion === key ? null : key,
    });
  };

  // Ref-counted body scroll lock so transitioning to CartDrawer stays locked
  useEffect(() => {
    if (!isOpen) return;
    const prevCount = Number(document.body.dataset.scrollLocks || "0");
    document.body.dataset.scrollLocks = String(prevCount + 1);
    document.body.style.overflow = "hidden";

    return () => {
      const nextCount = Math.max(
        0,
        Number(document.body.dataset.scrollLocks || "1") - 1
      );
      if (nextCount === 0) {
        delete document.body.dataset.scrollLocks;
        document.body.style.overflow = "";
      } else {
        document.body.dataset.scrollLocks = String(nextCount);
      }
    };
  }, [isOpen]);

  // Escape key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  if (!isOpen || !product) return null;

  const productImages =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : [product.imageUrl];
  const hasMultipleImages = productImages.length > 1;
  const hasMultipleOptions = (product.options?.length || 0) > 1;

  const currentPrice = selectedOption ? selectedOption.price : product.price;
  const unitPrice = parseIdrPrice(currentPrice);
  const lineTotal = unitPrice * quantity;
  const currentOptionObj = selectedOption
    ? selectedOption.name
    : { en: "Regular", id: "Standar" };
  const currentOptionName = currentOptionObj[language];

  const fullDesc =
    product.fullDescription?.[language] ||
    product.description?.[language] ||
    "";

  const tastingNotesList = product.tastingNotes?.[language] || [];
  const ingredientsList = product.ingredients?.[language] || [];
  const servingGuideText = product.servingGuide
    ? typeof product.servingGuide === "string"
      ? product.servingGuide
      : product.servingGuide[language] ||
        product.servingGuide.id ||
        product.servingGuide.en
    : "";

  const waMessage = isBatchClosed
    ? t.waClosedMessage(language, product.name)
    : t.waMessage(
        language,
        product.name,
        currentOptionName,
        currentPrice,
        activeBatch?.name,
        activeBatch?.deliveryWindow
      );

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      productName: product.name,
      optionName: {
        en: currentOptionObj.en,
        id: currentOptionObj.id,
      },
      unitPrice,
      priceLabel: currentPrice,
      imageUrl: productImages[0] || product.imageUrl,
      quantity,
    });
    handleClose();
    setIsCartOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop (visible on tablet/desktop side-drawer) */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity duration-300 animate-fade-in"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Full-Screen Detail View on Mobile (100dvh) / Sleek Side Drawer on Desktop */}
      <div className="relative z-50 w-full sm:max-w-[480px] h-[100dvh] bg-[#F9F8F5] shadow-2xl flex flex-col overflow-hidden sm:border-l border-[#E5E2DC] animate-slide-in">
        {/* Scrollable Content (Photo Full-Bleed Edge-to-Edge at Top) */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          {/* Full-Bleed Hero Photo Carousel */}
          <div className="relative h-[300px] sm:h-[320px] w-full bg-[#f0eee9] overflow-hidden group">
            <PhotoCarousel
              images={productImages}
              alt={product.imageAlt}
              priority
              sizes="(max-width: 640px) 100vw, 480px"
              autoPlayMs={hasMultipleImages && !isLightboxOpen ? 4200 : 0}
              interactive
              showDots={hasMultipleImages}
              showArrows={hasMultipleImages}
              dotPosition="bottom-center"
              activeIndex={photoIndex}
              onImageClick={() => setIsLightboxOpen(true)}
              onIndexChange={(idx) =>
                setSelection({
                  productId: product.id,
                  option: selectedOption,
                  quantity,
                  photoIndex: idx,
                  openAccordion,
                })
              }
            />

            {/* Top-Left Floating Frosted Back Button (Mobile) / Close on Desktop */}
            <button
              type="button"
              onClick={handleClose}
              className="absolute top-3.5 left-3.5 z-30 h-9 px-3 sm:w-9 sm:px-0 rounded-full bg-white/90 hover:bg-white text-[#1c1b1b] shadow-md backdrop-blur-md border border-white/60 inline-flex items-center justify-center gap-1.5 transition-transform active:scale-95 cursor-pointer"
              aria-label={language === "id" ? "Kembali ke menu" : "Back to menu"}
            >
              <span className="text-base leading-none">←</span>
              <span className="sm:hidden font-label-caps text-[9.5px] tracking-[0.14em] font-semibold uppercase">
                {language === "id" ? "Kembali" : "Back"}
              </span>
            </button>

            {/* Top-Right Compact Halal Trust Badge */}
            <div className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 bg-white/90 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/60 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="font-label-caps text-[9px] tracking-[0.14em] text-[#1c1b1b] font-semibold uppercase">
                100% Halal
              </span>
            </div>

            {/* Bottom-Right Subtle Fullscreen Expand Cue */}
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label={language === "id" ? "Lihat foto penuh" : "View full photo"}
              className="absolute bottom-3 right-3 z-20 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-xs border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">
                open_in_full
              </span>
            </button>
          </div>

          {/* Compact Thumbnail Strip (Only if >1 photo) */}
          {hasMultipleImages && (
            <div className="px-4 sm:px-6 pt-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
              {productImages.map((imgUrl, idx) => {
                const isActive = idx === photoIndex % productImages.length;
                return (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() =>
                      setSelection({
                        productId: product.id,
                        option: selectedOption,
                        quantity,
                        photoIndex: idx,
                        openAccordion,
                      })
                    }
                    className={`relative w-11 h-11 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all cursor-pointer ${
                      isActive
                        ? "border-primary ring-1 ring-primary/30 opacity-100"
                        : "border-[#DCE7F5] opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={imgUrl}
                      alt={`${product.name} ${idx + 1}`}
                      fill
                      sizes="44px"
                      className="object-cover"
                      unoptimized={imgUrl.startsWith("http")}
                    />
                  </button>
                );
              })}
            </div>
          )}

          {/* Main Product Details Body */}
          <div className="px-5 sm:px-6 pt-5 pb-6 space-y-5">
            {/* 1. Title & Price — Clean, Zero Duplicate Subtitle */}
            <div className="space-y-2.5">
              <div className="flex items-baseline justify-between gap-3">
                <h2
                  className="font-headline-lg text-[26px] sm:text-[30px] leading-[1.15] text-[#1c1b1b] tracking-tight min-w-0"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {product.name}
                </h2>
                <span className="font-body-md text-[18px] sm:text-[21px] font-bold text-primary whitespace-nowrap flex-shrink-0">
                  {currentPrice}
                </span>
              </div>

              {/* 2. Appetizing Description directly connected to title */}
              {fullDesc && (
                <p className="font-body-md text-[13.5px] text-on-surface-variant leading-relaxed">
                  {fullDesc}
                </p>
              )}
            </div>

            {/* 3. Sensory Flavor Strip (Strictly 1 Neat Horizontal Row) */}
            {tastingNotesList.length > 0 && (
              <div className="-mx-5 sm:-mx-6 px-5 sm:px-6 flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar">
                {tastingNotesList.map((note) => (
                  <span
                    key={note}
                    className="inline-flex items-center gap-1 bg-white border border-[#DCE7F5] px-2.5 py-1 rounded-full text-[11px] font-medium text-[#1c1b1b] whitespace-nowrap flex-shrink-0 shadow-2xs"
                  >
                    <span className="text-primary text-[9px]">✦</span>
                    <span>{note}</span>
                  </span>
                ))}
              </div>
            )}

            {/* 4. Variant / Flavor Selector (ONLY rendered when product has >1 option) */}
            {hasMultipleOptions && product.options && (
              <div className="space-y-2">
                <label className="font-label-caps text-[10px] tracking-[0.18em] text-primary font-semibold block uppercase">
                  {language === "id" ? "Pilih Varian Rasa" : "Choose Your Flavor"}
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {product.options.map((opt) => {
                    const isSelected = selectedOption?.name.en === opt.name.en;
                    return (
                      <button
                        key={opt.name.en}
                        type="button"
                        onClick={() => handleSelectOption(opt)}
                        className={`flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? "border-primary bg-white shadow-xs ring-1 ring-primary/25"
                            : "border-[#E5E2DC] bg-white/60 hover:border-primary/40 hover:bg-white"
                        }`}
                      >
                        <div className="flex items-start gap-2.5 min-w-0 flex-1">
                          <span
                            className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                              isSelected
                                ? "border-primary bg-primary"
                                : "border-[#C9C5BD] bg-white"
                            }`}
                          >
                            {isSelected && (
                              <span className="w-1.5 h-1.5 rounded-full bg-white" />
                            )}
                          </span>
                          <div className="min-w-0">
                            <span className="font-body-md text-[13.5px] font-semibold text-[#1c1b1b] block leading-snug">
                              {opt.name[language]}
                            </span>
                            {opt.description?.[language] && (
                              <span className="font-body-md text-[11.5px] text-on-surface-variant block leading-snug mt-0.5">
                                {opt.description[language]}
                              </span>
                            )}
                          </div>
                        </div>
                        <span
                          className={`font-body-md text-[13.5px] font-bold whitespace-nowrap flex-shrink-0 ${
                            isSelected ? "text-primary" : "text-[#1c1b1b]"
                          }`}
                        >
                          {opt.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 5. Clean 1-Line PO Status Strip */}
            {activeBatch?.enabled && (
              <div
                className={`rounded-xl px-3.5 py-2.5 border flex items-center gap-2 text-[12px] leading-snug ${
                  isBatchClosed
                    ? "bg-[#FFF8DF] border-[#EBD89A] text-[#1c1b1b]"
                    : activeBatch.status === "open"
                    ? "bg-[#EFF4FB] border-[#D4E2F4] text-[#1c1b1b]"
                    : "bg-amber-50 border-amber-200 text-amber-950"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    activeBatch.status === "open"
                      ? "bg-emerald-500 animate-pulse"
                      : "bg-amber-500"
                  }`}
                />
                <span className="min-w-0">
                  {isBatchClosed ? (
                    <>
                      <strong className="font-semibold text-primary">
                        {language === "id"
                          ? "PO Istirahat Minggu Ini"
                          : "Weekly PO Resting"}
                      </strong>{" "}
                      ·{" "}
                      {language === "id"
                        ? "Bisa simpan untuk batch berikutnya"
                        : "Save to inquire next batch"}
                    </>
                  ) : activeBatch.status === "open" ? (
                    <>
                      <strong className="font-semibold text-primary uppercase">
                        {activeBatch.name}
                      </strong>{" "}
                      · {language === "id" ? "Kirim" : "Delivery"}{" "}
                      <strong>{activeBatch.deliveryWindow}</strong>
                    </>
                  ) : (
                    <>
                      <strong className="font-semibold uppercase">
                        {activeBatch.name}
                      </strong>{" "}
                      ·{" "}
                      {language === "id"
                        ? "Slot Penuh — Tanya batch berikutnya"
                        : "Sold Out — Inquire next batch"}
                    </>
                  )}
                </span>
              </div>
            )}

            {/* 6. Grouped White Card with 3 Crisp 1-Line Accordions */}
            <div className="bg-white rounded-2xl border border-[#EAE6DF] px-4 divide-y divide-[#F1EDE6] shadow-2xs">
              {/* Accordion 1: Ingredients */}
              {ingredientsList.length > 0 && (
                <div>
                  <button
                    type="button"
                    onClick={() => handleToggleAccordion("ingredients")}
                    className="w-full py-3.5 flex items-center justify-between gap-2 text-left cursor-pointer group"
                  >
                    <span className="flex items-center gap-2.5 text-[13px] font-semibold text-[#1c1b1b] group-hover:text-primary transition-colors">
                      <span className="text-primary text-xs">✦</span>
                      <span>
                        {language === "id"
                          ? "Bahan & Kehalalan"
                          : "Halal Ingredients"}
                      </span>
                    </span>
                    <span
                      className={`text-on-surface-variant text-xs transition-transform duration-200 ${
                        openAccordion === "ingredients" ? "rotate-180" : ""
                      }`}
                    >
                      ▾
                    </span>
                  </button>
                  {openAccordion === "ingredients" && (
                    <div className="pb-3.5 pl-5 text-[12.5px] text-on-surface-variant leading-relaxed">
                      {ingredientsList.join(" · ")}
                    </div>
                  )}
                </div>
              )}

              {/* Accordion 2: Serving & Storage */}
              {servingGuideText && (
                <div>
                  <button
                    type="button"
                    onClick={() => handleToggleAccordion("serving")}
                    className="w-full py-3.5 flex items-center justify-between gap-2 text-left cursor-pointer group"
                  >
                    <span className="flex items-center gap-2.5 text-[13px] font-semibold text-[#1c1b1b] group-hover:text-primary transition-colors">
                      <span className="text-xs">❄️</span>
                      <span>
                        {language === "id"
                          ? "Saran Penyajian & Daya Tahan"
                          : "Serving & Storage"}
                      </span>
                    </span>
                    <span
                      className={`text-on-surface-variant text-xs transition-transform duration-200 ${
                        openAccordion === "serving" ? "rotate-180" : ""
                      }`}
                    >
                      ▾
                    </span>
                  </button>
                  {openAccordion === "serving" && (
                    <div className="pb-3.5 pl-5 text-[12.5px] text-on-surface-variant leading-relaxed">
                      {servingGuideText}
                    </div>
                  )}
                </div>
              )}

              {/* Accordion 3: Shipping & Payment */}
              <div>
                <button
                  type="button"
                  onClick={() => handleToggleAccordion("schedule")}
                  className="w-full py-3.5 flex items-center justify-between gap-2 text-left cursor-pointer group"
                >
                  <span className="flex items-center gap-2.5 text-[13px] font-semibold text-[#1c1b1b] group-hover:text-primary transition-colors">
                    <span className="text-xs">💳</span>
                    <span>
                      {language === "id"
                        ? "Pengiriman & Pembayaran"
                        : "Delivery & Payment"}
                    </span>
                  </span>
                  <span
                    className={`text-on-surface-variant text-xs transition-transform duration-200 ${
                      openAccordion === "schedule" ? "rotate-180" : ""
                    }`}
                  >
                    ▾
                  </span>
                </button>
                {openAccordion === "schedule" && (
                  <div className="pb-3.5 pl-5 space-y-1.5 text-[12.5px] text-on-surface-variant leading-relaxed">
                    {activeBatch?.orderWindow && (
                      <p>
                        <strong className="text-[#1c1b1b]">
                          {language === "id" ? "Jadwal Order:" : "Order Window:"}
                        </strong>{" "}
                        {activeBatch.orderWindow}
                      </p>
                    )}
                    {activeBatch?.deliveryWindow && (
                      <p>
                        <strong className="text-[#1c1b1b]">
                          {language === "id" ? "Jadwal Kirim:" : "Delivery:"}
                        </strong>{" "}
                        {activeBatch.deliveryWindow} (Gojek/Grab · Bekasi &amp; Jabodetabek)
                      </p>
                    )}
                    <p>
                      <strong className="text-[#1c1b1b]">
                        {language === "id" ? "Pembayaran:" : "Payment:"}
                      </strong>{" "}
                      {paymentMethodsFull.join(", ")}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Ergonomic 1-Row Thumb-Zone Bottom Action Bar */}
        <div className="border-t border-[#E5E2DC] px-4 sm:px-6 pt-3 pb-4 bg-white/95 backdrop-blur-md sticky bottom-0 z-20 shadow-[0_-8px_24px_-12px_rgba(13,59,132,0.12)]">
          <div className="flex items-center gap-2.5">
            {/* Compact Quantity Stepper */}
            <div className="inline-flex items-center h-12 rounded-full border border-[#DCE7F5] bg-[#F9F8F5] px-1 flex-shrink-0">
              <button
                type="button"
                onClick={() => handleUpdateQuantity(quantity - 1)}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#1c1b1b] hover:bg-white transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer text-base font-medium"
              >
                &minus;
              </button>
              <span className="w-7 text-center font-body-md text-[14px] font-bold text-[#1c1b1b] select-none">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => handleUpdateQuantity(quantity + 1)}
                aria-label="Increase quantity"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#1c1b1b] hover:bg-white transition-colors cursor-pointer text-base font-medium"
              >
                +
              </button>
            </div>

            {/* Primary Add-to-Bag CTA */}
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 h-12 bg-primary text-white font-label-caps font-semibold text-[10.5px] sm:text-[11px] tracking-[0.14em] px-4 rounded-full text-center hover:opacity-95 active:scale-[0.99] transition-all shadow-md shadow-primary/20 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[17px]">
                shopping_bag
              </span>
              <span>
                {language === "id" ? "Tambah" : "Add"} ·{" "}
                {unitPrice > 0 ? formatIdr(lineTotal) : currentPrice}
              </span>
            </button>
          </div>

          {/* Subtle Single-Item Direct WA Micro-Link */}
          <div className="mt-2 text-center">
            <a
              href={`https://wa.me/${whatsappNumber}?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-[11px] font-body-md text-on-surface-variant hover:text-primary transition-colors underline decoration-[#D8D3CA] underline-offset-4"
            >
              {cartT.directWa[language]}
            </a>
          </div>
        </div>
      </div>

      {/* Full-Screen Photo Lightbox */}
      <PhotoLightbox
        images={productImages}
        alt={product.name}
        isOpen={isLightboxOpen}
        activeIndex={photoIndex}
        onIndexChange={(idx) =>
          setSelection({
            productId: product.id,
            option: selectedOption,
            quantity,
            photoIndex: idx,
            openAccordion,
          })
        }
        onClose={() => setIsLightboxOpen(false)}
      />
    </div>
  );
}
