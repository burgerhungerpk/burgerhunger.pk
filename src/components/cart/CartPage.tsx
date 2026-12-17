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

  return (
    <div className="bg-[#f3f3f5] text-foreground dark:bg-background">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 pb-8 pt-2 sm:px-6 sm:pt-3 lg:grid-cols-[minmax(0,1fr)_22.5rem] lg:items-start lg:gap-10 lg:pb-10 lg:pt-6">
        <section className="min-w-0">
          <div className="mb-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex h-10 w-10 items-center justify-center text-foreground"
              aria-label="Back"
            >
              <BackIcon />
            </button>
            <h1 className="font-display text-xl text-foreground sm:text-2xl">
              What&apos;s in your cart
            </h1>
          </div>

          {lines.length === 0 ? (
            <EmptyBucket />
          ) : (
            <ul className="mb-10 space-y-3">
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
                  onRemove={() => changeQty(line.id, -line.qty)}
                  onAdd={() => changeQty(line.id, 1)}
                />
              ))}
            </ul>
          )}

          <div className="mt-6">
            <div className="mb-5 flex items-center gap-2.5">
              <span
                className="h-5 w-1.5 shrink-0 bg-gradient-to-b from-accent via-[#ff8a00] to-brand"
                aria-hidden
              />
              <h2 className="font-display text-xl text-foreground sm:text-2xl">
                You may also like
              </h2>
            </div>
            <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0">
              {suggestions.map((item) => (
                <article
                  key={item.id}
                  className="flex w-36 shrink-0 flex-col items-center lg:w-auto"
                >
                  <ProductImage
                    src={item.image}
                    alt={item.name}
                    aspect="aspect-square"
                    className="mb-3 w-full max-w-[8.5rem] bg-white dark:bg-placeholder"
                    sizes="136px"
                  />
                  <h3 className="mb-3 text-center text-sm font-medium text-foreground">
                    {item.name}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="mt-auto w-full rounded-md border border-brand bg-white px-2 py-2 font-display text-[11px] text-brand transition-colors hover:bg-brand hover:text-white dark:bg-transparent sm:text-xs"
                  >
                    {item.price} | Add
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-[1.25rem] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:bg-surface dark:shadow-none dark:ring-1 dark:ring-border sm:p-5">
            <h2 className="mb-4 text-center font-display text-lg text-foreground sm:text-xl">
              Order Summary
            </h2>

            <div className="mb-4 grid grid-cols-2 gap-2">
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

            <div className="rounded-xl border border-dashed border-[#d4d4d4] px-4 py-3 dark:border-white/20">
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

            <div className="mt-4 space-y-3 rounded-xl border border-dashed border-[#d4d4d4] px-4 py-4 dark:border-white/20">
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
                  className="h-11 w-full rounded-lg border border-[#e4e4e4] bg-white px-3 text-sm text-foreground outline-none placeholder:text-[#b5b5b5] focus:border-brand dark:border-border dark:bg-transparent"
                />
              </label>

              <fieldset className="rounded-lg border border-[#e4e4e4] px-3 pb-2 dark:border-border">
                <legend className="px-1 text-xs font-medium text-brand">
                  Customer Number (3XXXXXXXXX)
                </legend>
                <label className="flex items-center gap-2">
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
                    className="h-8 min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none"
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
                    className="w-full resize-none rounded-lg border border-[#e4e4e4] bg-white px-3 py-2 text-sm text-foreground outline-none placeholder:text-[#b5b5b5] focus:border-brand dark:border-border dark:bg-transparent"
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
                  placeholder="Add Cooking / Delivery Instructions"
                  className="h-11 w-full rounded-lg border border-[#e4e4e4] bg-white px-3 text-sm text-foreground outline-none placeholder:text-[#b5b5b5] focus:border-brand dark:border-border dark:bg-transparent"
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
              className={
                itemCount === 0
                  ? "mt-4 flex w-full cursor-not-allowed flex-col items-center justify-center rounded-xl bg-[#d4d4d4] px-4 py-3.5 text-white/70 dark:bg-white/15"
                  : "mt-4 flex w-full flex-col items-center justify-center rounded-xl bg-brand px-4 py-3.5 text-white shadow-[0_5px_0_0_#9a000c] transition-transform hover:translate-y-0.5 hover:shadow-[0_3px_0_0_#9a000c] active:translate-y-1 active:shadow-none"
              }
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
      </div>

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
      className={`rounded-lg border px-3 py-2.5 font-display text-sm transition-colors ${className}`}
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
  onRemove,
  onAdd,
}: {
  line: CartLine;
  detailsOpen: boolean;
  onToggleDetails: () => void;
  onEdit: () => void;
  onRemove: () => void;
  onAdd: () => void;
}) {
  const menuItem = getMenuItemById(line.id);
  const description = menuItem?.description;

  return (
    <li className="rounded-2xl border border-[#e4e4e4] bg-white p-3 dark:border-border dark:bg-surface sm:p-4">
      <div className="flex gap-3">
        <ProductImage
          src={getMenuImage(line.id)}
          alt={line.name}
          aspect="aspect-square"
          className="h-[4.75rem] w-[4.75rem] shrink-0 rounded-xl bg-[#f3f3f5] dark:bg-placeholder sm:h-24 sm:w-24"
          sizes="96px"
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-start gap-1.5 pr-2">
                <p className="font-display text-base uppercase italic leading-tight text-foreground sm:text-lg">
                  {line.name}
                </p>
                <button
                  type="button"
                  onClick={onEdit}
                  className="mt-0.5 shrink-0 text-brand"
                  aria-label={`Edit ${line.name}`}
                >
                  <EditIcon />
                </button>
              </div>

              <button
                type="button"
                onClick={onToggleDetails}
                aria-expanded={detailsOpen}
                className="mt-2 inline-flex items-center gap-1 rounded-md border border-[#d8d8d8] px-2 py-0.5 text-xs font-semibold text-brand dark:border-border"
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

              <div
                className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                  detailsOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="mt-2 space-y-1 text-xs text-foreground">
                    <p>
                      • {line.qty} x {line.name}
                    </p>
                    {description ? (
                      <p className="leading-relaxed text-muted">{description}</p>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-3">
              <p className="font-display text-lg uppercase italic text-brand sm:text-xl">
                {formatRupees(line.price * line.qty)}
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onRemove}
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-[#d0d0d0] text-foreground dark:border-border"
                  aria-label={`Remove ${line.name}`}
                >
                  <TrashIcon />
                </button>
                <span className="min-w-4 text-center text-sm font-bold text-foreground">
                  {line.qty}
                </span>
                <button
                  type="button"
                  onClick={onAdd}
                  className="flex h-7 w-7 items-center justify-center rounded-md border-2 border-brand text-sm leading-none text-brand"
                  aria-label={`Add one ${line.name}`}
                >
                  +
                </button>
              </div>
            </div>
          </div>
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
        className="mt-1.5 inline-flex rounded-md bg-brand px-7 py-1.5 font-display text-sm text-white [@media(min-height:640px)]:mt-5 [@media(min-height:640px)]:px-8 [@media(min-height:640px)]:py-2.5 lg:mt-6 lg:px-10 lg:py-3"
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
      <span>{value}</span>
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
