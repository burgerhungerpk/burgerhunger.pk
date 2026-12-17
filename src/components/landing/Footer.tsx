import Image from "next/image";
import type { ReactNode } from "react";
import { footerColumns } from "@/data/menu";

export function Footer() {
  return (
    <footer className="mt-auto w-full bg-background pt-4">
      <div
        className="h-6 w-full rounded-t-[2rem] bg-gradient-to-r from-accent via-[#ff8a00] to-brand sm:h-8"
        aria-hidden
      />
      <div className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex flex-col items-center gap-5 text-center sm:items-start sm:text-left">
              <div className="flex flex-col items-center gap-1 sm:items-start">
                <a href="/" className="relative block h-12 w-[255px] sm:h-14 sm:w-[290px]">
                  <Image
                    src="/burger-hunger-logo.svg"
                    alt="Burger Hunger"
                    fill
                    className="object-contain object-center sm:object-left"
                    sizes="290px"
                  />
                </a>
                <p className="-mt-1 font-display text-sm uppercase italic text-muted sm:text-base">
                  Love at First Bite
                </p>
              </div>
              <div className="flex justify-center gap-3 sm:justify-start">
                <SocialCircle
                  label="Facebook"
                  href="https://www.facebook.com/burgerhungerpk"
                >
                  <FacebookIcon />
                </SocialCircle>
                <SocialCircle
                  label="Instagram"
                  href="https://www.instagram.com/burgerhungerpk/"
                >
                  <InstagramIcon />
                </SocialCircle>
                <SocialCircle
                  label="TikTok"
                  href="https://www.tiktok.com/@burgerhungerpk"
                >
                  <TikTokIcon />
                </SocialCircle>
              </div>
            </div>

            <div className="grid flex-1 grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 sm:gap-8">
              {footerColumns.map((col, i) => (
                <div key={i} className="flex flex-col gap-3">
                  {col.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="whitespace-nowrap text-sm font-semibold text-foreground hover:text-brand"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center gap-3 lg:items-end">
              <a
                href="/#get-the-app"
                className="inline-flex w-fit items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-brand px-3.5 py-2 text-center font-display text-xs text-white shadow-[0_3px_0_0_#9a000c] transition-transform hover:translate-y-0.5 hover:shadow-[0_2px_0_0_#9a000c] sm:text-sm sm:px-4 sm:py-2.5"
              >
                <DownloadIcon />
                Download App
              </a>
            </div>
          </div>

          <div className="my-8 h-px w-full bg-brand" />

          <div
            className="relative aspect-[3083/831] w-full"
            aria-hidden
          >
            <Image
              src="/burger-hunger-logo.svg"
              alt=""
              fill
              className="object-contain object-center"
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 text-center text-sm sm:mt-10">
            <p className="text-foreground">
              2026 Burger Hunger. All rights reserved
            </p>
            <p>
              <span className="text-foreground">Build by </span>
              <a
                href="https://mubyverse.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-accent via-[#ff8a00] to-brand bg-clip-text font-semibold text-transparent hover:opacity-90"
              >
                mubyverse
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialCircle({
  label,
  href,
  children,
}: {
  label: string;
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground text-foreground transition-colors hover:border-brand hover:text-brand"
    >
      {children}
    </a>
  );
}

function FacebookIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.6 5.8c.9 1 2.1 1.7 3.4 1.9V11c-1.5-.1-2.9-.6-4.1-1.5v5.6c0 3.3-2.7 6-6 6s-6-2.7-6-6 2.7-6 6-6c.3 0 .6 0 .9.1v3.3c-.3-.1-.6-.2-.9-.2-1.6 0-2.8 1.3-2.8 2.8s1.3 2.8 2.8 2.8 2.8-1.3 2.8-2.8V3h3.2c0 1 .3 1.9.7 2.8Z" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M5 20h14q.425 0 .713.288T20 21t-.288.713T19 22H5q-.425 0-.712-.288T4 21t.288-.712T5 20m6.563-2.725q-.213-.1-.363-.3l-4.95-6.35q-.375-.5-.1-1.062T7.05 9H9V3q0-.425.288-.712T10 2h4q.425 0 .713.288T15 3v6h1.95q.625 0 .9.563t-.1 1.062l-4.95 6.35q-.15.2-.363.3t-.437.1t-.437-.1"
      />
    </svg>
  );
}

