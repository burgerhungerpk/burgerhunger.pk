"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  isIosDevice,
  isStandaloneDisplay,
  type BeforeInstallPromptEvent,
} from "@/lib/pwaInstall";

type InstallAppButtonProps = {
  className?: string;
  children: ReactNode;
};

export function InstallAppButton({ className, children }: InstallAppButtonProps) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(
    null,
  );
  const [installed, setInstalled] = useState(false);
  const [iosHint, setIosHint] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);

  useEffect(() => {
    setInstalled(isStandaloneDisplay());
    setIosHint(isIosDevice());

    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
      setHintVisible(false);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed) {
    return (
      <p className="font-display text-sm text-muted sm:text-base">
        You&apos;re using the Burger Hunger app
      </p>
    );
  }

  async function handleClick() {
    if (deferred) {
      await deferred.prompt();
      const choice = await deferred.userChoice;
      if (choice.outcome === "accepted") {
        setInstalled(true);
      }
      setDeferred(null);
      return;
    }
    setHintVisible(true);
  }

  return (
    <div className="flex w-full flex-col items-start gap-3 sm:items-center">
      <button type="button" onClick={handleClick} className={className}>
        {children}
      </button>
      {hintVisible ? (
        <p className="max-w-md text-left text-sm text-muted sm:text-center">
          {iosHint
            ? "On iPhone or iPad: tap Share, then Add to Home Screen to install Burger Hunger."
            : "Use your browser menu (Install app / Add to Home Screen) to install Burger Hunger."}
        </p>
      ) : null}
    </div>
  );
}
