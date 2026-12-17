import Image from "next/image";
import { InstallAppButton } from "./InstallAppButton";

const previews = [
  {
    src: "/images/app-preview-light.png",
    alt: "Burger Hunger app in light mode",
    width: 228,
    height: 510,
  },
  {
    src: "/images/app-preview-dark.png",
    alt: "Burger Hunger app in dark mode",
    width: 231,
    height: 509,
  },
];

export function GetTheApp() {
  return (
    <section
      id="get-the-app"
      className="w-full scroll-mt-28 bg-background pb-6 pt-16 sm:pb-10 sm:pt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative">
          <div className="overflow-hidden rounded-2xl border border-brand/60 bg-surface">
            <div className="flex flex-col items-start gap-5 px-6 pb-6 pt-[20.5rem] sm:items-center sm:px-8 sm:pb-8 sm:pt-[24rem] sm:text-center lg:pt-[26rem]">
              <h2 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
                Your shortcut to Burger Hunger deals
              </h2>
              <p className="max-w-lg text-sm text-muted sm:text-base">
                Install Burger Hunger on your phone or desktop for faster
                ordering—no app store needed.
              </p>
              <InstallAppButton className="inline-flex max-w-full items-center gap-2 whitespace-nowrap rounded-2xl bg-brand px-5 py-3.5 font-display text-sm text-white shadow-[0_6px_0_0_#9a000c] transition-transform hover:translate-y-0.5 hover:shadow-[0_4px_0_0_#9a000c] sm:px-8 sm:py-4 sm:text-lg">
                <DownloadIcon />
                Download the Mobile App
              </InstallAppButton>
            </div>
          </div>
          <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-[14%]">
            <Image
              src={previews[0].src}
              alt={previews[0].alt}
              width={previews[0].width}
              height={previews[0].height}
              className="h-auto w-[10.25rem] rounded-[1.15rem] shadow-[0_14px_28px_rgba(0,0,0,0.28)] sm:w-[12rem] dark:hidden"
            />
            <Image
              src={previews[1].src}
              alt={previews[1].alt}
              width={previews[1].width}
              height={previews[1].height}
              className="hidden h-auto w-[10.25rem] rounded-[1.15rem] shadow-[0_14px_28px_rgba(0,0,0,0.28)] sm:w-[12rem] dark:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function DownloadIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="26"
      height="26"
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
