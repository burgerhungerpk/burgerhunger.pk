import { menuCategories } from "@/data/menu";
import {
  absoluteUrl,
  brand,
  primaryLocation,
  socialProfiles,
} from "@/lib/seo";

function restaurantNode() {
  return {
    "@type": "Restaurant",
    "@id": `${absoluteUrl("/")}/#restaurant`,
    name: brand.name,
    image: [absoluteUrl(brand.ogImagePath), absoluteUrl(brand.logoPath)],
    url: absoluteUrl("/"),
    telephone: primaryLocation.telephone,
    email: primaryLocation.email,
    priceRange: primaryLocation.priceRange,
    servesCuisine: [...primaryLocation.servesCuisine],
    address: {
      "@type": "PostalAddress",
      streetAddress: primaryLocation.streetAddress,
      addressLocality: primaryLocation.addressLocality,
      addressRegion: primaryLocation.addressRegion,
      addressCountry: primaryLocation.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: primaryLocation.latitude,
      longitude: primaryLocation.longitude,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "11:00",
      closes: "01:00",
    },
    areaServed: primaryLocation.areaServed.map((name) => ({
      "@type": "Place",
      name,
    })),
    sameAs: [...socialProfiles],
    hasMenu: absoluteUrl("/menu"),
    ...(primaryLocation.mapUrl
      ? { hasMap: primaryLocation.mapUrl }
      : {}),
  };
}

function organizationNode() {
  return {
    "@type": "Organization",
    "@id": `${absoluteUrl("/")}/#organization`,
    name: brand.name,
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(brand.logoPath),
    },
    email: primaryLocation.email,
    telephone: primaryLocation.telephone,
    sameAs: [...socialProfiles],
    address: {
      "@type": "PostalAddress",
      streetAddress: primaryLocation.streetAddress,
      addressLocality: primaryLocation.addressLocality,
      addressRegion: primaryLocation.addressRegion,
      addressCountry: primaryLocation.addressCountry,
    },
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${absoluteUrl("/")}/#website`,
    name: brand.name,
    url: absoluteUrl("/"),
    description: brand.tagline,
    publisher: { "@id": `${absoluteUrl("/")}/#organization` },
    inLanguage: "en",
  };
}

export function sitewideJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(), websiteNode(), restaurantNode()],
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function menuPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${brand.name} Menu`,
    description:
      "Burgers, deals, pizza, fries, shawarma, chicken, shakes, drinks, and more.",
    url: absoluteUrl("/menu"),
    hasMenuSection: menuCategories.map((category) => ({
      "@type": "MenuSection",
      name: category.name,
      url: `${absoluteUrl("/menu")}#${category.id}`,
    })),
  };
}

export function aboutPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Us",
    url: absoluteUrl("/about"),
    description:
      "Our story, journey, and founders at Burger Hunger in Booni, Upper Chitral.",
    mainEntity: { "@id": `${absoluteUrl("/")}/#organization` },
  };
}

export function contactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Us",
    url: absoluteUrl("/contact-us"),
    description:
      "Contact Burger Hunger customer care for orders, feedback, and store information.",
    mainEntity: {
      "@type": "Restaurant",
      name: brand.name,
      telephone: primaryLocation.telephone,
      email: primaryLocation.email,
      url: absoluteUrl("/"),
      address: {
        "@type": "PostalAddress",
        streetAddress: primaryLocation.streetAddress,
        addressLocality: primaryLocation.addressLocality,
        addressRegion: primaryLocation.addressRegion,
        addressCountry: primaryLocation.addressCountry,
      },
    },
  };
}

export function storeLocatorJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Store Locator",
    url: absoluteUrl("/store-locator"),
    description:
      "Find Burger Hunger in Booni, Upper Chitral for delivery or pickup.",
    mainEntity: restaurantNode(),
  };
}
