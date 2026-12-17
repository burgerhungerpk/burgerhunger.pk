import type { Metadata } from "next";
import { Footer } from "@/components/landing/Footer";
import { PrivacyPage } from "@/components/privacy/PrivacyPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";
import { buildPageMetadata, pageDescriptions } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Burger Hunger",
  description: pageDescriptions.privacy,
  path: "/privacy-policy",
});

export default function PrivacyPolicyRoutePage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-background text-foreground">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />
      <main className="flex-1">
        <PrivacyPage />
      </main>
      <Footer />
    </div>
  );
}
