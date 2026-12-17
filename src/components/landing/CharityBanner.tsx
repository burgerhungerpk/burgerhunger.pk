import Image from "next/image";
import { hungerMenuHref } from "@/data/feed-the-hunger";

export function CharityBanner() {
  return (
    <section id="charity" className="w-full bg-background py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-2xl bg-surface">
          <div className="grid items-stretch lg:grid-cols-2">
            <div className="flex flex-col justify-center gap-5 bg-background p-6 sm:p-8 lg:p-10">
              <h2 className="font-display text-4xl leading-none sm:text-5xl">
                <span className="block text-foreground">Feed the</span>
                <span className="block text-brand">Hunger</span>
              </h2>
              <p className="max-w-md text-sm text-muted sm:text-base">
                Striving for change one meal at a time.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href={hungerMenuHref}
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-xl bg-brand px-5 py-3 text-center font-display text-sm text-white shadow-[0_5px_0_0_#9a000c] transition-transform hover:translate-y-0.5 hover:shadow-[0_3px_0_0_#9a000c] active:translate-y-1 active:shadow-none sm:px-6 sm:text-base"
                >
                  Order Now to Contribute
                </a>
                <p className="max-w-[14rem] text-xs uppercase leading-snug text-foreground">
                  <span className="font-display text-2xl normal-case tracking-normal">
                    RS. 50
                  </span>
                  <span className="mt-1 block text-muted">
                    from every Family Feast 1 is donated to the foundation
                  </span>
                </p>
              </div>
              <a
                href="/feed-the-hunger"
                className="w-fit text-sm font-semibold text-brand underline-offset-4 hover:underline"
              >
                Discover Feed the Hunger
              </a>
            </div>

            <a
              href="/feed-the-hunger"
              className="relative min-h-[220px] overflow-hidden bg-gradient-to-br from-brand to-[#9a000c] lg:min-h-full"
              aria-label="Learn about Feed the Hunger"
            >
              <div className="absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-b from-accent to-brand lg:block" />
              <div className="relative aspect-[4/3] h-full w-full lg:aspect-auto lg:min-h-[320px]">
                <Image
                  src="/images/feed-the-hunger-charity.jpg"
                  alt="A mother and child sharing a meal at a Feed the Hunger community gathering"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
