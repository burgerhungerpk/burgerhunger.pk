export type ContactChannelLink = {
  value: string;
  href: string;
};

export type ContactChannel = {
  id: string;
  label: string;
  value: string;
  href: string;
  hint: string;
  /** Extra clickable lines shown under the primary value */
  links?: ContactChannelLink[];
};

export type ContactOffice = {
  id: string;
  title: string;
  phone: string;
  phoneHref: string;
  address: string;
  hours?: string;
};

export type ContactTopic = {
  id: string;
  label: string;
};

export const contactMeta = {
  title: "Contact Us",
  subtitle:
    "Questions, feedback, or an order that needs a hand? Reach Burger Hunger customer care. We are here to help.",
  formHeading: "Send us a message",
  formSupport:
    "Share a few details and our team will get back to you as soon as possible.",
};

export const contactInboxEmail = "burgerhunger45@gmail.com";

export const contactChannels: ContactChannel[] = [
  {
    id: "orders",
    label: "Orders",
    value: "+92 341 2786858",
    href: "tel:+923412786858",
    hint: "Call to place or confirm an order",
    links: [
      { value: "+92 341 2786858", href: "tel:+923412786858" },
      { value: "+92 302 6663145", href: "tel:+923026663145" },
    ],
  },
  {
    id: "email",
    label: "Email",
    value: contactInboxEmail,
    href: `mailto:${contactInboxEmail}`,
    hint: "Message us anytime",
  },
  {
    id: "stores",
    label: "Find a Store",
    value: "Store Locator",
    href: "/store-locator",
    hint: "Hours, directions, and nearby kitchens",
  },
];

export const contactOffices: ContactOffice[] = [
  {
    id: "booni",
    title: "Burger Hunger (Main Branch)",
    phone: "+92 341 2786858",
    phoneHref: "tel:+923412786858",
    address:
      "Sher Akbar (American) Commercial Plaza, 1st Floor Shop Nos. 35, 36, 37 & 38, Booni Upper Chitral, Pakistan",
    hours: "11:00 AM - 1:00 AM",
  },
];

export const contactTopics: ContactTopic[] = [
  { id: "order", label: "Order issue" },
  { id: "feedback", label: "Feedback" },
  { id: "complaint", label: "Complaint" },
  { id: "catering", label: "Catering / bulk order" },
  { id: "careers", label: "Careers" },
  { id: "other", label: "Other" },
];

export const contactWhatsApp = {
  title: "WhatsApp Us",
  support: "Need a quick reply? Message Burger Hunger on WhatsApp.",
  numberLabel: "+92 341 2786858",
  /** Digits only for wa.me links */
  digits: "923412786858",
  href: "https://wa.me/923412786858",
  cta: "Chat on WhatsApp",
};
