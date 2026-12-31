"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

interface PhotoLightboxProps {
  images: string[];
  alt: string;
  isOpen: boolean;
  activeIndex: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

export default function PhotoLightbox({
  images,
  alt,
  isOpen,
  activeIndex,
  onIndexChange,
  onClose,
}: PhotoLightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const count = images.length;
  const safeIndex = count > 0 ? ((activeIndex % count) + count) % count : 0;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        onClose();
      } else if (e.key === "ArrowRight" && count > 1) {
        onIndexChange((safeIndex + 1) % count);
      } else if (e.key === "ArrowLeft" && count > 1) {
        onIndexChange((safeIndex - 1 + count) % count);
      }
    };

    // Capture phase so Escape closes Lightbox before parent drawer sees it
    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [isOpen, count, safeIndex, onIndexChange, onClose]);

  if (!isOpen || count === 0) return null;

  const currentUrl = images[safeIndex];

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (count <= 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (
      count <= 1 ||
      touchStartX.current === null ||
      touchStartY.current === null
    ) {
      return;
    }
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(deltaX) > 36 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        onIndexChange((safeIndex + 1) % count);
      } else {
        onIndexChange((safeIndex - 1 + count) % count);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/95 backdrop-blur-md flex flex-col justify-between animate-fade-in select-none"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
    >
      {/* Top Bar: Counter & Close Button */}
      <div
        className="flex items-center justify-between px-4 sm:px-6 pt-4 pb-2 z-20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3 py-1 rounded-full">
          <span className="font-label-caps text-[10px] tracking-[0.16em] text-white/90 font-semibold">
            {count > 1 ? `${safeIndex + 1} / ${count}` : alt}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup tampilan foto penuh"
          className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
        >
          <span className="text-2xl leading-none">&times;</span>
        </button>
      </div>

      {/* Main Full-Screen Uncropped Image Stage */}
      <div
        className="relative flex-1 w-full flex items-center justify-center px-3 sm:px-14 py-2 overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="relative w-full h-full max-w-4xl max-h-[82dvh]"
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            src={currentUrl}
            alt={alt}
            fill
            priority
            sizes="100vw"
            className="object-contain"
            unoptimized={currentUrl.startsWith("http")}
          />
        </div>

        {/* Prev / Next Arrows */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onIndexChange((safeIndex - 1 + count) % count);
              }}
              aria-label="Foto sebelumnya"
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white border border-white/20 backdrop-blur-sm flex items-center justify-center text-base transition-colors cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onIndexChange((safeIndex + 1) % count);
              }}
              aria-label="Foto berikutnya"
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white border border-white/20 backdrop-blur-sm flex items-center justify-center text-base transition-colors cursor-pointer"
            >
              →
            </button>
          </>
        )}
      </div>

      {/* Bottom Thumbnail Strip (Only when >1 image) */}
      {count > 1 ? (
        <div
          className="px-4 pb-5 pt-2 flex items-center justify-center gap-2 overflow-x-auto no-scrollbar z-20"
          onClick={(e) => e.stopPropagation()}
        >
          {images.map((url, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={`${url}-${idx}`}
                type="button"
                onClick={() => onIndexChange(idx)}
                className={`relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all cursor-pointer ${
                  isActive
                    ? "border-[#FFF7DC] scale-105 opacity-100"
                    : "border-white/25 opacity-55 hover:opacity-90"
                }`}
              >
                <Image
                  src={url}
                  alt={`${alt} ${idx + 1}`}
                  fill
                  sizes="48px"
                  className="object-cover"
                  unoptimized={url.startsWith("http")}
                />
              </button>
            );
          })}
        </div>
      ) : (
        <div className="pb-4 text-center">
          <span className="font-label-caps text-[9.5px] tracking-[0.18em] text-white/50 uppercase">
            Ketuk di luar foto untuk menutup
          </span>
        </div>
      )}
    </div>
  );
}
