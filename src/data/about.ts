export type JourneyMilestone = {
  id: string;
  year: string;
  title: string;
  description: string;
};

export type Founder = {
  id: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
};

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: "j1",
    year: "2025",
    title: "Love at First Bite",
    description:
      "Burger Hunger opened its first kitchen with one slogan and one mission: serve bold, crave-worthy burgers made fresh every day.",
  },
  {
    id: "j2",
    year: "2025",
    title: "Signature Stacks",
    description:
      "Pickle, spice, and stacked classics took off, with recipes refined for local taste and real hunger.",
  },
  {
    id: "j3",
    year: "2026",
    title: "Growing Fast",
    description:
      "More stores, delivery, and pickup. Hunger reached more neighborhoods than ever.",
  },
  {
    id: "j4",
    year: "2026",
    title: "Feed the Hunger",
    description:
      "Our community pledge grew louder, giving back with every order through education and shared meals.",
  },
];

export const founders: Founder[] = [
  {
    id: "f1",
    name: "Muhammad Shahzad",
    role: "Co-founder & CEO",
    image: "/images/muhammad-shahzad-cofounder-ceo-burger-hunger.jpeg",
    imageAlt: "Muhammad Shahzad, Co-founder and CEO of Burger Hunger",
  },
  {
    id: "f2",
    name: "Sabz Ali",
    role: "Co-founder & COO",
    image: "/images/sabz-ali-cofounder-coo-burger-hunger.jpeg",
    imageAlt: "Sabz Ali, Co-founder and COO of Burger Hunger",
  },
];
