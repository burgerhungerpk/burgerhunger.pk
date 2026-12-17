import type { Metadata } from "next";
import { NotFoundPage } from "@/components/not-found/NotFoundPage";

export const metadata: Metadata = {
  title: "404 | Page Not Found | Burger Hunger",
  description:
    "This page got eaten. Head back to Burger Hunger for the menu, deals, and Love at First Bite.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return <NotFoundPage />;
}
