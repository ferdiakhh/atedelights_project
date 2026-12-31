"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";
import {
  LocalizedProduct,
  LocalizedProductOption,
  translations,
} from "@/data/translations";

interface ProductDrawerProps {
  product: LocalizedProduct | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductDrawer({
  product,
  isOpen,
  onClose,
}: ProductDrawerProps) {
  const { language } = useLanguage();
  const { settings, whatsappNumber } = useStore();
  const t = translations.drawer;
  const paymentT = translations.payment;

  const activeBatch = settings.activeBatch;
  const isBatchClosed = activeBatch?.status === "closed";

  const [selectedOption, setSelectedOption] =
    useState<LocalizedProductOption | null>(null);

  // Sync selected option when product changes
  useEffect(() => {
    if (product && product.options && product.options.length > 0) {
      setSelectedOption(product.options[0]);
    } else {
      setSelectedOption(null);
    }
  }, [product]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Escape key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const currentPrice = selectedOption ? selectedOption.price : product.price;
  const currentOptionName = selectedOption
    ? selectedOption.name[language]
    : language === "en"
    ? "Regular"
    : "Standar";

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

  const ctaButtonText = isBatchClosed
    ? t.closedBtn[language]
    : t.confirmBtn[language];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative z-50 w-full max-w-xl bg-[#F9F8F5] h-full shadow-2xl flex flex-col overflow-hidden border-l border-[#E5E2DC] animate-slide-in">
        {/* Top Sticky Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E2DC] bg-[#F9F8F5]/95 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="font-label-caps text-[11px] tracking-[0.2em] text-on-surface">
              {t.badge[language]}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#eae7e4] text-on-surface transition-colors cursor-pointer"
            aria-label="Close detail drawer"
          >
            <span className="text-xl leading-none">&times;</span>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">
          {/* Main Photo Banner */}
          <div className="relative h-72 sm:h-80 w-full rounded-xl overflow-hidden border border-[#E5E2DC] bg-white shadow-sm">
            <Image
              src={product.imageUrl}
              alt={product.imageAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 550px"
              className="object-cover"
            />
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#E5E2DC] shadow-sm">
              <span className="font-label-caps text-[9px] tracking-[0.18em] text-primary font-semibold">
                {t.dropTag[language]}
              </span>
            </div>
          </div>

          {/* Title & Pricing */}
          <div>
            <span className="font-label-caps text-[10px] tracking-[0.2em] text-on-surface-variant block mb-1.5">
              {t.seriesTag[language]}
            </span>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2
                className="font-headline-lg text-3xl sm:text-4xl text-on-surface"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {product.name}
              </h2>
              <span className="font-body-md text-xl sm:text-2xl font-semibold text-primary">
                {currentPrice}
              </span>
            </div>
            <p className="font-body-md text-[14px] text-on-surface-variant mt-2 leading-relaxed">
              {product.fullDescription[language]}
            </p>
          </div>

          {/* Pre-Order Batch Schedule Card */}
          {activeBatch?.enabled && (
            <div className="bg-[#FAF7F2] border border-[#E5DFD5] p-3.5 rounded-lg space-y-2 text-xs shadow-2xs">
              <div className="flex items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        activeBatch.status === "open"
                          ? "bg-emerald-500 animate-pulse"
                          : "bg-amber-500"
                      }`}
                    />
                    <span className="font-label-caps text-[10px] tracking-[0.16em] text-primary font-bold uppercase">
                      {isBatchClosed
                        ? language === "id"
                          ? "PO MINGGU INI ISTIRAHAT"
                          : "WEEKLY PO RESTING"
                        : `${activeBatch.name} · ${
                            activeBatch.status === "open"
                              ? language === "id"
                                ? "SLOT TERSEDIA"
                                : "SLOT OPEN"
                              : language === "id"
                              ? "SLOT PENUH"
                              : "LIMITED"
                          }`}
                    </span>
                  </div>
                  <span className="text-[12px] text-on-surface font-medium block">
                    {language === "id" ? "Jadwal Kirim:" : "Dispatch Day:"}{" "}
                    <strong className="text-neutral-900">
                      {activeBatch.deliveryWindow}
                    </strong>
                  </span>
                </div>
                <span className="text-[10px] text-on-surface-variant font-mono bg-white px-2.5 py-1 rounded border border-[#E5E2DC] flex-shrink-0">
                  Order: {activeBatch.orderWindow}
                </span>
              </div>

              {isBatchClosed && (
                <p className="text-[12px] text-on-surface-variant leading-relaxed pt-2 border-t border-[#E5DFD5]">
                  {t.closedNote[language]}
                </p>
              )}
            </div>
          )}

          {/* Portion / Size Selector */}
          {product.options && product.options.length > 0 && (
            <div className="space-y-3">
              <label className="font-label-caps text-[11px] tracking-[0.18em] text-on-surface block uppercase">
                {t.formatLabel[language]}
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {product.options.map((opt) => {
                  const isSelected = selectedOption?.name.en === opt.name.en;
                  return (
                    <button
                      key={opt.name.en}
                      onClick={() => setSelectedOption(opt)}
                      className={`flex items-center justify-between p-3.5 rounded-lg border text-left transition-all cursor-pointer ${
                        isSelected
                          ? "border-primary bg-white shadow-sm ring-1 ring-primary/30"
                          : "border-[#E5E2DC] bg-[#fcfbfa] hover:border-primary/40"
                      }`}
                    >
                      <div>
                        <span className="font-body-md text-[14px] font-medium text-on-surface block">
                          {opt.name[language]}
                        </span>
                        {opt.description && (
                          <span className="font-body-md text-[12px] text-on-surface-variant">
                            {opt.description[language]}
                          </span>
                        )}
                      </div>
                      <span
                        className={`font-body-md text-[14px] font-semibold ${
                          isSelected ? "text-primary" : "text-on-surface"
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

          {/* Tasting Notes */}
          {product.tastingNotes && (
            <div className="space-y-2.5">
              <span className="font-label-caps text-[11px] tracking-[0.18em] text-on-surface block uppercase">
                {t.tastingLabel[language]}
              </span>
              <div className="flex flex-wrap gap-2">
                {product.tastingNotes[language].map((note) => (
                  <span
                    key={note}
                    className="bg-white border border-[#E5E2DC] px-3 py-1.5 rounded-full text-[12px] font-body-md text-on-surface shadow-2xs"
                  >
                    ✦ {note}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Ingredients */}
          {product.ingredients && (
            <div className="border-t border-[#E5E2DC] pt-5 space-y-2">
              <span className="font-label-caps text-[11px] tracking-[0.18em] text-on-surface block uppercase">
                {t.ingredientsLabel[language]}
              </span>
              <p className="font-body-md text-[13px] text-on-surface-variant leading-relaxed">
                {product.ingredients[language].join(" · ")}
              </p>
            </div>
          )}

          {/* Serving Guide */}
          {product.servingGuide && (
            <div className="bg-[#f0edea] border border-[#e2ded9] p-4 rounded-lg space-y-1.5">
              <span className="font-label-caps text-[10px] tracking-[0.18em] text-on-surface font-semibold block uppercase">
                {t.servingLabel[language]}
              </span>
              <p className="font-body-md text-[12px] text-on-surface-variant leading-relaxed">
                {typeof product.servingGuide === "string"
                  ? product.servingGuide
                  : product.servingGuide[language] ||
                    product.servingGuide.id ||
                    product.servingGuide.en}
              </p>
            </div>
          )}

          {/* Payment Methods Note */}
          <div className="bg-white border border-[#E5E2DC] p-3.5 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="font-label-caps text-[10px] tracking-[0.16em] text-on-surface-variant uppercase font-semibold">
              {paymentT.label[language]}
            </span>
            <span className="font-body-md text-[12.5px] font-medium text-primary">
              BSI · GoPay · ShopeePay
            </span>
          </div>
        </div>

        {/* Bottom CTA Action Bar */}
        <div className="border-t border-[#E5E2DC] p-5 bg-[#F9F8F5] sticky bottom-0 z-10 flex flex-col gap-2 shadow-lg">
          <div className="flex justify-between items-center text-[12px] text-on-surface-variant px-1">
            <span>
              {isBatchClosed
                ? language === "id"
                  ? "PO Istirahat · Pembayaran: BSI · GoPay · ShopeePay"
                  : "PO Resting · Payment: BSI · GoPay · ShopeePay"
                : activeBatch?.name || t.dispatchTag[language]}
            </span>
            {!isBatchClosed && (
              <span className="font-semibold text-primary">
                {activeBatch?.deliveryWindow
                  ? `${language === "id" ? "Kirim:" : "Delivery:"} ${
                      activeBatch.deliveryWindow
                    }`
                  : t.dispatchDetail[language]}
              </span>
            )}
          </div>

          <a
            href={`https://wa.me/${whatsappNumber}?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-primary text-white font-label-caps text-[11px] tracking-[0.2em] py-4 rounded-full text-center hover:opacity-95 transition-opacity shadow-md flex items-center justify-center gap-2"
          >
            <span>{ctaButtonText}</span>
            <span>&rarr;</span>
          </a>
        </div>
      </div>
    </div>
  );
}
