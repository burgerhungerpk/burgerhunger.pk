"use client";

import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className="relative flex h-9 w-[4.5rem] shrink-0 items-center rounded-full bg-placeholder px-1.5 text-foreground transition-colors"
    >
      <span
        className={`absolute left-1.5 flex h-6 w-6 items-center justify-center text-accent transition-opacity ${
          isLight ? "opacity-100" : "opacity-40"
        }`}
        aria-hidden
      >
        <SunIcon />
      </span>
      <span
        className={`absolute right-1.5 flex h-6 w-6 items-center justify-center transition-opacity ${
          isLight ? "opacity-40" : "opacity-100"
        }`}
        aria-hidden
      >
        <MoonIcon />
      </span>
      <span
        className={`relative z-10 h-7 w-7 rounded-full shadow transition-transform duration-200 ${
          isLight
            ? "translate-x-[2.15rem] bg-brand"
            : "translate-x-0 bg-accent"
        }`}
      />
    </button>
  );
}

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <circle cx="12" cy="12" r="4.5" />
      <path
        d="M12 1.5v2.8M12 19.7V22.5M4.4 4.4l2 2M17.6 17.6l2 2M1.5 12h2.8M19.7 12h2.8M4.4 19.6l2-2M17.6 6.4l2-2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.2 14.2A8.2 8.2 0 1 1 9.8 3.8 6.6 6.6 0 0 0 20.2 14.2Z" />
    </svg>
  );
}
