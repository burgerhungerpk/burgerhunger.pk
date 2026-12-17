"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";

type EmptyAccountPageProps = {
  title: string;
  message: string;
  icon: ReactNode;
};

export function EmptyAccountPage({
  title,
  message,
  icon,
}: EmptyAccountPageProps) {
  const router = useRouter();
  const { user, openLogin } = useAuth();

  useEffect(() => {
    if (user) return;
    openLogin();
    router.replace("/");
  }, [user, openLogin, router]);

  if (!user) return null;

  return (
    <div className="flex flex-1 flex-col">
      <div className="mx-auto flex w-full max-w-6xl items-center px-4 pt-5 sm:px-8">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex min-w-0 items-center gap-2 text-black dark:text-foreground"
          aria-label="Back"
        >
          <BackIcon />
          <span className="font-display text-xl tracking-wide sm:text-2xl">
            {title}
          </span>
        </button>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-6 pb-28 pt-8">
        {icon}
        <p className="mt-6 text-center text-base font-extrabold uppercase tracking-wide text-black dark:text-foreground sm:text-lg">
          {message}
        </p>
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

export function OrderHistoryIcon() {
  return (
    <svg width="92" height="92" viewBox="0 0 92 92" fill="none" aria-hidden>
      <path
        d="M28 18.5h24.2L66 32.2V70a4 4 0 0 1-4 4H28a4 4 0 0 1-4-4V22.5a4 4 0 0 1 4-4Z"
        stroke="#b5b5b5"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M51.5 18.8V31h12.2"
        stroke="#b5b5b5"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M34 42.5h16M34 51h12"
        stroke="#b5b5b5"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="60.5" cy="62.5" r="10" stroke="#b5b5b5" strokeWidth="3.2" />
      <path
        d="m68 70 8 8"
        stroke="#b5b5b5"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FavoritesIcon() {
  return (
    <svg width="88" height="88" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3.2 14.7 9l6.3.8-4.6 4.3 1.2 6.2L12 17.2 6.4 20.3 7.6 14.1 3 9.8 9.3 9 12 3.2Z"
        stroke="#b5b5b5"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
