import type { Metadata } from "next";
import { contactInboxEmail, contactWhatsApp } from "@/data/contact";
import { getOrderStore } from "@/data/stores";

export const siteUrl = "https://burgerhunger.pk";

export const brand = {
  name: "Burger Hunger",
  tagline: "Love at First Bite",
  logoPath: "/burger-hunger-logo.svg",
  /** Default social share image (absolute via metadataBase). */
  ogImagePath: "/images/burger-hunger-og.jpg",
} as const;

export const socialProfiles = [
  "https://www.facebook.com/burgerhungerpk",
  "https://www.instagram.com/burgerhungerpk/",
  "https://www.tiktok.com/@burgerhungerpk",
] as const;

const orderStore = getOrderStore();

/** Primary kitchen NAP for local SEO + schema (Booni). */
export const primaryLocation = {
  name: orderStore?.name ?? "Burger Hunger",
  streetAddress:
    orderStore?.address ??
    "Sher Akbar (American) Commercial Plaza, 1st Floor Shop Nos. 35, 36, 37 & 38, Booni Upper Chitral",
  addressLocality: "Booni",
  addressRegion: "Upper Chitral",
  addressCountry: "PK",
  postalAddressLine:
    "Sher Akbar (American) Commercial Plaza, 1st Floor Shop Nos. 35, 36, 37 & 38, Booni Upper Chitral, Pakistan",
  telephone: "+92 341 2786858",
  telephoneAlt: "+92 302 6663145",
  email: contactInboxEmail,
  whatsapp: contactWhatsApp.href,
  /** 11:00–01:00 daily */
  openingHours: "Mo-Su 11:00-01:00",
  hoursLabel: orderStore?.hours ?? "11:00 AM - 1:00 AM",
  latitude: orderStore?.lat ?? 36.2715,
  longitude: orderStore?.lng ?? 72.25,
  mapUrl: orderStore?.mapUrl,
  priceRange: "$$",
  servesCuisine: ["Burgers", "Fast Food", "Pizza", "Shawarma"],
  areaServed: ["Booni", "Upper Chitral", "Chitral", "Pakistan"],
} as const;

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${normalized === "/" ? "" : normalized}`;
}

type PageMetaInput = {
  /** Exact existing page title — do not rename. */
  title: string;
  description: string;
  path: string;
  index?: boolean;
  ogImage?: string;
};

/** Build Metadata while preserving the given title string. */
export function buildPageMetadata({
  title,
  description,
  path,
  index = true,
  ogImage = brand.ogImagePath,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const images = [
    {
      url: ogImage,
      width: 1200,
      height: 630,
      alt: `${brand.name} — ${brand.tagline}`,
    },
  ];

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_PK",
      url,
      siteName: brand.name,
      title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: true },
  };
}

export const homeDescription =
  "Order burgers, deals, pizza, and more from Burger Hunger in Booni, Upper Chitral. Delivery and pickup. Love at First Bite.";

export const pageDescriptions = {
  menu: "Explore the full Burger Hunger menu in Booni, Upper Chitral—burgers, deals, pizza, fries, shawarma, shakes, and more for delivery or pickup.",
  about:
    "Meet Burger Hunger in Booni, Upper Chitral—our journey, founders Muhammad Shahzad and Sabz Ali, and the Love at First Bite story.",
  contact:
    "Contact Burger Hunger in Booni, Upper Chitral for orders, feedback, and support. Call, WhatsApp, or email customer care.",
  storeLocator:
    "Find Burger Hunger in Booni, Upper Chitral—address, hours (11:00 AM–1:00 AM), delivery and pickup directions.",
  feedTheHunger:
    "Feed the Hunger is Burger Hunger's pledge to give back. Rs. 50 from every Family Feast 1 supports education, inclusion, and diversity, one meal at a time.",
  privacy:
    "Read Burger Hunger's Privacy Policy to understand how we collect, use, share, and protect your personal data across our website, app, and ordering services in Pakistan.",
  terms:
    "Review Burger Hunger's Terms & Conditions for our website, mobile app, ordering, payment, delivery, pickup, and user responsibilities in Pakistan.",
  cart: "Review your Burger Hunger bucket, add a side, and proceed to pay.",
} as const;
