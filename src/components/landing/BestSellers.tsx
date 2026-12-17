"use client";

import { useState } from "react";
import { bestSellers, getMenuItemById, type MenuItem } from "@/data/menu";
import { ProductDetailModal } from "@/components/menu/ProductDetailModal";
import { ProductImage } from "./ProductImage";

export function BestSellers() {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  return (
    <section className="w-full bg-background py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex items-center gap-3">
          <span
            className="h-6 w-1.5 bg-gradient-to-b from-accent via-[#ff8a00] to-brand sm:h-7"
            aria-hidden
          />
          <h2 className="font-display text-2xl text-foreground sm:text-3xl">
            Best Sellers
          </h2>
        </div>

        <div
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-3 touch-pan-x sm:-mx-6 sm:gap-5 sm:px-6"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {bestSellers.map((item) => (
            <article
              key={item.id}
              className="group flex w-[calc((100%-0.75rem)/2)] max-w-none shrink-0 cursor-pointer snap-start flex-col items-center rounded-2xl bg-surface px-3 pb-3 pt-4 transition-transform duration-200 hover:scale-[1.03] sm:w-[46%] sm:px-4 sm:pb-4 sm:pt-5 md:w-[calc((100%-2.5rem)/3)] lg:w-[calc((100%-3.75rem)/4)]"
              onClick={() => setSelectedItem(getMenuItemById(item.id) ?? null)}
            >
              <span className="mb-2 inline-block rounded-b-md bg-brand px-3 py-1 font-display text-xs text-white sm:mb-3 sm:px-4 sm:py-1.5 sm:text-sm md:bg-accent md:text-black">
                {item.price}
              </span>
              <h3 className="mb-3 text-center font-display text-sm text-foreground sm:mb-4 sm:text-lg">
                {item.name}
              </h3>
              <ProductImage
                src={getMenuItemById(item.id)?.image}
                alt={item.name}
                aspect="aspect-square"
                className="mb-4 w-full max-w-[200px] sm:mb-5"
                sizes="200px"
              />
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setSelectedItem(getMenuItemById(item.id) ?? null);
                }}
                className="mt-auto w-full rounded-xl border-2 border-transparent bg-brand py-2.5 font-display text-xs text-white transition-colors group-hover:border-brand group-hover:bg-surface group-hover:text-brand sm:py-3 sm:text-sm"
              >
                Add to Bucket
              </button>
            </article>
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
