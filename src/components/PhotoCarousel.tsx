"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";

interface PhotoCarouselProps {
  images: string[];
  alt: string;
  sizes: string;
  priority?: boolean;
  autoPlayMs?: number;
  interactive?: boolean;
  showDots?: boolean;
  showArrows?: boolean;
  dotPosition?: "bottom-center" | "bottom-left";
  imgClassName?: string;
  activeIndex?: number;
  onIndexChange?: (index: number) => void;
  onImageClick?: () => void;
}

export default function PhotoCarousel({
  images,
  alt,
  sizes,
  priority = false,
  autoPlayMs = 4000,
  interactive = true,
  showDots = true,
  showArrows = false,
  dotPosition = "bottom-left",
  imgClassName = "object-cover",
  activeIndex: controlledIndex,
  onIndexChange,
  onImageClick,
}: PhotoCarouselProps) {
  const validImages = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const raw of images) {
      const url = (raw || "").trim();
      if (url && !seen.has(url)) {
        seen.add(url);
        list.push(url);
      }
    }
    return list.length > 0 ? list : ["/images/products/slice-cheesecake.jpg"];
  }, [images]);

  const [internalIndex, setInternalIndex] = useState(0);
  const [interactionTick, setInteractionTick] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const didSwipeRef = useRef(false);

  const count = validImages.length;
  const rawIndex = controlledIndex !== undefined ? controlledIndex : internalIndex;
  const currentIndex = count > 0 ? rawIndex % count : 0;

  const setIndex = (next: number) => {
    const normalized = ((next % count) + count) % count;
    if (controlledIndex === undefined) {
      setInternalIndex(normalized);
    }
    onIndexChange?.(normalized);
    setInteractionTick((t) => t + 1);
  };

  useEffect(() => {
    if (count <= 1 || !autoPlayMs || autoPlayMs <= 0) return;

    const timer = window.setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      if (controlledIndex !== undefined) {
        onIndexChange?.((controlledIndex + 1) % count);
      } else {
        setInternalIndex((prev) => (prev + 1) % count);
      }
    }, autoPlayMs);

    return () => window.clearInterval(timer);
  }, [count, autoPlayMs, interactionTick, controlledIndex, onIndexChange]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    didSwipeRef.current = false;
    if (!interactive || count <= 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!interactive || count <= 1 || touchStartX.current === null || touchStartY.current === null) {
      return;
    }
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    // Only swipe if horizontal movement dominates vertical scrolling
    if (Math.abs(deltaX) > 36 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      didSwipeRef.current = true;
      if (deltaX < 0) {
        setIndex(currentIndex + 1);
      } else {
        setIndex(currentIndex - 1);
      }
    }
  };

  const handleContainerClick = () => {
    if (didSwipeRef.current) {
      didSwipeRef.current = false;
      return;
    }
    onImageClick?.();
  };

  if (count === 1) {
    const singleUrl = validImages[0];
    return (
      <div
        className={`relative w-full h-full ${onImageClick ? "cursor-zoom-in" : ""}`}
        onClick={onImageClick ? handleContainerClick : undefined}
      >
        <Image
          src={singleUrl}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={imgClassName}
          unoptimized={singleUrl.startsWith("http")}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full select-none ${onImageClick ? "cursor-zoom-in" : ""}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={onImageClick ? handleContainerClick : undefined}
    >
      {validImages.map((url, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={`${url}-${idx}`}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-all duration-700 ease-out ${
              isActive
                ? "opacity-100 scale-100 z-[1]"
                : "opacity-0 scale-[1.03] z-0 pointer-events-none"
            }`}
          >
            <Image
              src={url}
              alt={count > 1 ? `${alt} (${idx + 1}/${count})` : alt}
              fill
              priority={priority && idx === 0}
              sizes={sizes}
              className={imgClassName}
              unoptimized={url.startsWith("http")}
            />
          </div>
        );
      })}

      {/* Optional Prev/Next Arrows */}
      {showArrows && interactive && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIndex(currentIndex - 1);
            }}
            aria-label="Previous photo"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-on-surface border border-white/60 backdrop-blur-sm shadow-sm flex items-center justify-center text-sm transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 cursor-pointer"
          >
            ←
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIndex(currentIndex + 1);
            }}
            aria-label="Next photo"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-on-surface border border-white/60 backdrop-blur-sm shadow-sm flex items-center justify-center text-sm transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 cursor-pointer"
          >
            →
          </button>
        </>
      )}

      {/* Sleek Carousel Dots */}
      {showDots && (
        <div
          className={`absolute bottom-2.5 z-20 flex items-center gap-1.5 bg-black/45 backdrop-blur-sm px-2 py-1 rounded-full shadow-xs ${
            dotPosition === "bottom-center"
              ? "left-1/2 -translate-x-1/2"
              : "left-2.5"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {validImages.map((_, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (interactive) setIndex(idx);
                }}
                aria-label={`Photo ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "w-4 bg-[#FFF7DC]"
                    : "w-1.5 bg-white/60 hover:bg-white/90"
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
