import Link from "next/link";
import type { ReactNode } from "react";

type CartEntryProps = {
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
};

export function CartEntry({ className, ariaLabel, children }: CartEntryProps) {
  return (
    <Link href="/cart" className={className} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
