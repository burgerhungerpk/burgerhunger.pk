import type { Metadata } from "next";
import { Footer } from "@/components/landing/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { StoreLocator } from "@/components/store/StoreLocator";
import { breadcrumbJsonLd, storeLocatorJsonLd } from "@/lib/schema";
import { buildPageMetadata, pageDescriptions } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Store Locator | Burger Hunger",
  description: pageDescriptions.storeLocator,
  path: "/store-locator",
});

export default function StoreLocatorPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-background text-foreground">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Store Locator", path: "/store-locator" },
          ]),
          storeLocatorJsonLd(),
        ]}
      />
      <main className="flex-1">
        <StoreLocator />
      </main>
      <Footer />
    </div>
  );
}
