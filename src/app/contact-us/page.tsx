import type { Metadata } from "next";
import { ContactPage } from "@/components/contact/ContactPage";
import { Footer } from "@/components/landing/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, contactPageJsonLd } from "@/lib/schema";
import { buildPageMetadata, pageDescriptions } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us | Burger Hunger",
  description: pageDescriptions.contact,
  path: "/contact-us",
});

export default function ContactUsRoutePage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-background text-foreground">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact Us", path: "/contact-us" },
          ]),
          contactPageJsonLd(),
        ]}
      />
      <main className="flex-1">
        <ContactPage />
      </main>
      <Footer />
    </div>
  );
}
