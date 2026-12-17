"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";
import { parsePhoneDigits, type AuthUser } from "./types";

const PHONE_PREFIX = "+92 | ";

const inputClassName =
  "h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-brand";

export function MyDetailPage() {
  const router = useRouter();
  const { user, updateUser } = useAuth();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneDigits, setPhoneDigits] = useState("");
  const [gender, setGender] = useState<AuthUser["gender"]>("Male");
  const [dateOfBirth, setDateOfBirth] = useState("");

  useEffect(() => {
    if (!user) {
      router.replace("/");
      return;
    }
    setFirstName(user.firstName);
    setLastName(user.lastName);
    setEmail(user.email);
    setPhoneDigits(parsePhoneDigits(user.phone));
    setGender(user.gender);
    setDateOfBirth(user.dateOfBirth);
  }, [user, router]);

  if (!user) {
    return (
      <div className="flex flex-1 items-center justify-center bg-background px-4 py-16 text-sm text-muted">
        Loading profile…
      </div>
    );
  }

  const onSave = (event: FormEvent) => {
    event.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim()) return;
    if (!/^3\d{9}$/.test(phoneDigits) || !dateOfBirth) return;

    updateUser({
      ...user,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      phone: `+92${phoneDigits}`,
      gender,
      dateOfBirth,
      fullName: `${firstName.trim()} ${lastName.trim()}`,
    });
    router.back();
  };

  return (
    <div className="flex flex-1 flex-col bg-background text-foreground">
      <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-4 sm:px-6 sm:pt-5">
        <button
          type="button"
          onClick={() => router.back()}
          className="mb-4 inline-flex items-center gap-2 text-foreground transition-colors hover:text-brand"
          aria-label="Back"
        >
          <BackIcon />
          <span className="font-display text-lg tracking-wide sm:text-xl">
            My Detail
          </span>
        </button>

        <form
          onSubmit={onSave}
          className="rounded-xl border border-border bg-surface px-4 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.35)] sm:px-5 sm:py-5"
        >
          <p className="text-center text-sm font-semibold text-foreground">
            To update your details, edit the information below:
          </p>

          <div className="mt-4 grid gap-3.5 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-3.5">
            <Field label="First Name*">
              <input
                type="text"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                required
                className={inputClassName}
              />
            </Field>

            <Field label="Last Name*">
              <input
                type="text"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                required
                className={inputClassName}
              />
            </Field>

            <Field label="Email*">
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className={inputClassName}
              />
            </Field>

            <Field label="Phone Number (3XXXXXXXXX)*">
              <input
                type="tel"
                inputMode="numeric"
                value={`${PHONE_PREFIX}${phoneDigits}`}
                onChange={(event) =>
                  setPhoneDigits(parsePhoneDigits(event.target.value))
                }
                onKeyDown={(event) => {
                  const input = event.currentTarget;
                  const end = input.selectionEnd ?? 0;
                  if (
                    (event.key === "Backspace" || event.key === "Delete") &&
                    end <= PHONE_PREFIX.length
                  ) {
                    event.preventDefault();
                  }
                }}
                required
                className={inputClassName}
              />
            </Field>

            <Field label="Gender *">
              <div className="relative">
                <select
                  value={gender}
                  onChange={(event) =>
                    setGender(event.target.value as AuthUser["gender"])
                  }
                  required
                  className={`${inputClassName} appearance-none pr-10`}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-foreground">
                  <ChevronIcon />
                </span>
              </div>
            </Field>

            <Field label="Date of Birth*">
              <div className="relative">
                <input
                  type="date"
                  value={dateOfBirth}
                  onChange={(event) => setDateOfBirth(event.target.value)}
                  onClick={(event) => {
                    const input = event.currentTarget;
                    if (typeof input.showPicker === "function") {
                      try {
                        input.showPicker();
                      } catch {
                        /* unsupported / insecure-context fallback */
                      }
                    }
                  }}
                  required
                  className={`bh-date-input ${inputClassName} cursor-pointer pr-10 [color-scheme:light] dark:[color-scheme:dark]`}
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 right-0 flex w-11 items-center justify-center text-foreground"
                >
                  <CalendarIcon />
                </span>
              </div>
            </Field>
          </div>

          <button
            type="submit"
            className="mx-auto mt-5 flex h-10 w-40 items-center justify-center rounded-lg bg-brand font-display text-sm leading-none tracking-[0.12em] text-white"
          >
            <span className="-translate-y-[0.08em]">Save</span>
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-brand">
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

function ChevronIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="3.5"
        y="5"
        width="17"
        height="15"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M3.5 9.5h17" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M8 3.5v3M16 3.5v3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
