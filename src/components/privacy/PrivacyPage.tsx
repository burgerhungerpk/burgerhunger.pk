import type { ReactNode } from "react";
import { privacyMeta, privacySections } from "@/data/privacy";

export function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="mb-10 sm:mb-12">
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="/"
            className="flex h-9 w-9 shrink-0 items-center justify-center text-foreground transition-colors hover:text-brand"
            aria-label="Back to home"
          >
            <BackIcon />
          </a>
          <h1 className="font-display text-2xl uppercase italic text-foreground sm:text-3xl lg:text-4xl">
            {privacyMeta.title}
          </h1>
        </div>
        <p className="mt-2 text-sm text-muted sm:mt-3">
          Revised on {privacyMeta.revisedOn}
        </p>
        <p className="mt-5 max-w-3xl border-b border-border pb-8 text-sm leading-relaxed text-foreground sm:pb-10 sm:text-base">
          {privacyMeta.intro}
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-3 font-display text-sm uppercase italic text-foreground">
            Contents
          </p>
          <nav
            aria-label="Privacy sections"
            className="flex gap-2 overflow-x-auto pb-1 no-scrollbar lg:flex-col lg:gap-0 lg:overflow-visible lg:border-l lg:border-border lg:pb-0"
          >
            {privacySections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="shrink-0 rounded-lg border border-border bg-surface px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-brand hover:text-foreground lg:rounded-none lg:border-0 lg:border-l-2 lg:border-transparent lg:bg-transparent lg:px-4 lg:py-2 lg:hover:border-brand lg:hover:bg-transparent"
              >
                <span className="text-brand">{section.number}.</span>{" "}
                {section.title}
              </a>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 space-y-10 sm:space-y-12">
          {privacySections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-28"
            >
              <h2 className="font-display text-xl uppercase italic text-foreground sm:text-2xl">
                <span className="text-brand">{section.number}.</span>{" "}
                {section.title}
              </h2>

              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 48)}
                  className="mt-4 text-sm leading-relaxed text-muted sm:text-[0.95rem]"
                >
                  {linkifyText(paragraph)}
                </p>
              ))}

              {section.items ? <NumberedList items={section.items} /> : null}

              {section.subsections?.map((sub) => (
                <div key={sub.title} className="mt-6">
                  <h3 className="font-display text-base uppercase italic text-foreground sm:text-lg">
                    {sub.title}
                  </h3>
                  <NumberedList items={sub.items} />
                </div>
              ))}
            </section>
          ))}

          <div className="rounded-2xl border border-border bg-surface px-5 py-6 sm:px-7 sm:py-8">
            <p className="font-display text-lg uppercase italic text-foreground">
              Privacy requests
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              For access, correction, consent withdrawal, or marketing opt-out
              requests, email{" "}
              <a
                href="mailto:customercare@burgerhunger.pk"
                className="font-semibold text-brand hover:underline"
              >
                customercare@burgerhunger.pk
              </a>{" "}
              and include the phone number or email linked to your account. You
              can also review our{" "}
              <a
                href="/terms-and-conditions"
                className="font-semibold text-brand hover:underline"
              >
                Terms &amp; Conditions
              </a>
              .
            </p>
          </div>
        </div>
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

function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="mt-5 list-none space-y-3">
      {items.map((item, index) => (
        <li
          key={`${index}-${item.slice(0, 32)}`}
          className="grid grid-cols-[2rem_minmax(0,1fr)] gap-2 text-sm leading-relaxed text-muted sm:text-[0.95rem]"
        >
          <span className="font-semibold text-foreground/70">
            {String(index + 1).padStart(2, "0")}.
          </span>
          <span>{linkifyText(item)}</span>
        </li>
      ))}
    </ol>
  );
}

function linkifyText(text: string): ReactNode {
  const email = "customercare@burgerhunger.pk";
  const termsPhrase = "Terms & Conditions";

  if (!text.includes(email) && !text.includes(termsPhrase)) return text;

  const nodes: ReactNode[] = [];
  let remaining = text;
  let key = 0;

  while (remaining.length > 0) {
    const emailIndex = remaining.indexOf(email);
    const termsIndex = remaining.indexOf(termsPhrase);

    let nextIndex = -1;
    let nextType: "email" | "terms" | null = null;

    if (emailIndex !== -1 && (termsIndex === -1 || emailIndex < termsIndex)) {
      nextIndex = emailIndex;
      nextType = "email";
    } else if (termsIndex !== -1) {
      nextIndex = termsIndex;
      nextType = "terms";
    }

    if (nextIndex === -1 || !nextType) {
      nodes.push(remaining);
      break;
    }

    if (nextIndex > 0) {
      nodes.push(remaining.slice(0, nextIndex));
    }

    if (nextType === "email") {
      nodes.push(
        <a
          key={`email-${key++}`}
          href={`mailto:${email}`}
          className="font-semibold text-brand hover:underline"
        >
          {email}
        </a>,
      );
      remaining = remaining.slice(nextIndex + email.length);
    } else {
      nodes.push(
        <a
          key={`terms-${key++}`}
          href="/terms-and-conditions"
          className="font-semibold text-brand hover:underline"
        >
          {termsPhrase}
        </a>,
      );
      remaining = remaining.slice(nextIndex + termsPhrase.length);
    }
  }

  return nodes;
}
