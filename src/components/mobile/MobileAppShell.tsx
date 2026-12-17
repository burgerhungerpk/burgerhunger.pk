"use client";

import { useState, type ReactNode } from "react";
import { Header } from "@/components/landing/Header";
import { MobileMenu } from "@/components/landing/MobileMenu";
import { BottomNav } from "./BottomNav";
import { FloatingBucket } from "./FloatingBucket";

export function MobileAppShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-full flex-1 flex-col overflow-x-hidden">
      <Header onOpenMenu={() => setMenuOpen(true)} />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-x-hidden pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
        {children}
      </div>
      <FloatingBucket />
      <BottomNav />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
}
