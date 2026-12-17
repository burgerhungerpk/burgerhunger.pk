export type HungerPillar = {
  id: string;
  title: string;
  tagline: string;
  description: string;
};

export type HungerStep = {
  id: string;
  step: string;
  title: string;
  description: string;
};

export type HungerMoment = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

/** Menu item that funds Feed the Hunger (Rs. 50 per order). */
export const hungerMenuItemId = "deal-family-1";
export const hungerMenuItemName = "Family Feast 1";
export const hungerMenuHref = `/menu?item=${hungerMenuItemId}`;

export const hungerHero = {
  brandLine1: "Feed the",
  brandLine2: "Hunger",
  headline: "Change starts at the table.",
  support:
    "Every Family Feast 1 you order sends Rs. 50 to communities building a better tomorrow through education, inclusion, and shared meals.",
  primaryCta: { label: "Order to Contribute", href: hungerMenuHref },
  secondaryCta: { label: "How It Works", href: "#how-it-works" },
};

export const hungerMission = {
  heading: "Our Pledge",
  body: "Feed the Hunger is Burger Hunger's promise to give back. We cook for cravings, and we show up for people. Year after year, we spread hope the only way we know how: one meal, one neighborhood, one brighter standard of living at a time.",
  accent:
    "Strengthening communities on the pillars of Education, Inclusion & Diversity.",
};

export const hungerSteps: HungerStep[] = [
  {
    id: "s1",
    step: "01",
    title: "Order Family Feast 1",
    description:
      "Four Zinger Burgers, Crispy Wings, Large Fries, drink, and dip. Made to share. Same Love at First Bite.",
  },
  {
    id: "s2",
    step: "02",
    title: "Rs. 50 Goes Further",
    description:
      "From every Family Feast 1 purchase, Rs. 50 is donated to the Feed the Hunger foundation.",
  },
  {
    id: "s3",
    step: "03",
    title: "Hope Hits the Table",
    description:
      "That gift funds meals, learning support, and programs that lift the communities we call home.",
  },
];

export const hungerPillars: HungerPillar[] = [
  {
    id: "education",
    title: "Education",
    tagline: "Open a mind. Open a future.",
    description:
      "We back learning that lasts, from school-day meals that keep kids focused, to programs that put opportunity within reach.",
  },
  {
    id: "inclusion",
    title: "Inclusion",
    tagline: "A seat for every story.",
    description:
      "Hunger doesn't pick favorites. Neither do we. Feed the Hunger makes sure more people share the table with dignity, care, and a full plate.",
  },
  {
    id: "diversity",
    title: "Diversity",
    tagline: "Many kitchens. One mission.",
    description:
      "Pakistan's strength is its people. We celebrate every community we serve and design giving that reflects the neighborhoods that feed us.",
  },
];

export const hungerMoments: HungerMoment[] = [
  {
    id: "m1",
    title: "Shared plates, shared pride",
    description:
      "From store openings to weekend drives, our teams show up where a hot meal means more than lunch. It means someone remembered.",
    image: "/images/moment-shared-plates.jpg",
    imageAlt:
      "Neighbors share a plate of rice and roti while volunteers serve a community meal",
  },
  {
    id: "m2",
    title: "Learning that sticks",
    description:
      "When a child eats well, they learn better. Education sits at the center of every Feed the Hunger commitment.",
    image: "/images/moment-learning.jpg",
    imageAlt:
      "A schoolboy writes in a notebook with a plate of rice and roti beside him",
  },
  {
    id: "m3",
    title: "Built with every feast",
    description:
      "You don't need a special day to give. Order Family Feast 1, and you're already part of the story.",
    image: "/images/moment-every-feast.jpg",
    imageAlt:
      "A family shares burgers, fries, and wings together at home",
  },
];

export const hungerStats = [
  { id: "st1", value: "Rs. 50", label: "donated per Family Feast 1" },
  { id: "st2", value: "3", label: "pillars of lasting change" },
  { id: "st3", value: "1", label: "meal at a time, always" },
];

export const hungerCta = {
  heading: "Hungry for change?",
  support:
    "Order Family Feast 1 today. Satisfy the craving, and feed the hunger that matters most.",
  cta: { label: "Order Now", href: hungerMenuHref },
};
