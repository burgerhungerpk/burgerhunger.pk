"use client";

import { usePathname } from "next/navigation";
import { CartEntry } from "@/components/cart/CartEntry";
import { useCart } from "@/components/cart/CartProvider";

export function FloatingBucket() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  if (
    pathname === "/menu" ||
    pathname.startsWith("/menu/") ||
    pathname === "/cart"
  ) {
    return null;
  }

  return (
    <CartEntry
      className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] right-3 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-[0_8px_20px_rgba(226,0,17,0.45)] transition-transform hover:scale-105 active:scale-95 md:hidden"
      ariaLabel={`Cart, ${itemCount} items`}
    >
      <BucketIcon />
      <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-black">
        {itemCount}
      </span>
    </CartEntry>
  );
}

function BucketIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M7.5 3h9l.7 2H21v2h-1.2l-1.4 12.2A2 2 0 0 1 16.4 21H7.6a2 2 0 0 1-2-1.8L4.2 7H3V5h3.8L7.5 3Zm1.1 4-.9 8h8.6l-.9-8H8.6Z" />
    </svg>
  );
}
