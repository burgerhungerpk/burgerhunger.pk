import type { Metadata } from "next";
import { FeedTheHungerPage } from "@/components/feed-the-hunger/FeedTheHungerPage";
import { Footer } from "@/components/landing/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";
import { buildPageMetadata, pageDescriptions } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Feed the Hunger | Burger Hunger",
  description: pageDescriptions.feedTheHunger,
  path: "/feed-the-hunger",
});

export default function FeedTheHungerRoutePage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-background text-foreground">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Feed the Hunger", path: "/feed-the-hunger" },
        ])}
      />
      <main className="flex-1">
        <FeedTheHungerPage />
      </main>
      <Footer />
    </div>
  );
}
