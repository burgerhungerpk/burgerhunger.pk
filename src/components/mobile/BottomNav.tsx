"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { bottomNavTabs, type BottomNavTab } from "@/data/menu";

export function BottomNav() {
  const pathname = usePathname();

  const isActive = (tab: BottomNavTab) => {
    if (tab.id === "home") return pathname === "/";
    if (tab.id === "menu") {
      return pathname === "/menu" || pathname.startsWith("/menu/");
    }
    if (tab.id === "cart") return pathname === "/cart";
    if (tab.id === "contact") return pathname === "/contact-us";
    return false;
  };

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 h-[calc(4rem+env(safe-area-inset-bottom))] shrink-0 rounded-t-2xl border-t border-border bg-header pb-[env(safe-area-inset-bottom)] md:hidden"
      aria-label="Primary"
    >
      <ul className="mx-auto flex h-16 max-w-lg items-stretch justify-between px-1">
        {bottomNavTabs.map((tab) => {
          const active = isActive(tab);
          return (
            <li key={tab.id} className="flex min-h-0 flex-1">
              <Link
                href={tab.href}
                className={`flex min-h-0 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 px-1 text-[10px] font-semibold uppercase leading-none tracking-wide transition-colors ${
                  active ? "text-brand" : "text-muted"
                }`}
                aria-current={active ? "page" : undefined}
              >
                <TabIcon id={tab.id} active={active} />
                <span className="truncate">{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function TabIcon({
  id,
  active,
}: {
  id: BottomNavTab["id"];
  active: boolean;
}) {
  const color = active ? "text-brand" : "text-foreground";

  const icons: Record<BottomNavTab["id"], ReactNode> = {
    home: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        className={color}
        aria-hidden
      >
        <path
          fill="currentColor"
          d="M12 3.2 3 11h2.5v9.5A1.5 1.5 0 0 0 7 22h3.2v-6h3.6v6H17a1.5 1.5 0 0 0 1.5-1.5V11H21L12 3.2Z"
        />
      </svg>
    ),
    menu: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 122.88 115.21"
        className={color}
        aria-hidden
      >
        <path
          fill="currentColor"
          d="M29.03,100.46l20.79-25.21l9.51,12.13L41,110.69C33.98,119.61,20.99,110.21,29.03,100.46L29.03,100.46z M53.31,43.05 c1.98-6.46,1.07-11.98-6.37-20.18L28.76,1c-2.58-3.03-8.66,1.42-6.12,5.09L37.18,24c2.75,3.34-2.36,7.76-5.2,4.32L16.94,9.8 c-2.8-3.21-8.59,1.03-5.66,4.7c4.24,5.1,10.8,13.43,15.04,18.53c2.94,2.99-1.53,7.42-4.43,3.69L6.96,18.32 c-2.19-2.38-5.77-0.9-6.72,1.88c-1.02,2.97,1.49,5.14,3.2,7.34L20.1,49.06c5.17,5.99,10.95,9.54,17.67,7.53 c1.03-0.31,2.29-0.94,3.64-1.77l44.76,57.78c2.41,3.11,7.06,3.44,10.08,0.93l0.69-0.57c3.4-2.83,3.95-8,1.04-11.34L50.58,47.16 C51.96,45.62,52.97,44.16,53.31,43.05L53.31,43.05z M65.98,55.65l7.37-8.94C63.87,23.21,99-8.11,116.03,6.29 C136.72,23.8,105.97,66,84.36,55.57l-8.73,11.09L65.98,55.65L65.98,55.65z"
        />
      </svg>
    ),
    cart: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        className={color}
        aria-hidden
      >
        <path
          fill="currentColor"
          d="M17 18c-1.11 0-2 .89-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2M1 2v2h2l3.6 7.59l-1.36 2.45c-.15.28-.24.61-.24.96a2 2 0 0 0 2 2h12v-2H7.42a.25.25 0 0 1-.25-.25q0-.075.03-.12L8.1 13h7.45c.75 0 1.41-.42 1.75-1.03l3.58-6.47c.07-.16.12-.33.12-.5a1 1 0 0 0-1-1H5.21l-.94-2M7 18c-1.11 0-2 .89-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2"
        />
      </svg>
    ),
    contact: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        className={color}
        aria-hidden
      >
        <path
          fill="currentColor"
          d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.4 0-8 2.2-8 5v1.5c0 .3.2.5.5.5h15c.3 0 .5-.2.5-.5V19c0-2.8-3.6-5-8-5Z"
        />
      </svg>
    ),
  };

  return icons[id];
}
