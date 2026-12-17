"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";
import { AddAddressModal } from "./AddAddressModal";
import {
  loadAddresses,
  removeAddress,
  saveAddress,
  type SavedAddress,
} from "./storage";

export function MyAddressPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [ready, setReady] = useState(false);
  const [editor, setEditor] = useState<SavedAddress | null | "new">(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      router.replace("/");
      return;
    }
    setAddresses(loadAddresses(user.phone));
    setReady(true);
  }, [user, router]);

  if (!user || !ready) {
    return (
      <div className="flex flex-1 items-center justify-center px-4 py-16 text-sm text-neutral-500 dark:text-muted">
        Loading addresses…
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 pb-2 pt-5 sm:px-8">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex min-w-0 items-center gap-2 text-black dark:text-foreground"
          aria-label="Back"
        >
          <BackIcon />
          <span className="font-display text-xl tracking-wide sm:text-2xl">
            My Address
          </span>
        </button>
        <button
          type="button"
          onClick={() => {
            setPendingDeleteId(null);
            setEditor("new");
          }}
          className="shrink-0 rounded-md bg-brand px-3 py-2.5 text-[11px] font-extrabold uppercase tracking-wide text-white sm:px-4 sm:text-xs"
        >
          + Add New Address
        </button>
      </div>

      {addresses.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center px-6 pb-24 pt-8">
          <EmptyAddressIcon />
          <p className="mt-4 text-center text-lg font-extrabold uppercase tracking-wide text-black dark:text-foreground sm:text-xl">
            No saved address yet!
          </p>
        </div>
      ) : (
        <ul className="mx-auto flex w-full max-w-xl flex-col gap-3 px-4 py-6 sm:px-6">
          {addresses.map((address) => (
            <li key={address.id}>
              <article className="rounded-2xl border border-[#e4e4e4] bg-white px-4 py-4 shadow-[0_8px_24px_rgba(0,0,0,0.04)] dark:border-border dark:bg-surface dark:shadow-none">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <LabelIcon label={address.label} />
                    </span>
                    <p className="font-display text-lg">{address.label}</p>
                  </div>
                  {pendingDeleteId === address.id ? (
                    <div className="flex shrink-0 items-center gap-2 text-xs font-bold">
                      <span className="text-neutral-500 dark:text-muted">
                        Remove?
                      </span>
                      <button
                        type="button"
                        className="text-brand"
                        onClick={() => {
                          setAddresses(removeAddress(user.phone, address.id));
                          setPendingDeleteId(null);
                        }}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        className="text-neutral-500 dark:text-muted"
                        onClick={() => setPendingDeleteId(null)}
                      >
                        No
                      </button>
                    </div>
                  ) : (
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        className="flex h-8 w-8 items-center justify-center text-brand"
                        aria-label={`Edit ${address.label} address`}
                        onClick={() => setEditor(address)}
                      >
                        <PencilIcon />
                      </button>
                      <button
                        type="button"
                        className="flex h-8 w-8 items-center justify-center text-neutral-500 dark:text-muted"
                        aria-label={`Delete ${address.label} address`}
                        onClick={() => setPendingDeleteId(address.id)}
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  )}
                </div>
                <p className="mt-3 text-sm font-semibold leading-snug">
                  {[address.house, address.block, address.landmark].join(", ")}
                </p>
                <p className="mt-1 text-sm leading-snug text-neutral-600 dark:text-muted">
                  {address.line}
                </p>
                <p className="mt-2 text-sm font-bold text-brand">
                  {address.storeName}
                </p>
              </article>
            </li>
          ))}
        </ul>
      )}

      {editor ? (
        <AddAddressModal
          key={editor === "new" ? "new" : editor.id}
          initial={editor === "new" ? null : editor}
          onClose={() => setEditor(null)}
          onSave={(address) => {
            setAddresses(saveAddress(user.phone, address));
            setEditor(null);
          }}
        />
      ) : null}
    </div>
  );
}

function BackIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M19 12H6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M11 6 5 12l6 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EmptyAddressIcon() {
  return (
    <svg width="84" height="84" viewBox="0 0 84 84" fill="none" aria-hidden>
      <path
        d="M34 64s16-15.4 16-26.2C50 27.2 42.8 20 34 20S18 27.2 18 37.8C18 48.6 34 64 34 64Z"
        stroke="#b5b5b5"
        strokeWidth="2.6"
      />
      <circle cx="34" cy="37.5" r="4.4" fill="#b5b5b5" />
      <path
        d="M50 18.5 66 34.5M66 18.5 50 34.5"
        stroke="#e20011"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LabelIcon({ label }: { label: SavedAddress["label"] }) {
  if (label === "Office") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M4 20V6.5A1.5 1.5 0 0 1 5.5 5H14v15H4Zm10 0h5.5a.5.5 0 0 0 .5-.5V10H14v10ZM7 8h3v2H7V8Zm0 4h3v2H7v-2Z" />
      </svg>
    );
  }
  if (label === "Other") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 3.2 3 11h2.2v9.3c0 .8.7 1.5 1.5 1.5H10v-6h4v6h3.3c.8 0 1.5-.7 1.5-1.5V11H21L12 3.2Z" />
    </svg>
  );
}

function PencilIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 16.5V20h3.5L18.8 8.7l-3.5-3.5L4 16.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="m13.8 6.7 3.5 3.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 7h14M9 7V5h6v2M8 7l.8 12h6.4L16 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
