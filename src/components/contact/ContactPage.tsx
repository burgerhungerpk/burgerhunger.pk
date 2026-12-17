"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import {
  contactChannels,
  contactInboxEmail,
  contactMeta,
  contactOffices,
  contactTopics,
  contactWhatsApp,
} from "@/data/contact";

export function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(contactTopics[0]?.id ?? "feedback");
  const [orderId, setOrderId] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "sent">(
    "idle",
  );
  const [errorText, setErrorText] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setStatus("error");
      setErrorText("Please fill in your name, phone number, and message.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setStatus("error");
      setErrorText("Please enter a valid 10-digit mobile number.");
      return;
    }

    setStatus("sending");
    setErrorText(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          topic,
          orderId: orderId.trim(),
          message: message.trim(),
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!res.ok) {
        setStatus("error");
        setErrorText(
          data?.error ??
            "Could not send your message. Please try again or call us.",
        );
        return;
      }

      setStatus("sent");
      setName("");
      setPhone("");
      setEmail("");
      setTopic(contactTopics[0]?.id ?? "feedback");
      setOrderId("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorText(
        "Could not send your message. Please check your connection and try again.",
      );
    }
  };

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
            {contactMeta.title}
          </h1>
        </div>
        <p className="mt-2 max-w-2xl border-b border-border pb-8 text-sm leading-relaxed text-muted sm:mt-3 sm:pb-10 sm:text-base">
          {contactMeta.subtitle}
        </p>
      </header>

      <section className="mb-10 grid gap-3 sm:mb-12 sm:grid-cols-3 sm:gap-4">
        {contactChannels.map((channel) => {
          const isEmail = channel.id === "email";
          const hasLinks = Boolean(channel.links?.length);

          return (
            <div
              key={channel.id}
              className="group flex min-w-0 flex-col gap-2 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-brand"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                {channel.label}
              </p>

              {hasLinks ? (
                <div className="flex flex-col gap-1">
                  {channel.links!.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="font-display text-lg uppercase italic leading-tight text-foreground transition-colors hover:text-brand sm:text-xl"
                    >
                      {link.value}
                    </a>
                  ))}
                </div>
              ) : (
                <a
                  href={channel.href}
                  className={`leading-tight text-foreground transition-colors hover:text-brand ${
                    isEmail
                      ? "whitespace-nowrap font-sans text-sm font-semibold normal-case not-italic sm:text-base"
                      : "font-display text-xl uppercase italic sm:text-2xl"
                  }`}
                >
                  {channel.value}
                </a>
              )}

              <p className="text-sm text-muted">{channel.hint}</p>
            </div>
          );
        })}
      </section>

      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
          <h2 className="font-display text-2xl uppercase italic text-foreground sm:text-3xl">
            {contactMeta.formHeading}
          </h2>
          <p className="mt-2 text-sm text-muted">{contactMeta.formSupport}</p>

          <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4" noValidate>
            <Field label="Full name *">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className={inputClass}
                aria-required
                autoComplete="name"
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Phone number *">
                <div className="flex h-11 items-center overflow-hidden rounded-lg border border-border bg-background focus-within:border-brand">
                  <span className="shrink-0 border-r border-border px-3 text-sm text-foreground">
                    +92 |
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                    placeholder="3XXXXXXXXX"
                    className="h-full w-full bg-transparent px-3 text-sm text-foreground outline-none placeholder:text-muted"
                    aria-required
                    autoComplete="tel-national"
                  />
                </div>
              </Field>

              <Field label="Email">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className={inputClass}
                  autoComplete="email"
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Topic *">
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className={inputClass}
                  aria-required
                >
                  {contactTopics.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Order ID (optional)">
                <input
                  type="text"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="If this is about an order"
                  className={inputClass}
                />
              </Field>
            </div>

            <Field label="Message *">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us how we can help"
                rows={5}
                className="w-full resize-y rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-muted focus:border-brand"
                aria-required
              />
            </Field>

            {status === "error" && errorText ? (
              <p className="text-sm text-brand" role="alert">
                {errorText}
              </p>
            ) : null}

            {status === "sent" ? (
              <p className="text-sm text-foreground" role="status">
                Thanks. Your message was sent to {contactInboxEmail}. We will
                get back to you soon. For urgent help, call the order lines
                above.
              </p>
            ) : null}

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-1 inline-flex w-full items-center justify-center rounded-xl bg-brand px-8 py-3.5 font-display text-base uppercase italic text-white shadow-[0_5px_0_0_#9a000c] transition-transform hover:translate-y-0.5 hover:shadow-[0_3px_0_0_#9a000c] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {status === "sending" ? "Sending…" : "Submit message"}
            </button>
          </form>
        </section>

        <aside className="flex flex-col gap-5">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span
                className="h-7 w-1.5 shrink-0 bg-gradient-to-b from-accent via-[#ff8a00] to-brand"
                aria-hidden
              />
              <h2 className="font-display text-xl uppercase italic text-foreground sm:text-2xl">
                Visit & call
              </h2>
            </div>

            <ul className="space-y-4">
              {contactOffices.map((office) => (
                <li
                  key={office.id}
                  className="rounded-2xl border border-border bg-surface p-5"
                >
                  <h3 className="font-display text-lg uppercase italic text-foreground">
                    {office.title}
                  </h3>
                  <a
                    href={office.phoneHref}
                    className="mt-2 inline-block text-sm font-semibold text-brand hover:underline"
                  >
                    {office.phone}
                  </a>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {office.address}
                  </p>
                  {office.hours ? (
                    <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-accent">
                      {office.hours}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-brand to-[#9a000c] p-5 text-white sm:p-6">
            <p className="font-display text-2xl uppercase italic leading-none">
              Place an Order
            </p>
            <p className="mt-3 text-sm text-white/85">
              Browse the menu, add items to your cart, and send your order on
              WhatsApp.
            </p>
            <a
              href="/menu"
              className="mt-5 inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3 font-display text-sm uppercase italic text-black shadow-[0_4px_0_0_#c4920a] transition-transform hover:translate-y-0.5 hover:shadow-[0_2px_0_0_#c4920a]"
            >
              Explore Menu
            </a>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span
                className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white"
                aria-hidden
              >
                <WhatsAppIcon />
              </span>
              <div className="min-w-0">
                <p className="font-display text-xl uppercase italic leading-none text-foreground">
                  {contactWhatsApp.title}
                </p>
                <p className="mt-2 text-sm text-muted">
                  {contactWhatsApp.support}
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  {contactWhatsApp.numberLabel}
                </p>
              </div>
            </div>
            <a
              href={contactWhatsApp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 font-display text-sm uppercase italic text-white transition-opacity hover:opacity-90"
            >
              <WhatsAppIcon />
              {contactWhatsApp.cta}
            </a>
          </div>

          <p className="text-xs leading-relaxed text-muted">
            By submitting this form you agree to our{" "}
            <a
              href="/privacy-policy"
              className="font-semibold text-brand hover:underline"
            >
              Privacy Policy
            </a>
            . We use your details only to respond to your request.
          </p>
        </aside>
      </div>
    </div>
  );
}

const inputClass =
  "h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-brand";

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-brand">
        {label}
      </span>
      {children}
    </label>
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

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  );
}
