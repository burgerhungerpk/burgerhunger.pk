"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  menuCategories,
  menuItems,
  type MenuItem,
} from "@/data/menu";
import { CartEntry } from "@/components/cart/CartEntry";
import { useCart } from "@/components/cart/CartProvider";
import { ProductImage } from "@/components/landing/ProductImage";
import { formatRupees, itemCountLabel } from "@/lib/money";
import { ProductDetailModal } from "./ProductDetailModal";

export function MenuPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = (searchParams.get("q") ?? "").trim().toLowerCase();
  const itemParam = searchParams.get("item");
  const initialCategory = searchParams.get("category");
  const deepLinkedItem = itemParam
    ? menuItems.find((item) => item.id === itemParam) ?? null
    : null;
  const validInitial =
    deepLinkedItem?.categoryId ??
    (menuCategories.some((c) => c.id === initialCategory) && initialCategory
      ? initialCategory
      : (menuCategories[0]?.id ?? "deals"));

  const { itemCount, subtotal, lines, changeQty } = useCart();
  const bucketSummary = `${itemCountLabel(itemCount)} | ${formatRupees(subtotal)}`;
  const [activeCategory, setActiveCategory] = useState(validInitial);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(
    deepLinkedItem,
  );
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const openedItemRef = useRef<string | null>(null);

  useEffect(() => {
    if (!itemParam || !deepLinkedItem) return;
    if (openedItemRef.current === itemParam) return;
    openedItemRef.current = itemParam;
    setSelectedItem(deepLinkedItem);
    setActiveCategory(deepLinkedItem.categoryId);
    const el = sectionRefs.current[deepLinkedItem.categoryId];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [itemParam, deepLinkedItem]);

  const searchResults = useMemo(() => {
    if (!query) return [];
    return menuItems.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query) ||
        item.variants?.some((v) => v.label.toLowerCase().includes(query)),
    );
  }, [query]);

  const sections = useMemo(
    () =>
      menuCategories
        .map((cat) => ({
          ...cat,
          items: menuItems.filter((item) => item.categoryId === cat.id),
        }))
        .filter((section) => section.items.length > 0),
    [],
  );

  const scrollCats = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * 220, behavior: "smooth" });
  };

  const goToSection = (categoryId: string) => {
    setActiveCategory(categoryId);
    if (query || itemParam) {
      router.replace("/menu", { scroll: false });
    }
    const el = sectionRefs.current[categoryId];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    if (query) return;

    const observers: IntersectionObserver[] = [];
    sections.forEach((section) => {
      const el = sectionRefs.current[section.id];
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) setActiveCategory(section.id);
        },
        { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [query, sections]);

  return (
    <div className="mx-auto w-full max-w-7xl px-3 pb-24 pt-3 sm:px-6 sm:py-6 lg:pb-6">
      <div className="relative mb-6">
        <button
          type="button"
          onClick={() => scrollCats(-1)}
          className="absolute left-0 top-1/2 z-10 -translate-y-1/2 text-brand"
          aria-label="Previous categories"
        >
          <Chevron direction="left" />
        </button>
        <button
          type="button"
          onClick={() => scrollCats(1)}
          className="absolute right-0 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md border border-border text-brand"
          aria-label="Next categories"
        >
          <Chevron direction="right" />
        </button>

        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-7 pb-1 sm:gap-7 sm:px-12"
        >
          {menuCategories.map((cat) => {
            const active = !query && cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => goToSection(cat.id)}
                className={`flex w-[calc((100%-1.5rem)/3)] shrink-0 snap-start flex-col items-center gap-1 border-b-[3px] pb-1.5 sm:w-32 sm:gap-2 sm:pb-2.5 ${
                  active ? "border-brand" : "border-transparent"
                }`}
              >
                <ProductImage
                  src={cat.image}
                  alt={cat.name}
                  aspect="aspect-square"
                  className="w-9 rounded-md bg-surface sm:w-16 sm:rounded-lg"
                  sizes="64px"
                />
                <span
                  className={`font-display text-center text-[8px] uppercase leading-tight sm:text-xs ${
                    active ? "text-foreground" : "text-foreground/80"
                  }`}
                >
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_280px] xl:grid-cols-[1fr_300px]">
        <div className="min-w-0 space-y-8 sm:space-y-10">
          {query ? (
            <section>
              <SectionHeading title="Search Results" />
              <div className="grid grid-cols-2 gap-2 sm:gap-4 xl:grid-cols-3">
                {searchResults.map((item) => (
                  <ProductCard
                    key={item.id}
                    item={item}
                    onOpen={() => setSelectedItem(item)}
                  />
                ))}
              </div>
            </section>
          ) : (
            sections.map((section) => (
              <section
                key={section.id}
                id={`menu-${section.id}`}
                ref={(node) => {
                  sectionRefs.current[section.id] = node;
                }}
                className="scroll-mt-36 md:scroll-mt-32"
              >
                <SectionHeading title={section.name} />
                <div className="grid grid-cols-2 gap-2 sm:gap-4 xl:grid-cols-3">
                  {section.items.map((item) => (
                    <ProductCard
                      key={item.id}
                      item={item}
                      onOpen={() => setSelectedItem(item)}
                    />
                  ))}
                </div>
              </section>
            ))
          )}
        </div>

        <aside className="hidden min-h-[420px] flex-col overflow-hidden rounded-2xl bg-surface lg:flex lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:min-h-[520px] lg:self-start">
          <h2 className="shrink-0 px-5 pt-5 text-center font-display text-xl uppercase text-foreground">
            Order Details
          </h2>

          <div className="relative min-h-0 flex-1 overflow-y-auto px-4 py-4">
            {lines.length === 0 ? (
              <div className="flex h-full min-h-[16rem] flex-col items-center justify-center px-2">
                <div className="relative h-28 w-full max-w-[200px] opacity-25">
                  <Image
                    src="/burger-hunger-logo.svg"
                    alt=""
                    fill
                    className="object-contain"
                    sizes="200px"
                  />
                </div>
                <p className="mt-4 text-center text-sm text-muted">
                  Added items will show here
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-border">
                {lines.map((line) => (
                  <li key={line.id} className="flex items-start gap-3 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-sm uppercase italic leading-tight text-foreground">
                        {line.name}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-brand">
                        {formatRupees(line.price * line.qty)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center rounded-md border border-brand text-brand">
                      <button
                        type="button"
                        onClick={() => changeQty(line.id, -1)}
                        className="px-2 py-1 text-base leading-none"
                        aria-label={`Remove one ${line.name}`}
                      >
                        −
                      </button>
                      <span className="min-w-5 text-center text-xs font-semibold text-foreground">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => changeQty(line.id, 1)}
                        className="px-2 py-1 text-base leading-none"
                        aria-label={`Add one ${line.name}`}
                      >
                        +
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mx-3 mb-3 flex shrink-0 items-center justify-between gap-3 rounded-2xl bg-background px-3 py-3.5 sm:px-4">
            <span className="min-w-0 truncate whitespace-nowrap text-sm font-semibold text-foreground">
              {bucketSummary}
            </span>
            <CartEntry
              className={
                itemCount > 0
                  ? "shrink-0 whitespace-nowrap rounded-xl bg-accent px-3.5 py-2.5 font-display text-sm uppercase italic text-black shadow-[0_4px_0_0_#c4920a] transition-transform hover:translate-y-0.5 hover:shadow-[0_2px_0_0_#c4920a] active:translate-y-1 active:shadow-none"
                  : "shrink-0 whitespace-nowrap rounded-xl border border-border px-3.5 py-2.5 font-display text-sm uppercase italic text-foreground"
              }
            >
              Go to Cart
            </CartEntry>
          </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 px-3 pb-2 md:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3 rounded-2xl bg-surface px-3 py-3.5 shadow-[0_-8px_28px_rgba(0,0,0,0.28)] sm:px-4">
          <span className="min-w-0 truncate whitespace-nowrap text-sm font-semibold text-foreground">
            {bucketSummary}
          </span>
          <CartEntry
            className={
              itemCount > 0
                ? "shrink-0 whitespace-nowrap rounded-xl bg-accent px-3.5 py-2.5 font-display text-sm uppercase italic text-black shadow-[0_4px_0_0_#c4920a] transition-transform active:translate-y-1 active:shadow-none"
                : "shrink-0 whitespace-nowrap rounded-xl border border-border px-3.5 py-2.5 font-display text-sm uppercase italic text-foreground"
            }
          >
            View Bucket
          </CartEntry>
        </div>
      </div>

      <ProductDetailModal
        item={selectedItem}
        open={Boolean(selectedItem)}
        onClose={() => {
          setSelectedItem(null);
          if (itemParam) {
            router.replace("/menu", { scroll: false });
          }
        }}
      />
    </div>
  );
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="mb-4 flex items-center gap-2.5 sm:mb-5 sm:gap-3">
      <span
        className="h-6 w-1.5 shrink-0 bg-gradient-to-b from-accent via-[#ff8a00] to-brand sm:h-7"
        aria-hidden
      />
      <h2 className="font-display text-xl uppercase italic text-foreground sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}

function ProductCard({
  item,
  onOpen,
}: {
  item: MenuItem;
  onOpen: () => void;
}) {
  const priceLabel = item.variants?.length
    ? `From ${item.price}`
    : (item.price ?? "RS -");

  return (
    <article
      className="group flex h-full cursor-pointer flex-col rounded-xl bg-surface p-2 transition-transform duration-200 hover:scale-[1.02] sm:rounded-2xl sm:p-4"
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen();
        }
      }}
      role="button"
      tabIndex={0}
    >
      <h3 className="text-center font-display text-[10px] uppercase italic leading-tight text-foreground sm:text-lg">
        {item.name}
      </h3>

      <div className="py-1.5 sm:py-3">
        <ProductImage
          src={item.image}
          alt={item.name}
          aspect="aspect-square sm:aspect-[4/3]"
          className="w-full"
          sizes="(max-width: 640px) 46vw, 280px"
        />
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onOpen();
        }}
        className="mt-auto flex w-full items-center justify-between gap-1 whitespace-nowrap rounded-md border-2 border-transparent bg-brand px-1.5 py-2 font-display text-[10px] uppercase italic text-white transition-colors group-hover:border-brand group-hover:bg-surface group-hover:text-brand sm:rounded-lg sm:px-4 sm:py-3 sm:text-base"
      >
        <span>{priceLabel}</span>
        <span>Add</span>
      </button>
    </article>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d={direction === "left" ? "M15 6 9 12l6 6" : "M9 6l6 6-6 6"}
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
