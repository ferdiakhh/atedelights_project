"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart, formatIdr } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";

export default function CartDrawer() {
  const { language } = useLanguage();
  const { settings, whatsappNumber } = useStore();
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
    clearCart,
    totalItems,
    subtotal,
  } = useCart();

  const cartT = translations.cart;
  const activeBatch = settings.activeBatch;
  const isBatchClosed = activeBatch?.status === "closed";

  const [deliveryDayIndex, setDeliveryDayIndex] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<string>(
    cartT.paymentOptions[0]
  );
  const [customerName, setCustomerName] = useState<string>("");
  const [deliveryArea, setDeliveryArea] = useState<string>("");
  const [orderNote, setOrderNote] = useState<string>("");

  // Ref-counted body scroll lock so CartDrawer never fights ProductDrawer or mobile menu
  useEffect(() => {
    if (!isCartOpen) return;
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
  }, [isCartOpen]);

  // Escape key listener
  useEffect(() => {
    if (!isCartOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCartOpen, setIsCartOpen]);

  const handleBrowseMenu = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsCartOpen(false);
    if (typeof window !== "undefined" && window.location.pathname === "/") {
      e.preventDefault();
      setTimeout(() => {
        const el = document.getElementById("collection");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          window.history.pushState(null, "", "#collection");
        }
      }, 100);
    }
  };

  const deliveryDays = cartT.deliveryDays[language];
  const selectedDeliveryDay = deliveryDays[deliveryDayIndex] ?? deliveryDays[0];

  const waText =
    items.length > 0
      ? cartT.waCheckoutMessage({
          lang: language,
          items: items.map((item) => ({
            productName: item.productName,
            optionName: item.optionName[language],
            quantity: item.quantity,
            unitPrice: item.unitPrice,
          })),
          subtotal,
          batchName: activeBatch?.name,
          isClosed: isBatchClosed,
          deliveryDay: selectedDeliveryDay,
          paymentMethod,
          customerName: customerName.trim() || undefined,
          deliveryArea: deliveryArea.trim() || undefined,
          note: orderNote.trim() || undefined,
        })
      : "";

  const itemCountText =
    language === "en"
      ? `${totalItems} ${totalItems === 1 ? "item" : "items"}`
      : `${totalItems} item`;

  return (
    <>
      {/* 1. Floating Bottom Order Pill (only when items exist and drawer is closed) */}
      {totalItems > 0 && !isCartOpen && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-6 z-40 max-w-[calc(100vw-2rem)] animate-fade-in">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-3 sm:gap-4 bg-primary text-[#F9F8F5] px-4 sm:px-5 py-3 sm:py-3.5 rounded-full shadow-xl ring-1 ring-white/15 hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
            aria-label={
              language === "id"
                ? `Lihat keranjang pesanan (${totalItems} item, ${formatIdr(subtotal)})`
                : `View order bag (${totalItems} items, ${formatIdr(subtotal)})`
            }
          >
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[19px] text-[#F9F8F5]">
                shopping_bag
              </span>
              <span className="font-label-caps text-[10.5px] sm:text-[11px] tracking-[0.14em] font-semibold whitespace-nowrap">
                {itemCountText}
              </span>
            </div>

            <span className="w-px h-4 bg-[#F9F8F5]/25" aria-hidden="true" />

            <span className="font-body-md text-[13px] sm:text-[14px] font-semibold whitespace-nowrap tabular-nums">
              {formatIdr(subtotal)}
            </span>

            <span className="w-px h-4 bg-[#F9F8F5]/25 hidden xs:block sm:block" aria-hidden="true" />

            <span className="font-label-caps text-[10px] sm:text-[10.5px] tracking-[0.14em] text-[#F9F8F5]/95 whitespace-nowrap flex items-center gap-1">
              <span>{cartT.viewBag[language]}</span>
              <span>&rarr;</span>
            </span>
          </button>
        </div>
      )}

      {/* 2. Slide-Over Cart Drawer */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={cartT.title[language]}
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 animate-fade-in"
            onClick={() => setIsCartOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <div className="relative z-50 w-full sm:max-w-[480px] bg-[#F9F8F5] h-[100dvh] shadow-2xl flex flex-col overflow-hidden sm:border-l border-[#E5E2DC] animate-slide-in">
            {/* Top Sticky Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E2DC] bg-[#F9F8F5]/95 backdrop-blur-md sticky top-0 z-10">
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-label-caps text-[10px] tracking-[0.2em] text-on-surface-variant">
                    {cartT.badge[language]}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <h2
                    className="text-xl sm:text-2xl font-medium text-on-surface leading-tight"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {cartT.title[language]}
                  </h2>
                  {totalItems > 0 && (
                    <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-primary text-[#F9F8F5] font-label-caps text-[10px] font-bold">
                      {totalItems}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="font-label-caps text-[10px] tracking-[0.14em] text-on-surface-variant hover:text-error px-2.5 py-1.5 rounded-full hover:bg-[#eae7e4]/70 transition-colors cursor-pointer"
                  >
                    {cartT.clearBtn[language]}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#eae7e4] text-on-surface transition-colors cursor-pointer"
                  aria-label={
                    language === "id" ? "Tutup keranjang" : "Close order bag"
                  }
                >
                  <span className="text-xl leading-none">&times;</span>
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center px-8 py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-white border border-[#E5E2DC] flex items-center justify-center mb-5 shadow-2xs">
                  <span className="material-symbols-outlined text-[28px] text-primary/75">
                    shopping_bag
                  </span>
                </div>
                <h3
                  className="text-2xl text-on-surface mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {cartT.emptyTitle[language]}
                </h3>
                <p className="font-body-md text-[13.5px] text-on-surface-variant max-w-xs leading-relaxed mb-7">
                  {cartT.emptyDesc[language]}
                </p>
                <Link
                  href="/#collection"
                  onClick={handleBrowseMenu}
                  className="inline-flex items-center justify-center gap-2 bg-primary text-[#F9F8F5] font-label-caps text-[11px] tracking-[0.18em] px-7 py-3.5 rounded-full hover:opacity-95 transition-opacity shadow-sm"
                >
                  <span>{cartT.browseBtn[language]}</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
                  {/* Friendly Closed PO Banner */}
                  {isBatchClosed && (
                    <div className="bg-[#FAF5E8] border border-[#E7D8B6] rounded-xl p-3.5 flex items-start gap-2.5 text-left">
                      <span className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                      <p className="font-body-md text-[12.5px] text-on-surface leading-relaxed">
                        {cartT.closedNotice[language]}
                      </p>
                    </div>
                  )}

                  {/* Cart Items List */}
                  <div className="space-y-3">
                    {items.map((item) => {
                      const lineSubtotal = item.unitPrice * item.quantity;
                      return (
                        <div
                          key={item.key}
                          className="bg-white border border-[#E5E2DC] rounded-xl p-3.5 flex gap-3.5 shadow-2xs"
                        >
                          {/* Product Thumbnail */}
                          <div className="relative w-20 h-20 rounded-lg overflow-hidden border border-[#E5E2DC] flex-shrink-0 bg-[#F9F8F5]">
                            <Image
                              src={item.imageUrl}
                              alt={item.productName}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>

                          {/* Product Info & Controls */}
                          <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h3
                                  className="text-[15px] font-medium text-on-surface leading-snug truncate"
                                  style={{
                                    fontFamily: "'Playfair Display', serif",
                                  }}
                                >
                                  {item.productName}
                                </h3>
                                <p className="font-body-md text-[12px] text-on-surface-variant truncate mt-0.5">
                                  {item.optionName[language]}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.key)}
                                className="w-7 h-7 -mr-1 -mt-1 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-[#F6F3F2] transition-colors cursor-pointer flex-shrink-0"
                                aria-label={
                                  language === "id"
                                    ? `Hapus ${item.productName}`
                                    : `Remove ${item.productName}`
                                }
                              >
                                <span className="material-symbols-outlined text-[17px]">
                                  delete_outline
                                </span>
                              </button>
                            </div>

                            <div className="flex items-center justify-between gap-2 pt-1">
                              {/* Quantity Stepper */}
                              <div className="flex items-center border border-[#E5E2DC] bg-[#F9F8F5] rounded-full p-0.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(item.key, item.quantity - 1)
                                  }
                                  className="w-7 h-7 rounded-full flex items-center justify-center text-on-surface hover:bg-white transition-colors cursor-pointer text-sm font-medium"
                                  aria-label={
                                    language === "id"
                                      ? "Kurangi jumlah"
                                      : "Decrease quantity"
                                  }
                                >
                                  &minus;
                                </button>
                                <span className="w-7 text-center font-body-md text-[13px] font-semibold text-on-surface select-none tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(item.key, item.quantity + 1)
                                  }
                                  className="w-7 h-7 rounded-full flex items-center justify-center text-on-surface hover:bg-white transition-colors cursor-pointer text-sm font-medium"
                                  aria-label={
                                    language === "id"
                                      ? "Tambah jumlah"
                                      : "Increase quantity"
                                  }
                                >
                                  +
                                </button>
                              </div>

                              {/* Line Subtotal */}
                              <span className="font-body-md text-[14px] font-semibold text-primary whitespace-nowrap tabular-nums">
                                {formatIdr(lineSubtotal)}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Lightweight Optional Checkout Details Form */}
                  <div className="bg-white border border-[#E5E2DC] rounded-xl p-4 space-y-4 shadow-2xs">
                    {/* Delivery Day Pills */}
                    <div className="space-y-2">
                      <span className="font-label-caps text-[10px] tracking-[0.16em] text-on-surface block uppercase">
                        {cartT.deliveryDayLabel[language]}
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {deliveryDays.map((day, idx) => {
                          const isSelected = deliveryDayIndex === idx;
                          return (
                            <button
                              key={day}
                              type="button"
                              onClick={() => setDeliveryDayIndex(idx)}
                              className={`py-2 px-3 rounded-full border font-body-md text-[12.5px] font-medium transition-all cursor-pointer ${
                                isSelected
                                  ? "bg-primary border-primary text-[#F9F8F5] shadow-2xs"
                                  : "bg-[#F9F8F5] border-[#E5E2DC] text-on-surface hover:border-primary/40"
                              }`}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Payment Method Pills */}
                    <div className="space-y-2">
                      <span className="font-label-caps text-[10px] tracking-[0.16em] text-on-surface block uppercase">
                        {cartT.paymentLabel[language]}
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {cartT.paymentOptions.map((method) => {
                          const isSelected = paymentMethod === method;
                          return (
                            <button
                              key={method}
                              type="button"
                              onClick={() => setPaymentMethod(method)}
                              className={`py-2 px-2.5 rounded-full border font-body-md text-[12px] font-medium transition-all cursor-pointer ${
                                isSelected
                                  ? "bg-primary border-primary text-[#F9F8F5] shadow-2xs"
                                  : "bg-[#F9F8F5] border-[#E5E2DC] text-on-surface hover:border-primary/40"
                              }`}
                            >
                              {method}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Optional Customer Inputs */}
                    <div className="space-y-3 pt-1 border-t border-[#F0EDE8]">
                      <div>
                        <label
                          htmlFor="cart-customer-name"
                          className="font-label-caps text-[10px] tracking-[0.14em] text-on-surface-variant block mb-1.5 uppercase"
                        >
                          {cartT.nameLabel[language]}
                        </label>
                        <input
                          id="cart-customer-name"
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder={cartT.namePlaceholder[language]}
                          className="w-full rounded-lg border border-[#E5E2DC] bg-[#F9F8F5] px-3 py-2 text-[13px] text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary/25 focus:bg-white transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="cart-delivery-area"
                          className="font-label-caps text-[10px] tracking-[0.14em] text-on-surface-variant block mb-1.5 uppercase"
                        >
                          {cartT.areaLabel[language]}
                        </label>
                        <input
                          id="cart-delivery-area"
                          type="text"
                          value={deliveryArea}
                          onChange={(e) => setDeliveryArea(e.target.value)}
                          placeholder={cartT.areaPlaceholder[language]}
                          className="w-full rounded-lg border border-[#E5E2DC] bg-[#F9F8F5] px-3 py-2 text-[13px] text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary/25 focus:bg-white transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="cart-order-note"
                          className="font-label-caps text-[10px] tracking-[0.14em] text-on-surface-variant block mb-1.5 uppercase"
                        >
                          {cartT.noteLabel[language]}
                        </label>
                        <textarea
                          id="cart-order-note"
                          rows={2}
                          value={orderNote}
                          onChange={(e) => setOrderNote(e.target.value)}
                          placeholder={cartT.notePlaceholder[language]}
                          className="w-full rounded-lg border border-[#E5E2DC] bg-[#F9F8F5] px-3 py-2 text-[13px] text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary/25 focus:bg-white transition-colors resize-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sticky Checkout Footer */}
                <div className="border-t border-[#E5E2DC] px-5 sm:px-6 py-4 bg-[#F9F8F5] sticky bottom-0 z-10 space-y-3 shadow-lg">
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-label-caps text-[10.5px] tracking-[0.16em] text-on-surface-variant uppercase">
                        {cartT.subtotalLabel[language]}
                      </span>
                      <span className="font-body-md text-xl font-semibold text-primary tabular-nums">
                        {formatIdr(subtotal)}
                      </span>
                    </div>
                    <p className="font-body-md text-[11.5px] text-on-surface-variant leading-snug">
                      {cartT.shippingNote[language]}
                    </p>
                  </div>

                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${waText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-primary text-[#F9F8F5] font-label-caps text-[11px] tracking-[0.18em] py-4 px-5 rounded-full text-center hover:opacity-95 active:scale-[0.99] transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <span>
                      {isBatchClosed
                        ? cartT.checkoutClosedBtn[language]
                        : cartT.checkoutBtn[language]}
                    </span>
                    <span>&rarr;</span>
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
