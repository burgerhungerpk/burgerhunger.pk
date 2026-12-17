import { Placeholder } from "./Placeholder";

export function WatchOurStory() {
  return (
    <section id="our-story" className="w-full bg-background py-4 sm:py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl bg-surface">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-brand/30" />
          <div className="relative grid gap-6 p-6 sm:grid-cols-2 sm:items-center sm:gap-8 sm:p-8 lg:p-10">
            <div className="z-10 flex flex-col items-start gap-5">
              <span className="rounded-md bg-accent/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-accent">
                Story
              </span>
              <h2 className="font-display text-2xl leading-tight sm:text-3xl lg:text-4xl">
                <span className="text-foreground">Watch Our </span>
                <span className="rounded bg-brand px-2 py-0.5 text-white">
                  Story
                </span>
              </h2>
              <p className="font-display text-lg uppercase italic text-foreground/90 sm:text-xl">
                Love at First Bite
              </p>
              <button
                type="button"
                disabled
                className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl bg-brand px-8 py-3.5 font-display text-base text-white opacity-70 shadow-[0_5px_0_0_#9a000c]"
              >
                Coming Soon
              </button>
            </div>
            <Placeholder
              label="Coming Soon"
              aspect="aspect-[16/9]"
              className="w-full rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

