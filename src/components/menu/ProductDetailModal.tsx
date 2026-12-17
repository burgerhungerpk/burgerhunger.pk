"use client";

import { useEffect, useMemo, useState } from "react";
import {
  resolveMenuSelection,
  type MenuItem,
} from "@/data/menu";
import { useCart } from "@/components/cart/CartProvider";
import { ProductImage } from "@/components/landing/ProductImage";
import { formatRupees, parseRupees } from "@/lib/money";

type ProductDetailModalProps = {
  item: MenuItem | null;
  open: boolean;
  onClose: () => void;
};

export function ProductDetailModal({
  item,
  open,
  onClose,
}: ProductDetailModalProps) {
  const { addItem } = useCart();
  const [variantId, setVariantId] = useState<string | undefined>();
  const [qty, setQty] = useState(1);

  const hasVariants = Boolean(item?.variants && item.variants.length > 0);

  useEffect(() => {
    if (!open || !item) return;
    setQty(1);
    setVariantId(item.variants?.[0]?.id);
  }, [open, item]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  const unitPrice = useMemo(() => {
    if (!item) return 0;
    if (hasVariants) {
      return resolveMenuSelection(item, variantId).price;
    }
    return parseRupees(item.price);
  }, [item, hasVariants, variantId]);

  const lineTotal = unitPrice * qty;
  const displayPrice = item
    ? hasVariants
      ? formatRupees(unitPrice)
      : (item.price ?? formatRupees(0))
    : "";

  if (!open || !item) return null;

  const canAdd = !hasVariants || Boolean(variantId);
  const activeVariant = item.variants?.find((variant) => variant.id === variantId);
  const image = activeVariant?.image ?? item.image;

  const handleAdd = () => {
    if (!canAdd) return;
    const selection = resolveMenuSelection(item, variantId);
    for (let i = 0; i < qty; i += 1) {
      addItem({
        id: selection.id,
        name: selection.name,
        price: selection.price,
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-4">
      <button
        type="button"
        className="absolute inset-0 bg-black/55"
        aria-label="Close product details"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={item.name}
        className="relative z-10 flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white text-black shadow-2xl dark:bg-surface dark:text-foreground sm:rounded-3xl"
      >
        <div className="relative shrink-0 px-4 pb-2 pt-4">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center text-foreground"
              aria-label="Back"
            >
              <BackIcon />
            </button>
            <span className="h-10 w-10" aria-hidden />
          </div>
          <div className="mx-auto mt-1 w-full max-w-[16rem]">
            <ProductImage
              src={image}
              alt={item.name}
              aspect="aspect-square"
              className="w-full rounded-2xl bg-[#f3f3f5] dark:bg-placeholder"
              sizes="256px"
            />
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-4">
          <div className="flex items-start justify-between gap-3">
            <h2 className="font-display text-2xl uppercase italic leading-none text-foreground sm:text-3xl">
              {item.name}
            </h2>
            <p className="shrink-0 font-display text-xl uppercase italic text-brand sm:text-2xl">
              {displayPrice}
            </p>
          </div>
          {item.description ? (
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {item.description}
            </p>
          ) : null}

          {hasVariants ? (
            <section className="mt-6">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-5 w-1.5 shrink-0 bg-gradient-to-b from-accent via-[#ff8a00] to-brand"
                    aria-hidden
                  />
                  <h3 className="font-display text-lg uppercase italic text-foreground">
                    Choose an option
                  </h3>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wide text-brand">
                  Required
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {item.variants!.map((variant) => {
                  const selected = variant.id === variantId;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setVariantId(variant.id)}
                      className="flex flex-col items-center text-center"
                    >
                      <ProductImage
                        src={variant.image ?? item.image}
                        alt={variant.label}
                        aspect="aspect-square"
                        className="mb-2 w-full rounded-lg bg-[#f3f3f5] dark:bg-placeholder"
                        sizes="96px"
                      />
                      <span className="text-xs font-medium text-foreground">
                        {variant.label}
                      </span>
                      <span className="mt-0.5 text-[11px] text-muted">
                        {variant.price}
                      </span>
                      <span
                        className={`mt-2 inline-flex min-h-8 w-full items-center justify-center gap-1 rounded-md px-2 py-1.5 font-display text-[11px] uppercase italic ${
                          selected
                            ? "bg-brand text-white"
                            : "border border-border bg-transparent text-foreground"
                        }`}
                      >
                        {selected ? (
                          <>
                            <CheckIcon />
                            Added
                          </>
                        ) : (
                          "Select"
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          ) : (
            <section className="mt-6">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-5 w-1.5 shrink-0 bg-gradient-to-b from-accent via-[#ff8a00] to-brand"
                    aria-hidden
                  />
                  <h3 className="font-display text-lg uppercase italic text-foreground">
                    Choose an option
                  </h3>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wide text-brand">
                  Required
                </span>
              </div>
              <div className="flex w-28 flex-col items-center text-center">
                <ProductImage
                  src={item.image}
                  alt={item.name}
                  aspect="aspect-square"
                  className="mb-2 w-full rounded-lg bg-[#f3f3f5] dark:bg-placeholder"
                  sizes="112px"
                />
                <span className="text-xs font-medium text-foreground">
                  {item.name}
                </span>
                <span className="mt-2 inline-flex min-h-8 w-full items-center justify-center gap-1 rounded-md bg-brand px-2 py-1.5 font-display text-[11px] uppercase italic text-white">
                  <CheckIcon />
                  Added
                </span>
              </div>
            </section>
          )}
        </div>

        <div className="shrink-0 border-t border-border bg-[#f3f3f5] px-4 py-3 dark:bg-background">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/30 text-lg text-foreground"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="min-w-5 text-center text-base font-semibold text-foreground">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-lg text-white"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button
              type="button"
              disabled={!canAdd}
              onClick={handleAdd}
              className="flex h-12 min-w-0 flex-1 items-center justify-between rounded-xl bg-brand px-4 font-display text-base uppercase italic text-white shadow-[0_4px_0_0_#9a000c] transition-transform hover:translate-y-0.5 hover:shadow-[0_2px_0_0_#9a000c] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span>{formatRupees(lineTotal)}</span>
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function BackIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M15 6 9 12l6 6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 12.5 10 17.5 19 7"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
