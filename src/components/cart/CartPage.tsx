"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { contactWhatsApp } from "@/data/contact";
import {
  getMenuImage,
  getMenuItemById,
  menuItems,
  type MenuItem,
} from "@/data/menu";
import { getOrderStore } from "@/data/stores";
import { formatRupees, itemCountLabel } from "@/lib/money";
import { buildWhatsAppOrderUrl } from "@/lib/whatsappOrder";
import { ProductImage } from "@/components/landing/ProductImage";
import { ProductDetailModal } from "@/components/menu/ProductDetailModal";
import { useCart, type CartLine } from "./CartProvider";

const orderStore = getOrderStore();

const suggestionIds = [
  "fries-plain",
  "drink-pepsi",
  "dip-garlic-mayo",
  "drink-coke",
  "shake-oreo",
];

const suggestions = suggestionIds
  .map((id) => menuItems.find((item) => item.id === id))
  .filter((item): item is (typeof menuItems)[number] => Boolean(item));

export function CartPage() {
  const router = useRouter();
  const {
    lines,
    instructions,
    customerName,
    customerPhone,
    address,
    mode,
    itemCount,
    subtotal,
    deliveryFee,
    total,
    setInstructions,
    setCustomerName,
    setCustomerPhone,
    setAddress,
    setMode,
    changeQty,
  } = useCart();
  const [error, setError] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [openDetails, setOpenDetails] = useState<Record<string, boolean>>({});

  const placeOrder = () => {
    if (itemCount === 0) return;
    if (!customerName.trim()) {
      setError("Enter your name.");
      return;
    }
    if (customerPhone.length !== 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    if (mode === "delivery" && !address.trim()) {
      setError("Enter a delivery address.");
      return;
    }
    if (!orderStore) {
      setError("No store is available to take this order right now.");
      return;
    }
    setError(null);
    const url = buildWhatsAppOrderUrl(contactWhatsApp.digits, {
      customerName,
      customerPhone,
      address,
      mode,
      storeName: orderStore.name,
      storeCity: orderStore.city,
      storeAddress: orderStore.address,
      lines,
      instructions,
      subtotal,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const orderButtonClass =
    itemCount === 0
      ? "flex w-full cursor-not-allowed flex-col items-center justify-center rounded-xl bg-[#d4d4d4] px-4 py-3.5 text-white/70 dark:bg-white/15"
      : "flex w-full flex-col items-center justify-center rounded-xl bg-brand px-4 py-3.5 text-white shadow-[0_5px_0_0_#9a000c] transition-transform hover:translate-y-0.5 hover:shadow-[0_3px_0_0_#9a000c] active:translate-y-1 active:shadow-none";

  return (
    <div className="bg-[#f3f3f5] text-foreground dark:bg-background">
      <div
        className={`mx-auto grid w-full max-w-7xl gap-6 px-4 pt-2 sm:gap-8 sm:px-6 sm:pb-8 sm:pt-3 lg:grid-cols-[minmax(0,1fr)_22.5rem] lg:items-start lg:gap-x-10 lg:gap-y-8 lg:pb-10 lg:pt-6 ${
          itemCount > 0
            ? "pb-[calc(6.5rem+env(safe-area-inset-bottom))]"
            : "pb-8"
        }`}
      >
        <section className="min-w-0">
          <div className="mb-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex h-11 w-11 shrink-0 items-center justify-center text-foreground"
              aria-label="Back"
            >
              <BackIcon />
            </button>
            <h1 className="min-w-0 font-display text-lg leading-tight text-foreground sm:text-2xl">
              What&apos;s in your cart
            </h1>
          </div>

          {lines.length === 0 ? (
            <EmptyBucket />
          ) : (
            <ul className="space-y-3">
              {lines.map((line) => (
                <CartLineCard
                  key={line.id}
                  line={line}
                  detailsOpen={Boolean(openDetails[line.id])}
                  onToggleDetails={() =>
                    setOpenDetails((prev) => ({
                      ...prev,
                      [line.id]: !prev[line.id],
                    }))
                  }
                  onEdit={() => {
                    const menuItem = getMenuItemById(line.id);
                    if (menuItem) setSelectedItem(menuItem);
                  }}
                  onDecrease={() => changeQty(line.id, -1)}
                  onIncrease={() => changeQty(line.id, 1)}
                  onRemove={() => changeQty(line.id, -line.qty)}
                />
              ))}
            </ul>
          )}
        </section>

        <aside className="min-w-0 scroll-mt-36 lg:sticky lg:top-32 lg:row-span-2 lg:self-start lg:scroll-mt-32">
          <div className="rounded-[1.25rem] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:bg-surface dark:shadow-none dark:ring-1 dark:ring-border sm:p-5">
            <h2 className="mb-4 text-center font-display text-lg text-foreground sm:text-xl">
              Order Summary
            </h2>

            <div className="mb-4 hidden grid-cols-2 gap-2 lg:grid">
              <ModeButton
                active={mode === "delivery"}
                label="Delivery"
                tone="delivery"
                onClick={() => setMode("delivery")}
              />
              <ModeButton
                active={mode === "pickup"}
                label="Pickup"
                tone="pickup"
                onClick={() => setMode("pickup")}
              />
            </div>

            <div className="rounded-xl border border-dashed border-[#d4d4d4] px-3 py-3 dark:border-white/20 sm:px-4">
              <SummaryRow label="Sub Total" value={formatRupees(subtotal)} />
              <SummaryRow
                label="Delivery"
                value={
                  mode === "delivery"
                    ? formatRupees(deliveryFee)
                    : formatRupees(0)
                }
              />
              <div
                className="my-2 border-t border-dashed border-[#d4d4d4] dark:border-white/20"
                aria-hidden
              />
              <SummaryRow
                label="Total"
                value={formatRupees(total)}
                emphasize
              />
            </div>

            <div className="mt-4 space-y-3 rounded-xl border border-dashed border-[#d4d4d4] px-3 py-4 dark:border-white/20 sm:px-4">
              <label className="block">
                <span className="mb-1.5 block text-sm font-bold text-foreground">
                  Your Name
                </span>
                <input
                  type="text"
                  autoComplete="name"
                  value={customerName}
                  onChange={(event) => {
                    setError(null);
                    setCustomerName(event.target.value);
                  }}
                  placeholder="Full name"
                  className="h-11 w-full rounded-lg border border-[#e4e4e4] bg-white px-3 text-base text-foreground outline-none placeholder:text-[#b5b5b5] focus:border-brand dark:border-border dark:bg-transparent sm:text-sm"
                />
              </label>

              <fieldset className="rounded-lg border border-[#e4e4e4] px-3 pb-2.5 pt-0 dark:border-border">
                <legend className="px-1 text-xs font-medium text-brand">
                  Customer Number (3XXXXXXXXX)
                </legend>
                <label className="flex min-h-11 items-center gap-2">
                  <span className="text-sm text-foreground">+92</span>
                  <span
                    className="h-4 w-px bg-[#cfcfcf] dark:bg-white/25"
                    aria-hidden
                  />
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    value={customerPhone}
                    onChange={(event) => {
                      setError(null);
                      setCustomerPhone(event.target.value);
                    }}
                    aria-label="Customer phone number"
                    className="h-11 min-w-0 flex-1 bg-transparent text-base text-foreground outline-none sm:text-sm"
                  />
                </label>
              </fieldset>

              {mode === "delivery" ? (
                <label className="block">
                  <span className="mb-1.5 block text-sm font-bold text-foreground">
                    Delivery Address
                  </span>
                  <textarea
                    value={address}
                    onChange={(event) => {
                      setError(null);
                      setAddress(event.target.value);
                    }}
                    rows={3}
                    placeholder="House / street / area"
                    className="w-full resize-none rounded-lg border border-[#e4e4e4] bg-white px-3 py-2.5 text-base text-foreground outline-none placeholder:text-[#b5b5b5] focus:border-brand dark:border-border dark:bg-transparent sm:text-sm"
                  />
                </label>
              ) : null}

              <div>
                <div className="mb-2 flex items-baseline justify-between gap-3">
                  <h3 className="text-sm font-bold text-foreground">
                    Special Instructions
                  </h3>
                  <span className="text-[11px] font-medium tracking-wide text-muted">
                    OPTIONAL
                  </span>
                </div>
                <input
                  type="text"
                  value={instructions}
                  onChange={(event) => setInstructions(event.target.value)}
                  placeholder="Add cooking / delivery notes"
                  className="h-11 w-full rounded-lg border border-[#e4e4e4] bg-white px-3 text-base text-foreground outline-none placeholder:text-[#b5b5b5] focus:border-brand dark:border-border dark:bg-transparent sm:text-sm"
                />
              </div>

              {error ? (
                <p className="text-sm font-medium text-brand" role="alert">
                  {error}
                </p>
              ) : (
                <p className="text-xs text-muted">
                  Opens WhatsApp with your order. Tap Send to place it.
                </p>
              )}
            </div>

            <button
              type="button"
              disabled={itemCount === 0}
              onClick={placeOrder}
              className={`mt-4 hidden lg:flex ${orderButtonClass}`}
            >
              <span className="font-display text-base uppercase italic sm:text-lg">
                Place your order
              </span>
              <span className="mt-0.5 text-xs font-semibold opacity-90">
                {itemCountLabel(itemCount)} · {formatRupees(total)}
              </span>
            </button>
          </div>
        </aside>

        <section className="min-w-0">
          <div className="mb-4 flex items-center gap-2.5 sm:mb-5">
            <span
              className="h-5 w-1.5 shrink-0 bg-gradient-to-b from-accent via-[#ff8a00] to-brand"
              aria-hidden
            />
            <h2 className="font-display text-lg text-foreground sm:text-2xl">
              You may also like
            </h2>
          </div>
          <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto overscroll-x-contain px-4 pb-2 sm:-mx-6 sm:gap-4 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0">
            {suggestions.map((item) => (
              <article
                key={item.id}
                className="flex w-[7.5rem] shrink-0 flex-col items-center sm:w-36 lg:w-auto"
              >
                <ProductImage
                  src={item.image}
                  alt={item.name}
                  aspect="aspect-square"
                  className="mb-2 w-full max-w-[7.5rem] bg-white dark:bg-placeholder sm:mb-3 sm:max-w-[8.5rem]"
                  sizes="136px"
                />
                <h3 className="mb-2 line-clamp-2 min-h-[2.5rem] text-center text-xs font-medium leading-snug text-foreground sm:mb-3 sm:text-sm">
                  {item.name}
                </h3>
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="mt-auto min-h-10 w-full rounded-md border border-brand bg-white px-2 py-2 font-display text-[11px] text-brand transition-colors hover:bg-brand hover:text-white dark:bg-transparent sm:text-xs"
                >
                  {item.price} | Add
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>

      {itemCount > 0 ? (
        <div className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 border-t border-border bg-header/95 px-4 py-3 backdrop-blur-md lg:hidden">
          <button
            type="button"
            onClick={placeOrder}
            className={orderButtonClass}
          >
            <span className="font-display text-base uppercase italic">
              Place your order
            </span>
            <span className="mt-0.5 text-xs font-semibold opacity-90">
              {itemCountLabel(itemCount)} · {formatRupees(total)}
            </span>
          </button>
        </div>
      ) : null}

      <ProductDetailModal
        item={selectedItem}
        open={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}

function ModeButton({
  active,
  label,
  tone,
  onClick,
}: {
  active: boolean;
  label: string;
  tone: "delivery" | "pickup";
  onClick: () => void;
}) {
  const className = active
    ? tone === "pickup"
      ? "border-accent bg-accent text-black"
      : "border-brand bg-brand text-white"
    : "border-[#e4e4e4] bg-transparent text-foreground dark:border-border";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-11 rounded-lg border px-3 py-2.5 font-display text-sm transition-colors ${className}`}
    >
      {label}
    </button>
  );
}

function CartLineCard({
  line,
  detailsOpen,
  onToggleDetails,
  onEdit,
  onDecrease,
  onIncrease,
  onRemove,
}: {
  line: CartLine;
  detailsOpen: boolean;
  onToggleDetails: () => void;
  onEdit: () => void;
  onDecrease: () => void;
  onIncrease: () => void;
  onRemove: () => void;
}) {
  const menuItem = getMenuItemById(line.id);
  const description = menuItem?.description;

  return (
    <li className="overflow-hidden rounded-2xl border border-[#e4e4e4] bg-white p-3 dark:border-border dark:bg-surface sm:p-4">
      <div className="flex gap-3">
        <ProductImage
          src={getMenuImage(line.id)}
          alt={line.name}
          aspect="aspect-square"
          className="h-20 w-20 shrink-0 rounded-xl bg-[#f3f3f5] dark:bg-placeholder sm:h-24 sm:w-24"
          sizes="96px"
        />

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex items-start gap-2">
            <p className="min-w-0 flex-1 font-display text-[0.95rem] uppercase italic leading-snug text-foreground sm:text-lg">
              {line.name}
            </p>
            <button
              type="button"
              onClick={onEdit}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-brand"
              aria-label={`Edit ${line.name}`}
            >
              <EditIcon />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleDetails}
              aria-expanded={detailsOpen}
              className="inline-flex min-h-9 items-center gap-1 rounded-md border border-[#d8d8d8] px-2.5 py-1.5 text-xs font-semibold text-brand dark:border-border"
            >
              Details
              <span
                className={`inline-flex transition-transform duration-200 ${
                  detailsOpen ? "rotate-180" : "rotate-0"
                }`}
                aria-hidden
              >
                <ChevronDownIcon />
              </span>
            </button>
            <p className="ml-auto font-display text-base uppercase italic text-brand sm:text-xl">
              {formatRupees(line.price * line.qty)}
            </p>
          </div>
        </div>
      </div>

      <div
        className={`grid transition-[grid-template-rows] duration-200 ease-out ${
          detailsOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
        aria-hidden={!detailsOpen}
      >
        <div className="overflow-hidden">
          <div className="space-y-1 pt-3 text-xs text-foreground">
            <p>
              • {line.qty} x {line.name}
            </p>
            {description ? (
              <p className="leading-relaxed text-muted">{description}</p>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#ececec] pt-3 dark:border-border">
        <button
          type="button"
          onClick={onRemove}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-muted transition-colors hover:text-brand"
          aria-label={`Remove ${line.name} from cart`}
        >
          <TrashIcon />
          Remove
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onDecrease}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d0d0d0] text-lg leading-none text-foreground dark:border-border"
            aria-label={`Decrease ${line.name}`}
          >
            −
          </button>
          <span className="min-w-8 text-center text-sm font-bold text-foreground">
            {line.qty}
          </span>
          <button
            type="button"
            onClick={onIncrease}
            className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-brand text-lg leading-none text-brand"
            aria-label={`Add one ${line.name}`}
          >
            +
          </button>
        </div>
      </div>
    </li>
  );
}

function EmptyBucket() {
  return (
    <div className="flex flex-col items-center px-4 pb-6 pt-1 text-center [@media(min-height:640px)]:pt-6 lg:min-h-[24rem] lg:justify-center lg:py-8">
      <div className="relative h-8 w-44 [@media(min-height:640px)]:h-20 [@media(min-height:640px)]:w-64 lg:h-28 lg:w-80">
        <Image
          src="/burger-hunger-logo.svg"
          alt=""
          fill
          className="object-contain"
          sizes="320px"
        />
      </div>
      <p className="mt-2 font-display text-base text-foreground [@media(min-height:640px)]:mt-6 [@media(min-height:640px)]:text-xl lg:mt-8 lg:text-2xl">
        Nothing in{" "}
        <span className="rounded-sm bg-accent px-1.5 py-0.5 text-black">
          your bucket
        </span>{" "}
        yet!
      </p>
      <Link
        href="/menu"
        className="mt-1.5 inline-flex min-h-11 items-center rounded-md bg-brand px-7 py-2.5 font-display text-sm text-white [@media(min-height:640px)]:mt-5 [@media(min-height:640px)]:px-8 lg:mt-6 lg:px-10 lg:py-3"
      >
        Explore Menu
      </Link>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  emphasize = false,
}: {
  label: string;
  value: string;
  emphasize?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-4 py-1.5 text-sm ${
        emphasize ? "font-bold text-brand" : "text-foreground"
      }`}
    >
      <span>{label}</span>
      <span className="shrink-0">{value}</span>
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

function EditIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="m13.5 6.5 3 3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M9 3h6a1 1 0 0 1 1 1v1h4v2H4V5h4V4a1 1 0 0 1 1-1Zm1 2h4V5h-4v1Z" />
      <path d="M7 9h10l-.7 11.1A2 2 0 0 1 14.3 22H9.7a2 2 0 0 1-2-1.9L7 9Zm3 2.5v7h1.5v-7H10Zm3.5 0v7H15v-7h-1.5Z" />
    </svg>
  );
}
