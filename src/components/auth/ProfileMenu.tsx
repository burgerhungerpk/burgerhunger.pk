"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { AuthUser } from "./types";

type ProfileMenuProps = {
  user: AuthUser;
  onLogout: () => void;
};

const links = [
  {
    label: "My Orders",
    href: "/my-orders",
    icon: "orders" as const,
  },
  {
    label: "My Address",
    href: "/my-address",
    icon: "address" as const,
  },
  {
    label: "My Favorites",
    href: "/favorites",
    icon: "favorites" as const,
  },
];

export function ProfileMenu({ user, onLogout }: ProfileMenuProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative hidden md:block">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((current) => !current)}
        className="inline-flex items-center gap-2 rounded-lg px-1 py-1 text-sm font-semibold text-foreground transition-colors hover:text-brand"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-brand text-foreground">
          <PersonIcon />
        </span>
        <span className="max-w-[7.5rem] truncate">{user.firstName}</span>
      </button>

      {open ? (
        <div
          id={menuId}
          role="menu"
          className="absolute right-0 top-[calc(100%+0.85rem)] z-50 w-[22rem] rounded-2xl border border-border bg-surface text-foreground shadow-[0_18px_40px_rgba(0,0,0,0.18)] dark:shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
        >
          <div
            className="absolute -top-2 right-8 h-4 w-4 rotate-45 border-l border-t border-border bg-placeholder"
            aria-hidden
          />

          <div className="relative rounded-t-2xl bg-placeholder px-4 pb-4 pt-4">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-brand bg-surface text-foreground">
                <PersonIcon size={26} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-lg leading-none text-foreground">
                  {user.fullName}
                </p>
                <p className="mt-1.5 truncate text-sm text-muted">
                  {user.email}
                </p>
              </div>
              <button
                type="button"
                className="shrink-0 text-brand"
                aria-label="Edit profile"
                onClick={() => {
                  setOpen(false);
                  router.push("/my-detail");
                }}
              >
                <EditIcon />
              </button>
            </div>
          </div>

          <ul className="overflow-hidden rounded-b-2xl bg-surface">
            {links.map((link) => (
              <li key={link.label} className="border-t border-border">
                <Link
                  href={link.href}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-4 py-3.5 text-foreground transition-colors hover:bg-background"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf4ff] text-brand dark:bg-brand/15">
                    <MenuItemIcon type={link.icon} />
                  </span>
                  <span className="font-display text-base tracking-wide">
                    {link.label}
                  </span>
                </Link>
              </li>
            ))}
            <li className="border-t border-border">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  onLogout();
                }}
                className="flex w-full items-center gap-3 px-4 py-3.5 text-left text-foreground transition-colors hover:bg-background"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf4ff] text-brand dark:bg-brand/15">
                  <MenuItemIcon type="logout" />
                </span>
                <span className="font-display text-base tracking-wide">
                  Logout
                </span>
              </button>
            </li>
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function PersonIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.4 0-8 2.2-8 5v1.5c0 .3.2.5.5.5h15c.3 0 .5-.2.5-.5V19c0-2.8-3.6-5-8-5Z" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M14 5h5v5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19 5 10.5 13.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M19 13.5V18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuItemIcon({
  type,
}: {
  type: "orders" | "address" | "favorites" | "logout";
}) {
  if (type === "orders") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M7 3h8l4 4v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M15 3v4h4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="11" cy="14" r="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="m13 16 1.8 1.8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "address") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M4 20c.8-3.2 3-5 6-5s5.2 1.8 6 5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M17.5 8.5c2.2 0 4 1.7 4 4 0 2.8-4 6.5-4 6.5s-4-3.7-4-6.5c0-2.3 1.8-4 4-4Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="17.5" cy="12.5" r="1" fill="currentColor" />
      </svg>
    );
  }

  if (type === "favorites") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="m12 3.6 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.9 7.2 18.5l.9-5.4L4.2 9.3l5.4-.8L12 3.6Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M10 7V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1v-2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M4 12h11"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="m12 8 4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
