"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import {
  hungerCta,
  hungerHero,
  hungerMenuHref,
  hungerMission,
  hungerMoments,
  hungerPillars,
  hungerStats,
  hungerSteps,
} from "@/data/feed-the-hunger";
import { Placeholder } from "@/components/landing/Placeholder";

export function FeedTheHungerPage() {
  return (
    <div className="w-full">
      <FeedHero />
      <MissionStrip />
      <HowItWorks />
      <Pillars />
      <ImpactBand />
      <Moments />
      <ClosingCta />
    </div>
  );
}

function FeedHero() {
  return (
    <section className="relative isolate min-h-[min(92svh,860px)] overflow-hidden bg-[#0a0001] text-white">
      {/* Full-bleed visual plane: swap Placeholder for a real community photo */}
      <div className="absolute inset-0">
        <Placeholder
          label="Feed the Hunger community"
          aspect="aspect-auto"
          className="absolute inset-0 h-full w-full rounded-none bg-[#5a0008] text-white/50"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-brand/80 via-[#9a000c]/55 to-[#120002]/90"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(253,193,20,0.2),transparent_50%)]"
          aria-hidden
        />
        <div className="fth-hero-grain absolute inset-0 opacity-[0.1]" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/25"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/40"
          aria-hidden
        />
      </div>

      <div className="relative mx-auto flex min-h-[min(92svh,860px)] max-w-7xl flex-col justify-end gap-10 px-4 pb-10 pt-10 sm:px-6 sm:pb-16 sm:pt-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:pb-20">
        <div className="fth-fade-up max-w-3xl lg:flex-1">
          <h1 className="font-display text-[clamp(2.85rem,11.5vw,7.5rem)] leading-[0.86] tracking-tight">
            <span className="block text-white">{hungerHero.brandLine1}</span>
            <span className="block text-accent">{hungerHero.brandLine2}</span>
          </h1>

          <p className="mt-4 max-w-xl font-display text-lg uppercase italic leading-tight text-white sm:mt-5 sm:text-2xl lg:text-3xl">
            {hungerHero.headline}
          </p>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
            {hungerHero.support}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
            <a
              href={hungerHero.primaryCta.href}
              className="inline-flex items-center justify-center rounded-xl bg-accent px-8 py-3.5 font-display text-base uppercase italic text-black shadow-[0_5px_0_0_#c4920a] transition-transform hover:translate-y-0.5 hover:shadow-[0_3px_0_0_#c4920a]"
            >
              {hungerHero.primaryCta.label}
            </a>
            <a
              href={hungerHero.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-xl border-2 border-white/35 px-8 py-3.5 font-display text-base uppercase italic text-white transition-colors hover:border-accent hover:text-accent"
            >
              {hungerHero.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="fth-fade-up fth-delay-2 relative mx-auto w-full max-w-[17.5rem] sm:max-w-[19rem] lg:mx-0 lg:w-[22rem] lg:max-w-none lg:shrink-0">
          <div
            className="absolute -inset-3 rounded-[1.35rem] border border-accent/45 sm:-inset-4"
            aria-hidden
          />
          <div
            className="absolute -inset-1.5 rounded-[1.1rem] border border-white/20 sm:-inset-2"
            aria-hidden
          />
          <div className="relative overflow-hidden rounded-[0.95rem] bg-black/30 shadow-[0_24px_60px_rgba(0,0,0,0.45)] ring-1 ring-white/15">
            <Image
              src="/images/feed-the-hunger-hero-kid.jpg"
              alt="A child whose future Feed the Hunger helps support"
              width={880}
              height={1170}
              priority
              className="aspect-[3/4] h-auto w-full object-cover"
              sizes="(max-width: 1024px) 19rem, 22rem"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10"
              aria-hidden
            />
            <div className="absolute bottom-4 left-4 right-4 text-left">
              <p className="font-display text-lg uppercase italic leading-none text-white sm:text-xl">
                Striving for change
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-wide text-white/70">
                one meal at a time
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MissionStrip() {
  return (
    <section className="relative border-y border-border bg-surface py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
          <div>
            <SectionMark>{hungerMission.heading}</SectionMark>
            <h2 className="mt-4 font-display text-4xl uppercase italic leading-none text-foreground sm:text-5xl lg:text-6xl">
              Give back.
              <span className="mt-1 block text-brand">Taste better.</span>
            </h2>
          </div>
          <div className="space-y-5">
            <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {hungerMission.body}
            </p>
            <p className="max-w-2xl border-l-4 border-accent pl-4 text-sm font-medium leading-relaxed text-foreground sm:text-base">
              {hungerMission.accent}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-28 bg-background py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionMark>How it works</SectionMark>
        <h2 className="mt-4 max-w-2xl font-display text-3xl uppercase italic leading-none text-foreground sm:text-4xl lg:text-5xl">
          Your order. Their tomorrow.
        </h2>
        <p className="mt-4 max-w-xl text-sm text-muted sm:text-base">
          No forms. No friction. Just Family Feast 1, made to share and working
          a little harder for the community.
        </p>

        <ol className="mt-12 grid gap-0 sm:grid-cols-3">
          {hungerSteps.map((step, index) => (
            <li
              key={step.id}
              className="relative border-t border-border pt-8 sm:border-l sm:border-t-0 sm:px-6 sm:pt-0 first:sm:border-l-0 first:sm:pl-0 last:sm:pr-0"
            >
              <span className="font-display text-5xl italic leading-none text-brand/25 sm:text-6xl">
                {step.step}
              </span>
              <h3 className="mt-4 font-display text-xl uppercase italic text-foreground sm:text-2xl">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
              {index < hungerSteps.length - 1 ? (
                <span className="sr-only">then</span>
              ) : null}
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl bg-gradient-to-r from-brand to-[#9a000c] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-display text-3xl uppercase italic leading-none text-white sm:text-4xl">
              Rs. 50
            </p>
            <p className="mt-2 max-w-md text-sm text-white/85">
              from every Family Feast 1 purchase is donated to the Feed the
              Hunger foundation.
            </p>
          </div>
          <a
            href={hungerMenuHref}
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-accent px-7 py-3.5 font-display text-base uppercase italic text-black shadow-[0_4px_0_0_#c4920a] transition-transform hover:translate-y-0.5 hover:shadow-[0_2px_0_0_#c4920a]"
          >
            Order Family Feast 1
          </a>
        </div>
      </div>
    </section>
  );
}

function Pillars() {
  return (
    <section className="bg-surface py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionMark>The pillars</SectionMark>
        <h2 className="mt-4 max-w-2xl font-display text-3xl uppercase italic leading-none text-foreground sm:text-4xl lg:text-5xl">
          Built to last beyond the meal.
        </h2>

        <div className="mt-12 space-y-0">
          {hungerPillars.map((pillar, index) => (
            <article
              key={pillar.id}
              className="group grid gap-4 border-t border-border py-8 sm:grid-cols-[8rem_1fr_1.4fr] sm:items-start sm:gap-8 sm:py-10"
            >
              <p className="font-display text-sm uppercase italic tracking-wide text-accent">
                0{index + 1}
              </p>
              <div>
                <h3 className="font-display text-3xl uppercase italic leading-none text-foreground transition-colors group-hover:text-brand sm:text-4xl">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-muted">
                  {pillar.tagline}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                {pillar.description}
              </p>
            </article>
          ))}
          <div className="border-t border-border" aria-hidden />
        </div>
      </div>
    </section>
  );
}

function ImpactBand() {
  return (
    <section className="relative overflow-hidden bg-background py-14 sm:py-16">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_0%,rgba(226,0,17,0.12)_45%,rgba(253,193,20,0.1)_70%,transparent_100%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3 sm:gap-4">
          {hungerStats.map((stat) => (
            <div key={stat.id} className="text-center sm:text-left">
              <p className="font-display text-5xl uppercase italic leading-none text-foreground sm:text-6xl">
                {stat.value}
              </p>
              <p className="mt-3 text-sm uppercase tracking-wide text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Moments() {
  return (
    <section className="bg-background pb-6 pt-4 sm:pb-10 sm:pt-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionMark>On the ground</SectionMark>
        <h2 className="mt-4 max-w-xl font-display text-3xl uppercase italic leading-none text-foreground sm:text-4xl">
          Moments that taste like hope.
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {hungerMoments.map((moment) => (
            <article key={moment.id} className="flex flex-col">
              <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
                <Image
                  src={moment.image}
                  alt={moment.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <h3 className="font-display text-xl uppercase italic text-foreground sm:text-2xl">
                {moment.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {moment.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section className="bg-background pb-10 pt-16 sm:pb-14 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-surface">
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(226,0,17,0.45),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(253,193,20,0.2),transparent_50%)]"
              aria-hidden
            />
            <div className="relative flex min-h-[280px] items-end sm:min-h-[320px] lg:min-h-[280px]">
              <div className="relative z-10 flex w-[58%] flex-col items-start gap-5 px-6 py-8 sm:w-[62%] sm:gap-6 sm:px-10 sm:py-12 lg:w-full lg:flex-row lg:items-end lg:justify-between lg:py-14">
                <div className="lg:max-w-md">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    Ready when you are
                  </p>
                  <h2 className="mt-3 font-display text-4xl uppercase italic leading-none text-foreground sm:text-5xl lg:text-6xl">
                    {hungerCta.heading}
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                    {hungerCta.support}
                  </p>
                </div>
                <a
                  href={hungerCta.cta.href}
                  className="inline-flex shrink-0 items-center justify-center rounded-xl bg-brand px-8 py-3.5 font-display text-base uppercase italic text-white shadow-[0_5px_0_0_#9a000c] transition-transform hover:translate-y-0.5 hover:shadow-[0_3px_0_0_#9a000c] active:translate-y-1 active:shadow-none sm:px-10 sm:py-4 sm:text-lg"
                >
                  {hungerCta.cta.label}
                </a>
              </div>
            </div>
          </div>
          <Image
            src="/images/hunger-kid-bag.png"
            alt="A schoolboy holding his backpack"
            width={360}
            height={1102}
            className="pointer-events-none absolute bottom-0 right-1 z-20 h-[122%] w-auto sm:right-8 lg:right-auto lg:left-[58%] lg:h-[138%] lg:-translate-x-1/2"
            sizes="(max-width: 1024px) 40vw, 240px"
          />
        </div>
      </div>
    </section>
  );
}

function SectionMark({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="h-7 w-1.5 shrink-0 bg-gradient-to-b from-accent via-[#ff8a00] to-brand sm:h-8"
        aria-hidden
      />
      <p className="font-display text-lg uppercase italic text-foreground sm:text-xl">
        {children}
      </p>
    </div>
  );
}

