import Image from "next/image";
import { Placeholder } from "@/components/landing/Placeholder";

export function AboutStoryHero() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="grid lg:grid-cols-2">
        <div className="relative z-10 flex flex-col justify-center gap-5 p-6 sm:p-8 lg:p-10">
          <div className="relative h-11 w-[190px] sm:h-12 sm:w-[220px]">
            <Image
              src="/burger-hunger-logo.svg"
              alt="Burger Hunger"
              fill
              className="object-contain object-left"
              sizes="220px"
              priority
            />
          </div>
          <h1 className="font-display text-3xl uppercase italic leading-none text-foreground sm:text-4xl lg:text-5xl">
            <span className="inline-block bg-gradient-to-r from-accent via-[#ff8a00] to-brand bg-clip-text pe-[0.35em] pb-[0.1em] text-transparent">
              Love at First Bite
            </span>
          </h1>
          <p className="max-w-md text-sm text-muted sm:text-base">
            Watch our story: the first kitchen, the first stack, and the hunger
            that started it all.
          </p>
          <button
            type="button"
            disabled
            className="inline-flex w-fit cursor-not-allowed items-center gap-2 rounded-xl bg-brand px-8 py-3.5 font-display text-base uppercase italic text-white opacity-70 shadow-[0_5px_0_0_#9a000c]"
          >
            Coming Soon
          </button>
        </div>

        <div className="relative min-h-[240px] bg-black sm:min-h-[320px] lg:min-h-[420px]">
          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <Placeholder
              label="Our Story video"
              aspect="aspect-auto"
              className="absolute inset-0 h-full w-full rounded-none"
            />
            <span className="relative z-10 rounded-full bg-brand px-4 py-2 font-display text-sm uppercase italic text-white shadow-lg sm:text-base">
              Coming Soon
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
