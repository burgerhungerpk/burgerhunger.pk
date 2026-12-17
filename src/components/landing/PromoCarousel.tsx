"use client";

import { useEffect, useRef, useState } from "react";
import { getMenuItemById, promoSlides, type MenuItem } from "@/data/menu";
import { ProductDetailModal } from "@/components/menu/ProductDetailModal";
import { ProductImage } from "./ProductImage";

const LOOP = [...promoSlides, ...promoSlides];

export function PromoCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    let last = performance.now();
    const speed = 0.06; // px per ms, steady glide

    const tick = (now: number) => {
      const dt = now - last;
      last = now;

      if (!paused) {
        track.scrollLeft += speed * dt;

        // Seamlessly loop when halfway through duplicated content
        const half = track.scrollWidth / 2;
        if (track.scrollLeft >= half) {
          track.scrollLeft -= half;
        }
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused]);

  const openSlide = (itemId: string) => {
    setSelectedItem(getMenuItemById(itemId) ?? null);
  };

  return (
    <section className="w-full bg-background pt-4 sm:pt-6" aria-label="Promotions">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          ref={trackRef}
          className="no-scrollbar flex gap-3 overflow-x-auto pb-2 sm:gap-4"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          {LOOP.map((slide, index) => (
            <button
              key={`${slide.id}-${index}`}
              type="button"
              onClick={() => openSlide(slide.itemId)}
              className="group relative w-[calc((100%-1.5rem)/3)] shrink-0 overflow-hidden rounded-xl border border-border text-left transition-transform duration-200 hover:scale-[1.02] sm:w-[calc((100%-2.25rem)/2.5)] sm:rounded-2xl md:w-[calc((100%-3.75rem)/4)] lg:w-[calc((100%-4.5rem)/5.5)]"
              aria-label={`View ${slide.label}`}
            >
              <ProductImage
                src={getMenuItemById(slide.itemId)?.image}
                alt={slide.label}
                aspect="aspect-square sm:aspect-[3/4]"
                className="w-full rounded-none transition-[filter,transform] duration-300 ease-out group-hover:scale-105 group-hover:blur-[3px] group-hover:brightness-50"
                sizes="(max-width: 640px) 33vw, 220px"
              />
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center px-2 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
                <span className="text-center font-display text-[10px] uppercase italic leading-tight text-white drop-shadow-md sm:text-sm md:text-base">
                  {slide.label}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <ProductDetailModal
        item={selectedItem}
        open={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
}
