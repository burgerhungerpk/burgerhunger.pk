"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ClipboardEvent,
} from "react";

type LoginModalProps = {
  open: boolean;
  onClose: () => void;
  onVerified?: (phone: string) => void;
};

type Step = "phone" | "otp";

const PREFIX = "+92 | ";
const OTP_LENGTH = 4;
const OTP_SECONDS = 120;
/** Sample OTP until real SMS/OTP API is wired. */
const SAMPLE_OTP = "1234";

function digitsFromInput(value: string) {
  let rest = value;
  if (rest.startsWith(PREFIX)) rest = rest.slice(PREFIX.length);
  else if (rest.startsWith("+92 |")) rest = rest.slice(5);
  else if (rest.startsWith("+92|")) rest = rest.slice(4);
  else if (rest.startsWith("+92")) rest = rest.slice(3);

  let digits = rest.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = digits.slice(1);
  return digits.slice(0, 10);
}

function formatTimer(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function LoginModal({ open, onClose, onVerified }: LoginModalProps) {
  const [step, setStep] = useState<Step>("phone");
  const [digits, setDigits] = useState("");
  const [otp, setOtp] = useState<string[]>(() => Array(OTP_LENGTH).fill(""));
  const [otpError, setOtpError] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(OTP_SECONDS);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const autoVerifiedCodeRef = useRef("");
  const titleId = useId();
  const phoneReady = /^3\d{9}$/.test(digits);
  const otpReady = otp.every((digit) => digit !== "");
  const phoneDisplay = `+92${digits}`;

  const reset = useCallback(() => {
    setStep("phone");
    setDigits("");
    setOtp(Array(OTP_LENGTH).fill(""));
    setOtpError("");
    setSecondsLeft(OTP_SECONDS);
    autoVerifiedCodeRef.current = "";
  }, []);

  const close = useCallback(() => {
    reset();
    onClose();
  }, [onClose, reset]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  useEffect(() => {
    if (!open) return;

    const frame = window.requestAnimationFrame(() => {
      if (step === "phone") {
        const input = phoneInputRef.current;
        if (!input) return;
        input.focus();
        const end = input.value.length;
        input.setSelectionRange(end, end);
        return;
      }
      otpRefs.current[0]?.focus();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [open, step]);

  useEffect(() => {
    if (!open || step !== "otp") return;
    if (secondsLeft <= 0) return;

    const id = window.setInterval(() => {
      setSecondsLeft((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearInterval(id);
  }, [open, step, secondsLeft]);

  const goToOtp = () => {
    if (!phoneReady) return;
    setOtp(Array(OTP_LENGTH).fill(""));
    setOtpError("");
    setSecondsLeft(OTP_SECONDS);
    setStep("otp");
  };

  const verifyOtp = useCallback(
    (codeOverride?: string) => {
      const code = codeOverride ?? otp.join("");
      if (code.length !== OTP_LENGTH || !/^\d{4}$/.test(code)) return;
      if (code !== SAMPLE_OTP) {
        setOtpError("Invalid OTP. Please try again.");
        return;
      }
      onVerified?.(phoneDisplay);
      reset();
      onClose();
    },
    [otp, onVerified, phoneDisplay, reset, onClose],
  );

  useEffect(() => {
    if (!open || step !== "otp") return;
    const code = otp.join("");
    if (code.length !== OTP_LENGTH || otp.some((digit) => digit === "")) {
      autoVerifiedCodeRef.current = "";
      return;
    }
    if (autoVerifiedCodeRef.current === code) return;
    autoVerifiedCodeRef.current = code;

    const id = window.setTimeout(() => verifyOtp(code), 0);
    return () => window.clearTimeout(id);
  }, [otp, open, step, verifyOtp]);

  const setOtpDigit = (index: number, value: string) => {
    setOtpError("");
    const incoming = value.replace(/\D/g, "");
    if (!incoming) {
      setOtp((current) => {
        const next = [...current];
        next[index] = "";
        return next;
      });
      return;
    }

    setOtp((current) => {
      const next = [...current];
      incoming.split("").forEach((digit, offset) => {
        const target = index + offset;
        if (target < OTP_LENGTH) next[target] = digit;
      });
      return next;
    });

    const focusIndex = Math.min(index + incoming.length, OTP_LENGTH - 1);
    otpRefs.current[focusIndex]?.focus();
  };

  const onOtpKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      event.preventDefault();
      setOtp((current) => {
        const next = [...current];
        next[index - 1] = "";
        return next;
      });
      otpRefs.current[index - 1]?.focus();
      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      otpRefs.current[index - 1]?.focus();
      return;
    }

    if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      event.preventDefault();
      otpRefs.current[index + 1]?.focus();
    }
  };

  const onOtpPaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    setOtpError("");
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);
    if (!pasted) return;

    const next = Array(OTP_LENGTH).fill("");
    pasted.split("").forEach((digit, index) => {
      next[index] = digit;
    });
    setOtp(next);
    otpRefs.current[Math.min(pasted.length, OTP_LENGTH) - 1]?.focus();
  };

  const resendOtp = () => {
    setOtp(Array(OTP_LENGTH).fill(""));
    setOtpError("");
    setSecondsLeft(OTP_SECONDS);
    autoVerifiedCodeRef.current = "";
    otpRefs.current[0]?.focus();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto px-4 py-4 sm:px-6 sm:py-6">
      <button
        type="button"
        className="absolute inset-0 bg-black/45"
        aria-label="Close login"
        onClick={close}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 my-auto flex max-h-[calc(100dvh-2rem)] w-full max-w-[40rem] flex-col overflow-hidden rounded-[1.75rem] border border-border bg-surface text-foreground shadow-[0_24px_80px_rgba(0,0,0,0.35)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
      >
        <div className="flex shrink-0 justify-end px-4 pt-4 sm:px-5 sm:pt-5">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-md bg-brand text-white transition-transform hover:scale-105"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="no-scrollbar overflow-y-auto px-5 pb-8 sm:px-10 sm:pb-10">
          {step === "phone" ? (
            <>
              <h2
                id={titleId}
                className="text-center font-display text-[2.4rem] leading-none tracking-wide text-foreground sm:text-5xl"
              >
                Welcome!
              </h2>
              <p className="mx-auto mt-4 max-w-[18rem] text-center text-[15px] font-medium leading-snug text-muted sm:max-w-sm sm:text-base">
                Sign in to your Burger Hunger account to order, track and earn
                rewards.
              </p>

              <form
                className="mt-7 sm:mt-8"
                onSubmit={(event) => {
                  event.preventDefault();
                  goToOtp();
                }}
              >
                <label className="relative block pt-2.5">
                  <span className="absolute left-3 top-0 z-10 bg-surface px-1.5 text-[13px] font-semibold text-brand sm:text-sm">
                    Phone Number (3XXXXXXXXX)*
                  </span>
                  <input
                    ref={phoneInputRef}
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    aria-label="Phone number"
                    value={`${PREFIX}${digits}`}
                    onChange={(event) =>
                      setDigits(digitsFromInput(event.target.value))
                    }
                    onSelect={(event) => {
                      const input = event.currentTarget;
                      const start = input.selectionStart ?? 0;
                      const end = input.selectionEnd ?? 0;
                      if (start < PREFIX.length || end < PREFIX.length) {
                        const next = Math.max(PREFIX.length, end);
                        input.setSelectionRange(next, next);
                      }
                    }}
                    onKeyDown={(event) => {
                      const input = event.currentTarget;
                      const start = input.selectionStart ?? 0;
                      const end = input.selectionEnd ?? 0;

                      if (
                        (event.key === "Backspace" || event.key === "Delete") &&
                        end <= PREFIX.length
                      ) {
                        event.preventDefault();
                        return;
                      }

                      if (event.key === "ArrowLeft" || event.key === "Home") {
                        if (start <= PREFIX.length) {
                          event.preventDefault();
                          input.setSelectionRange(
                            PREFIX.length,
                            PREFIX.length,
                          );
                        }
                        return;
                      }

                      if (
                        event.key.length === 1 &&
                        end <= PREFIX.length &&
                        /\d/.test(event.key)
                      ) {
                        event.preventDefault();
                        setDigits((current) =>
                          digitsFromInput(current + event.key),
                        );
                      }
                    }}
                    className="h-[3.25rem] w-full rounded-lg border border-border bg-background px-4 text-base text-foreground outline-none focus:border-brand sm:h-14 sm:text-lg"
                  />
                </label>
                <button
                  type="submit"
                  disabled={!phoneReady}
                  className={`mt-4 h-[3.25rem] w-full rounded-lg font-display text-lg tracking-[0.14em] sm:h-14 sm:text-xl ${
                    phoneReady
                      ? "bg-brand text-white"
                      : "bg-placeholder text-muted"
                  }`}
                >
                  Get OTP
                </button>
              </form>
            </>
          ) : (
            <>
              <h2
                id={titleId}
                className="text-center font-display text-[2.15rem] leading-none tracking-wide text-foreground sm:text-5xl"
              >
                Verification
              </h2>
              <p className="mx-auto mt-4 max-w-[16.5rem] text-center text-[15px] font-medium leading-snug text-muted sm:max-w-sm sm:text-base">
                Please enter the OTP sent to your mobile number
              </p>
              <p className="mt-3 text-center text-[15px] font-semibold text-brand sm:text-base">
                {phoneDisplay}
              </p>

              <form
                className="mt-6 sm:mt-7"
                onSubmit={(event) => {
                  event.preventDefault();
                  verifyOtp();
                }}
              >
                <div
                  className="flex items-center justify-center gap-3 sm:gap-4"
                  role="group"
                  aria-label="One-time password"
                >
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(node) => {
                        otpRefs.current[index] = node;
                      }}
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={1}
                      aria-label={`OTP digit ${index + 1}`}
                      value={digit}
                      placeholder="•"
                      onChange={(event) =>
                        setOtpDigit(index, event.target.value)
                      }
                      onKeyDown={(event) => onOtpKeyDown(index, event)}
                      onPaste={onOtpPaste}
                      className={`h-14 w-14 rounded-xl border-0 bg-placeholder text-center text-2xl font-semibold text-foreground outline-none placeholder:text-muted focus:ring-2 focus:ring-brand/40 sm:h-16 sm:w-16 sm:text-3xl ${
                        otpError ? "ring-2 ring-brand/50" : ""
                      }`}
                    />
                  ))}
                </div>

                <p className="mt-4 text-center text-base font-semibold text-foreground">
                  {formatTimer(secondsLeft)}
                </p>
                {otpError ? (
                  <p className="mt-2 text-center text-sm font-medium text-brand">
                    {otpError}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={!otpReady}
                  className={`mt-4 h-[3.25rem] w-full rounded-lg font-display text-lg tracking-[0.14em] sm:h-14 sm:text-xl ${
                    otpReady
                      ? "bg-brand text-white"
                      : "bg-placeholder text-muted"
                  }`}
                >
                  Verify
                </button>
              </form>

              <p className="mt-5 text-center text-[15px] font-medium text-foreground">
                Didn&apos;t receive OTP?{" "}
                <button
                  type="button"
                  onClick={resendOtp}
                  className="font-bold text-brand"
                >
                  Resend
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
