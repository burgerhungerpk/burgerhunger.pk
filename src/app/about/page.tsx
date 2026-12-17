import type { Metadata } from "next";
import { AboutPage } from "@/components/about/AboutPage";
import { Footer } from "@/components/landing/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { aboutPageJsonLd, breadcrumbJsonLd } from "@/lib/schema";
import { buildPageMetadata, pageDescriptions } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us | Burger Hunger",
  description: pageDescriptions.about,
  path: "/about",
});

export default function AboutRoutePage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-background text-foreground">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" },
          ]),
          aboutPageJsonLd(),
        ]}
      />
      <main className="flex-1">
        <AboutPage />
      </main>
      <Footer />
    </div>
  );
}
