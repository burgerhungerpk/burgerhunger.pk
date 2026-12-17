import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { label: "Explore Menu", href: "/menu" },
  { label: "Top Deals", href: "/menu?category=deals" },
  { label: "Store Locator", href: "/store-locator" },
  { label: "Contact Us", href: "/contact-us" },
];

export function NotFoundPage() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-background text-foreground">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(226,0,17,0.28),transparent_45%),radial-gradient(ellipse_at_90%_20%,rgba(253,193,20,0.16),transparent_40%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 top-24 h-56 w-56 rounded-full bg-brand/20 blur-3xl sm:h-72 sm:w-72"
        aria-hidden
      />

      <main className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-12 text-center sm:px-6 sm:py-16">
        <Link
          href="/"
          className="relative mb-8 block h-12 w-[220px] sm:mb-10 sm:h-14 sm:w-[260px]"
          aria-label="Burger Hunger home"
        >
          <Image
            src="/burger-hunger-logo.svg"
            alt="Burger Hunger"
            fill
            className="object-contain object-center"
            sizes="260px"
            priority
          />
        </Link>

        <p className="mb-3 inline-flex items-center rounded-md bg-accent px-2.5 py-1 font-display text-xs uppercase tracking-wide text-black sm:text-sm">
          Order status: missing
        </p>

        <p className="font-display text-[clamp(5.5rem,22vw,9rem)] leading-none tracking-tight text-brand">
          404
        </p>

        <h1 className="mt-2 font-display text-3xl uppercase italic leading-none text-foreground sm:text-4xl lg:text-5xl">
          This page got eaten
        </h1>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
          We checked the grill, the fryer, and under the bun. Still no sign of
          that URL. Maybe it ran off with the last fry.
        </p>

        <p className="mt-3 font-display text-lg uppercase italic text-foreground/90 sm:text-xl">
          Love at First Bite. Not at First Wrong Link.
        </p>

        <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:mt-10 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex flex-1 items-center justify-center rounded-xl bg-brand px-6 py-3.5 font-display text-base uppercase italic text-white shadow-[0_5px_0_0_#9a000c] transition-transform hover:translate-y-0.5 hover:shadow-[0_3px_0_0_#9a000c] active:translate-y-1 active:shadow-none"
          >
            Back to Home
          </Link>
          <Link
            href="/menu"
            className="inline-flex flex-1 items-center justify-center rounded-xl border-2 border-accent bg-transparent px-6 py-3.5 font-display text-base uppercase italic text-foreground transition-colors hover:bg-accent hover:text-black"
          >
            Browse the Menu
          </Link>
        </div>

        <nav
          aria-label="Popular pages"
          className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:mt-12"
        >
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-muted transition-colors hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </main>
    </div>
  );
}
