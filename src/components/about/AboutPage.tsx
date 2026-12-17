import Image from "next/image";
import type { ReactNode } from "react";
import { founders, journeyMilestones } from "@/data/about";
import { AboutStoryHero } from "./AboutStoryHero";

export function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
      <a
        href="/"
        className="mb-6 inline-flex items-center gap-2 font-display text-2xl uppercase italic text-foreground sm:mb-8 sm:text-3xl"
      >
        <BackIcon />
        About Us
      </a>

      <section id="our-story" className="mb-12 scroll-mt-28 sm:mb-16">
        <div className="mb-5">
          <SectionHeading>Our Story</SectionHeading>
        </div>
        <AboutStoryHero />
      </section>

      <div className="space-y-12 sm:space-y-16">
        <OurJourney />
        <OurFounders />
        <FeedTheHunger />
      </div>
    </div>
  );
}

function OurJourney() {
  return (
    <section id="our-journey" className="scroll-mt-28">
      <SectionHeading>Our Journey</SectionHeading>

      <div className="relative mt-10 overflow-x-auto pb-2">
        <div
          className="pointer-events-none absolute left-0 right-0 top-[4.25rem] h-px bg-gradient-to-r from-accent via-[#ff8a00] to-brand sm:top-[4.5rem]"
          aria-hidden
        />
        <ol className="relative flex min-w-max gap-0 sm:w-full sm:min-w-0 sm:justify-between">
          {journeyMilestones.map((milestone, index) => (
            <li
              key={milestone.id}
              className="flex w-40 flex-col items-center px-2 text-center sm:w-auto sm:flex-1 sm:px-3"
            >
              <p className="font-display text-2xl italic leading-none text-foreground sm:text-3xl">
                {milestone.year}
              </p>
              <span
                className="relative z-10 mt-3 flex h-4 w-4 items-center justify-center rounded-full border-2 border-background bg-brand ring-2 ring-brand/30 sm:mt-4"
                aria-hidden
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <h3 className="mt-4 font-display text-sm uppercase italic leading-tight text-foreground sm:text-base">
                {milestone.title}
              </h3>
              <p className="mt-2 max-w-[11rem] text-[11px] leading-relaxed text-muted sm:max-w-[13rem] sm:text-xs">
                {milestone.description}
              </p>
              {index < journeyMilestones.length - 1 ? (
                <span className="sr-only">then</span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function OurFounders() {
  return (
    <section id="our-founders" className="scroll-mt-28">
      <SectionHeading>Our Founders</SectionHeading>
      <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
        The co-founders who built Burger Hunger from the first bite.
      </p>

      <div className="mx-auto mt-8 grid max-w-xl grid-cols-1 gap-5 sm:grid-cols-2">
        {founders.map((founder) => (
          <article
            key={founder.id}
            className="overflow-hidden rounded-2xl border border-border bg-surface"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted/20">
              <Image
                src={founder.image}
                alt={founder.imageAlt}
                fill
                className="object-cover object-top"
                sizes="(max-width: 640px) 100vw, 280px"
              />
            </div>
            <div className="p-3 sm:p-4">
              <h3 className="font-display text-base uppercase italic text-foreground sm:text-lg">
                {founder.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-brand">
                {founder.role}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function FeedTheHunger() {
  return (
    <section id="feed-the-hunger" className="scroll-mt-28">
      <SectionHeading>Feed the Hunger Program</SectionHeading>

      <div className="mt-8 rounded-2xl border border-border bg-surface px-5 py-10 text-center sm:px-10 sm:py-14">
        <div className="mx-auto mb-6 flex max-w-md flex-col items-center gap-4">
          <div className="relative h-14 w-[220px] sm:h-16 sm:w-[260px]">
            <Image
              src="/burger-hunger-logo.svg"
              alt="Burger Hunger"
              fill
              className="object-contain"
              sizes="260px"
            />
          </div>
          <h3 className="font-display text-3xl uppercase italic leading-none sm:text-4xl">
            <span className="block text-foreground">Feed the</span>
            <span className="block text-brand">Hunger</span>
          </h3>
        </div>

        <p className="mx-auto max-w-3xl text-sm leading-relaxed text-foreground sm:text-base">
          is Burger Hunger&apos;s pledge to give back to society. Over the years
          we have made it our mission to spread the message of hope, bringing
          positive change in the lives of people and providing better living
          standards.{" "}
          <span className="font-semibold text-brand">Feed the Hunger</span>{" "}
          strengthens the community on the pillars of Education, Inclusion
          &amp; Diversity.
        </p>

        <a
          href="/feed-the-hunger"
          className="mt-8 inline-flex items-center justify-center rounded-xl bg-brand px-8 py-3.5 font-display text-base uppercase italic text-white shadow-[0_5px_0_0_#9a000c] transition-transform hover:translate-y-0.5 hover:shadow-[0_3px_0_0_#9a000c]"
        >
          Explore the Program
        </a>
      </div>
    </section>
  );
}

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="h-7 w-1.5 shrink-0 bg-gradient-to-b from-accent via-[#ff8a00] to-brand sm:h-8"
        aria-hidden
      />
      <h2 className="font-display text-2xl uppercase italic text-foreground sm:text-3xl">
        {children}
      </h2>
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
