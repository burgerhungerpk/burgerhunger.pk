import type { Metadata } from "next";
import { Footer } from "@/components/landing/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { TermsPage } from "@/components/terms/TermsPage";
import { breadcrumbJsonLd } from "@/lib/schema";
import { buildPageMetadata, pageDescriptions } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions | Burger Hunger",
  description: pageDescriptions.terms,
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsRoutePage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-background text-foreground">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms-and-conditions" },
        ])}
      />
      <main className="flex-1">
        <TermsPage />
      </main>
      <Footer />
    </div>
  );
}
