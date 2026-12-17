import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer } from "@/components/landing/Footer";
import { MenuPage } from "@/components/menu/MenuPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, menuPageJsonLd } from "@/lib/schema";
import { buildPageMetadata, pageDescriptions } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Menu | Burger Hunger",
  description: pageDescriptions.menu,
  path: "/menu",
});

export default function MenuRoutePage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-background text-foreground">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Menu", path: "/menu" },
          ]),
          menuPageJsonLd(),
        ]}
      />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="px-4 py-10 text-sm text-muted sm:px-6">
              Loading menu…
            </div>
          }
        >
          <MenuPage />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
