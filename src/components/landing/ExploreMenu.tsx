"use client";

import { useRef } from "react";
import { menuCategories } from "@/data/menu";
import { ProductImage } from "./ProductImage";

export function ExploreMenu() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = Math.min(track.clientWidth * 0.7, 320);
    track.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <section id="explore-menu" className="w-full bg-background py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-7 w-1.5 shrink-0 bg-gradient-to-b from-accent via-[#ff8a00] to-brand sm:h-8" aria-hidden />
            <h2 className="font-display text-2xl text-foreground sm:text-3xl md:text-4xl">
              Explore Menu
            </h2>
          </div>
          <a
            href="/menu"
            className="flex items-center gap-2.5 text-sm font-semibold text-foreground sm:text-base"
          >
            View All
            <span className="h-5 w-0.5 bg-gradient-to-b from-accent via-[#ff8a00] to-brand" aria-hidden />
          </a>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            className="absolute left-0 top-1/2 z-[1] -translate-y-1/2 text-brand sm:-left-1"
            aria-label="Previous categories"
          >
            <Chevron direction="left" />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            className="absolute right-0 top-1/2 z-[1] -translate-y-1/2 text-brand sm:-right-1"
            aria-label="Next categories"
          >
            <Chevron direction="right" />
          </button>

          <div
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-mandatory justify-between gap-4 overflow-x-auto overflow-y-visible px-8 pb-2 pt-3 sm:gap-6 sm:px-10 md:gap-8"
          >
            {menuCategories.map((cat) => (
              <a
                key={cat.id}
                href={`/menu?category=${cat.id}`}
                className="group relative z-0 flex w-[42%] shrink-0 snap-start flex-col items-center gap-4 hover:z-20 sm:w-[30%] md:w-[22%] lg:w-[18%]"
              >
                <p className="relative z-20 font-display text-center text-sm leading-tight text-brand transition-transform duration-300 ease-out group-hover:-translate-y-2 sm:text-base md:text-lg">
                  {cat.name}
                </p>
                <ProductImage
                  src={cat.image}
                  alt={cat.name}
                  aspect="aspect-square"
                  className="w-full rounded-lg bg-transparent"
                  sizes="(max-width: 640px) 42vw, 180px"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className="sm:h-8 sm:w-8"
    >
      <path
        d={direction === "left" ? "M15 6 9 12l6 6" : "M9 6l6 6-6 6"}
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
