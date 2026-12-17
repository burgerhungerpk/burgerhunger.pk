"use client";

import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CartEntry } from "@/components/cart/CartEntry";
import { useCart } from "@/components/cart/CartProvider";

type HeaderProps = {
  onOpenMenu?: () => void;
};

export function Header({ onOpenMenu }: HeaderProps = {}) {
  return (
    <Suspense fallback={<HeaderBar onOpenMenu={onOpenMenu} />}>
      <HeaderWithSearch onOpenMenu={onOpenMenu} />
    </Suspense>
  );
}

function HeaderWithSearch({ onOpenMenu }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(
    () => Boolean(searchParams.get("q")),
  );
  const mobileInputRef = useRef<HTMLInputElement>(null);
  const onMenu = pathname === "/menu";

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  useEffect(() => {
    if (!mobileSearchOpen) return;
    const id = window.requestAnimationFrame(() => {
      mobileInputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(id);
  }, [mobileSearchOpen]);

  const onSearchChange = (value: string) => {
    setQuery(value);
    const params = new URLSearchParams(searchParams.toString());
    if (value.trim()) params.set("q", value.trim());
    else params.delete("q");
    const qs = params.toString();
    router.replace(qs ? `/menu?${qs}` : "/menu", { scroll: false });
  };

  const openMobileSearch = () => {
    setMobileSearchOpen(true);
    if (!onMenu) router.push("/menu");
  };

  const closeMobileSearch = () => {
    setMobileSearchOpen(false);
    if (query) {
      setQuery("");
      router.replace("/menu", { scroll: false });
    }
  };

  return (
    <HeaderBar
      onOpenMenu={onOpenMenu}
      onSearchClick={openMobileSearch}
      mobileSearchOpen={mobileSearchOpen}
      onCloseMobileSearch={closeMobileSearch}
      mobileSearchInput={
        <label className="relative min-w-0 flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <SearchIcon size={18} />
          </span>
          <input
            ref={mobileInputRef}
            type="search"
            value={query}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search menu items"
            className="h-11 w-full rounded-lg border border-border bg-transparent py-2 pl-10 pr-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-border"
          />
        </label>
      }
      desktopSearch={
        onMenu ? (
          <label className="relative hidden w-full min-w-[17.5rem] max-w-xl flex-1 lg:block">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">
              <SearchIcon size={18} />
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search menu items"
              className="h-10 w-full rounded-lg border border-border bg-transparent py-2 pl-10 pr-4 text-sm text-foreground outline-none placeholder:text-muted focus:border-brand"
            />
          </label>
        ) : null
      }
    />
  );
}

function HeaderBar({
  onOpenMenu,
  onSearchClick,
  mobileSearchOpen = false,
  onCloseMobileSearch,
  mobileSearchInput,
  desktopSearch,
}: HeaderProps & {
  onSearchClick?: () => void;
  mobileSearchOpen?: boolean;
  onCloseMobileSearch?: () => void;
  mobileSearchInput?: ReactNode;
  desktopSearch?: ReactNode;
}) {
  const { itemCount, mode, setMode } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-header">
      {mobileSearchOpen ? (
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:h-[4.5rem] sm:px-6 lg:hidden">
          <button
            type="button"
            onClick={onCloseMobileSearch}
            className="flex h-10 w-10 shrink-0 items-center justify-center text-brand"
            aria-label="Close search"
          >
            <BackIcon />
          </button>
          {mobileSearchInput}
        </div>
      ) : (
        <div className="relative mx-auto flex h-16 max-w-7xl items-center px-4 sm:h-[4.5rem] sm:px-6">
          <div className="relative z-10 flex items-center gap-1">
            {onOpenMenu ? (
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center text-foreground"
                aria-label="Open menu"
                onClick={onOpenMenu}
              >
                <MenuBarsIcon />
              </button>
            ) : (
              <span className="h-10 w-10" aria-hidden />
            )}
          </div>

          <a
            href="/"
            className="absolute left-1/2 top-1/2 h-10 w-[175px] -translate-x-1/2 -translate-y-1/2 sm:h-11 sm:w-[210px] md:h-12 md:w-[245px]"
          >
            <Image
              src="/burger-hunger-logo.svg"
              alt="Burger Hunger"
              fill
              className="object-contain object-center"
              priority
              sizes="245px"
            />
          </a>

          <div className="relative z-10 ml-auto flex min-w-0 items-center justify-end gap-2 sm:gap-3">
            {desktopSearch}
            <button
              type="button"
              onClick={onSearchClick}
              className="flex h-10 w-10 shrink-0 items-center justify-center text-foreground lg:hidden"
              aria-label="Search menu"
            >
              <SearchIcon />
            </button>
            <CartEntry
              className="relative hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-transform duration-200 hover:scale-110 md:flex"
              ariaLabel={`Cart, ${itemCount} items`}
            >
              <CartIcon />
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-black">
                {itemCount}
              </span>
            </CartEntry>
          </div>
        </div>
      )}

      {!mobileSearchOpen ? (
        <div className="flex items-center justify-center gap-2 border-t border-border px-4 py-2">
          <OrderToggle
            active={mode === "delivery"}
            onClick={() => setMode("delivery")}
            label="Delivery"
            tone="delivery"
            icon={<MotorcycleIcon />}
            compact
          />
          <OrderToggle
            active={mode === "pickup"}
            onClick={() => setMode("pickup")}
            label="Pickup"
            tone="pickup"
            icon={<PickupIcon />}
            compact
          />
        </div>
      ) : null}
    </header>
  );
}

function OrderToggle({
  active,
  onClick,
  label,
  tone,
  icon,
  compact,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  tone: "delivery" | "pickup";
  icon: ReactNode;
  compact?: boolean;
}) {
  const className = active
    ? tone === "pickup"
      ? "border-accent bg-accent text-black"
      : "border-brand bg-brand text-white"
    : "border-border bg-transparent text-foreground";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-xl border-2 font-display uppercase tracking-wide transition-colors ${
        compact ? "px-4 py-1.5 text-xs" : "px-5 py-2 text-sm"
      } ${className}`}
    >
      <span className="inline-flex shrink-0" aria-hidden>
        {icon}
      </span>
      {label}
    </button>
  );
}

function MenuBarsIcon() {
  return (
    <svg width="28" height="20" viewBox="0 0 28 20" fill="none" aria-hidden>
      <path
        d="M2 3h24M2 10h24M2 17h24"
        stroke="currentColor"
        strokeWidth={4}
        strokeLinecap="round"
      />
    </svg>
  );
}

function BackIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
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

function SearchIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path
        d="m16.5 16.5 4 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MotorcycleIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1.55em"
      height="1.25em"
      viewBox="0 0 640 512"
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M280 32c-13.3 0-24 10.7-24 24s10.7 24 24 24h57.7l16.4 30.3L256 192l-45.3-45.3c-12-12-28.3-18.7-45.3-18.7H64c-17.7 0-32 14.3-32 32v32h96c88.4 0 160 71.6 160 160c0 11-1.1 21.7-3.2 32h70.4c-2.1-10.3-3.2-21-3.2-32c0-52.2 25-98.6 63.7-127.8l15.4 28.6C402.4 276.3 384 312 384 352c0 70.7 57.3 128 128 128s128-57.3 128-128s-57.3-128-128-128c-13.5 0-26.5 2.1-38.7 6l-55.1-102H480c17.7 0 32-14.3 32-32V64c0-17.7-14.3-32-32-32h-20.4c-7.5 0-14.7 2.6-20.5 7.4l-47.4 39.5l-14-26c-7-12.9-20.5-21-35.2-21zm182.7 279.2l28.2 52.2c6.3 11.7 20.9 16 32.5 9.7s16-20.9 9.7-32.5l-28.2-52.2c2.3-.3 4.7-.4 7.1-.4c35.3 0 64 28.7 64 64s-28.7 64-64 64s-64-28.7-64-64c0-15.5 5.5-29.7 14.7-40.8M187.3 376c-9.5 23.5-32.5 40-59.3 40c-35.3 0-64-28.7-64-64s28.7-64 64-64c26.9 0 49.9 16.5 59.3 40h66.4c-11.2-59.2-63.2-104-125.7-104C57.3 224 0 281.3 0 352s57.3 128 128 128c62.5 0 114.5-44.8 125.8-104h-66.4zm-59.3 8a32 32 0 1 0 0-64a32 32 0 1 0 0 64"
      />
    </svg>
  );
}

function PickupIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1.3em"
      height="1.3em"
      viewBox="0 0 20 20"
      aria-hidden
    >
      <path
        fill="currentColor"
        d="m11 7l1.44 2.16c.31.47 1.01.84 1.57.84H17V8h-3l-1.44-2.16a6 6 0 0 0-1.4-1.4l-1.32-.88a1.72 1.72 0 0 0-1.7-.04L4 6v5h2V7l2-1l-3 14h2l2.35-7.65L11 14v6h2v-8l-2.7-2.7zm1-3a2 2 0 1 0 0-4a2 2 0 0 0 0 4"
      />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M17 18c-1.11 0-2 .89-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2M1 2v2h2l3.6 7.59l-1.36 2.45c-.15.28-.24.61-.24.96a2 2 0 0 0 2 2h12v-2H7.42a.25.25 0 0 1-.25-.25q0-.075.03-.12L8.1 13h7.45c.75 0 1.41-.42 1.75-1.03l3.58-6.47c.07-.16.12-.33.12-.5a1 1 0 0 0-1-1H5.21l-.94-2M7 18c-1.11 0-2 .89-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2"
      />
    </svg>
  );
}
