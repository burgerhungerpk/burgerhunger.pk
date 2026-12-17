"use client";

import { useState } from "react";
import { getMenuItemById, topDeals, type MenuItem } from "@/data/menu";
import { ProductDetailModal } from "@/components/menu/ProductDetailModal";
import { ProductImage } from "./ProductImage";

export function TopDeals() {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  return (
    <section className="w-full bg-background py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex items-center gap-3">
          <span
            className="h-6 w-1.5 bg-gradient-to-b from-accent via-[#ff8a00] to-brand"
            aria-hidden
          />
          <h2 className="font-display text-2xl text-foreground sm:text-3xl">
            Top Deals
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {topDeals.map((item) => (
            <article
              key={item.id}
              className="group flex cursor-pointer flex-col rounded-2xl bg-surface p-3 transition-transform duration-200 hover:scale-[1.03] sm:p-4"
              onClick={() => setSelectedItem(getMenuItemById(item.id) ?? null)}
            >
              <div className="mb-2 min-w-0 sm:mb-3">
                <h3 className="text-center font-display text-sm text-foreground sm:text-lg">
                  {item.name}
                </h3>
              </div>
              <ProductImage
                src={getMenuItemById(item.id)?.image}
                alt={item.name}
                aspect="aspect-[4/3]"
                className="mb-3 w-full sm:mb-4"
                sizes="(max-width: 1024px) 46vw, 320px"
              />
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setSelectedItem(getMenuItemById(item.id) ?? null);
                }}
                className="mt-auto flex w-full items-center justify-between rounded-lg border-2 border-transparent bg-brand px-2.5 py-2.5 font-display text-[11px] text-white transition-colors group-hover:border-brand group-hover:bg-surface group-hover:text-brand sm:px-4 sm:py-3 sm:text-sm"
              >
                <span>{item.price}</span>
                <span>Add</span>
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
