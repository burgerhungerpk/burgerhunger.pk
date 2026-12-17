export type NavLink = {
  label: string;
  href: string;
  icon: "store" | "cart" | "menu";
};

export type AboutLink = {
  label: string;
  href: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  image?: string;
};

export type Product = {
  id: string;
  name: string;
  price: string;
  categoryId?: string;
  description?: string;
};

export type MenuVariant = {
  id: string;
  label: string;
  price: string;
  image?: string;
};

export type MenuItem = {
  id: string;
  name: string;
  categoryId: string;
  /** Base / starting price shown on cards */
  price?: string;
  description?: string;
  /** Size or style options — only one can be selected */
  variants?: MenuVariant[];
  image?: string;
};

export const navLinks: NavLink[] = [
  { label: "Store Locator", href: "/store-locator", icon: "store" },
  { label: "Explore Menu", href: "/menu", icon: "menu" },
  { label: "Your Cart", href: "/cart", icon: "cart" },
];

export type BottomNavTab = {
  id: "home" | "menu" | "cart" | "contact";
  label: string;
  href: string;
};

export const bottomNavTabs: BottomNavTab[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "menu", label: "Menu", href: "/menu" },
  { id: "cart", label: "Cart", href: "/cart" },
  { id: "contact", label: "Contact", href: "/contact-us" },
];

export const aboutLinks: AboutLink[] = [
  { label: "Feed the Hunger", href: "/feed-the-hunger" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Contact Us", href: "/contact-us" },
];

export type PromoSlide = {
  id: string;
  label: string;
  /** Menu item opened when the slide is tapped */
  itemId: string;
};

export const promoSlides: PromoSlide[] = [
  { id: "p1", label: "Solo Deal 1", itemId: "deal-solo-1" },
  { id: "p2", label: "Family Feast", itemId: "deal-family-1" },
  { id: "p3", label: "Mighty Burger", itemId: "burger-mighty" },
  { id: "p4", label: "BH Special Pizza", itemId: "pizza-bh-special" },
  { id: "p5", label: "Duo Box", itemId: "deal-duo" },
  { id: "p6", label: "Crispy Wings", itemId: "chicken-crispy-wings" },
];

export const menuCategories: MenuCategory[] = [
  { id: "deals", name: "Deals", image: "/images/solo-deal-1.png" },
  { id: "burgers", name: "Burgers", image: "/images/Zinger Burger.png" },
  { id: "pizzas", name: "Pizzas", image: "/images/BH Special Pizza.png" },
  { id: "fries", name: "Fries", image: "/images/Loaded Fries.png" },
  {
    id: "shawarma",
    name: "Shawarma Wraps",
    image: "/images/Chicken Shawarma.png",
  },
  { id: "chicken", name: "Chicken", image: "/images/Crispy Wings.png" },
  { id: "shakes", name: "Shakes", image: "/images/Oreo Shake.png" },
  { id: "drinks", name: "Drinks", image: "/images/Pepsi 300ml.png" },
  { id: "icecream", name: "Ice Creams", image: "/images/Ice Cream.png" },
  { id: "dips", name: "Dips", image: "/images/Garlic Mayo Dip.png" },
];

export const menuItems: MenuItem[] = [
  // Deals
  {
    id: "deal-solo-1",
    name: "Solo Deal 1",
    categoryId: "deals",
    price: "RS 650",
    description: "Zinger Burger, Plain Fries, Drink (Regular), Dip",
    image: "/images/solo-deal-1.png",
  },
  {
    id: "deal-solo-2",
    name: "Solo Deal 2",
    categoryId: "deals",
    price: "RS 950",
    description: "BH Special Pizza (S), Plain Fries, Drink (Regular), Dip",
    image: "/images/solo-deal-2.png",
  },
  {
    id: "deal-duo",
    name: "Duo Box",
    categoryId: "deals",
    price: "RS 1,510",
    description:
      "BH Special Pizza (S), 2 Patty Burgers (Chicken), 2 Drinks (Regular), Dip",
    image: "/images/duo-box.png",
  },
  {
    id: "deal-duo-xtreme",
    name: "Duo Box (Xtreme)",
    categoryId: "deals",
    price: "RS 1,750",
    description: "BH Special Pizza (M), 2 Zinger Pieces, Drink (1 Litre), Dip",
    image: "/images/duo-box-xtreme.png",
  },
  {
    id: "deal-family-1",
    name: "Family Feast 1",
    categoryId: "deals",
    price: "RS 2,650",
    description:
      "4 Zinger Burgers, Crispy Wings (6 Pieces), Large Fries, 1 Drink (1.5 Liters), Dip. Rs. 50 from every Family Feast 1 supports Feed the Hunger.",
    image: "/images/family-feast-1.png",
  },
  {
    id: "deal-family-2",
    name: "Family Feast 2",
    categoryId: "deals",
    price: "RS 2,950",
    description:
      "BH Special Pizza (L), 3 Zinger Burgers, Large Fries, 1 Drink (1.5 Liters), Dip",
    image: "/images/family-feast-2.png",
  },

  // Burgers
  {
    id: "burger-zinger",
    name: "Zinger Burger",
    categoryId: "burgers",
    price: "RS 499",
    description:
      "Single Zinger Patty, 1/2 Cheese Slice, Cabbage and Special Sauces",
    image: "/images/Zinger Burger.png",
  },
  {
    id: "burger-patty",
    name: "Patty Burger",
    categoryId: "burgers",
    price: "RS 400",
    description: "Single Chicken Patty, Cabbage, Cucumber and Sauces",
    image: "/images/Patty Burger.png",
  },
  {
    id: "burger-double-cheese",
    name: "Double Cheese Burger",
    categoryId: "burgers",
    price: "RS 600",
    description:
      "Single Zinger Patty, 2 Cheese Slices, Cabbage, and Special Sauces",
    image: "/images/Double Cheese Burger.png",
  },
  {
    id: "burger-mighty",
    name: "Mighty Burger",
    categoryId: "burgers",
    price: "RS 700",
    description:
      "Double Zinger Patties, Single Cheese Slice, Cabbage and Special Sauces",
    image: "/images/Mighty Buger.png",
  },

  // Pizzas (size variants)
  {
    id: "pizza-bh-special",
    name: "BH Special Pizza",
    categoryId: "pizzas",
    price: "RS 800",
    description:
      "Pizza Sauce, Special Sauce, Chicken, Sweet Corn, Salad, Black Olives, Mushrooms, Tomatoes, Capsicum & Jalapenos",
    variants: [
      { id: "pizza-bh-special-s", label: "Small", price: "RS 800" },
      { id: "pizza-bh-special-m", label: "Medium", price: "RS 1,200" },
      { id: "pizza-bh-special-l", label: "Large", price: "RS 1,600" },
    ],
    image: "/images/BH Special Pizza.png",
  },
  {
    id: "pizza-crowncrust",
    name: "Crowncrust Pizza",
    categoryId: "pizzas",
    price: "RS 1,400",
    description:
      "Pizza Sauce, Special Sauce, Chicken, Cheese, Sweet Corn, Salad, Black Olives, Onions & Jalapenos",
    variants: [
      { id: "pizza-crowncrust-m", label: "Medium", price: "RS 1,400" },
      { id: "pizza-crowncrust-l", label: "Large", price: "RS 1,800" },
    ],
    image: "/images/Crowncrust Pizza.png",
  },
  {
    id: "pizza-cheesy-bite",
    name: "Cheesy Bite Pizza",
    categoryId: "pizzas",
    price: "RS 950",
    description:
      "Pizza Sauce, Special Sauce, Chicken, Sweet Corn, Black Olives, Mushrooms, Jalapenos & Extra Cheese",
    variants: [
      { id: "pizza-cheesy-bite-s", label: "Small", price: "RS 950" },
      { id: "pizza-cheesy-bite-m", label: "Medium", price: "RS 1,350" },
      { id: "pizza-cheesy-bite-l", label: "Large", price: "RS 1,750" },
    ],
    image: "/images/Cheesy Bite Pizza.png",
  },
  {
    id: "pizza-extra-topping",
    name: "Extra Topping (Pizza)",
    categoryId: "pizzas",
    price: "RS 150",
    description: "Extra topping for pizza, charged per size",
    image: "/images/Extra Topping Pizza.png",
  },

  // Fries
  {
    id: "fries-plain",
    name: "Plain Fries",
    categoryId: "fries",
    price: "RS 150",
    image: "/images/Plain Fries.png",
  },
  {
    id: "fries-masala",
    name: "Masala Fries",
    categoryId: "fries",
    price: "RS 200",
    image: "/images/Masala Fries.png",
  },
  {
    id: "fries-garlic-mayo",
    name: "Garlic Mayo Fries",
    categoryId: "fries",
    price: "RS 250",
    image: "/images/Garlic Mayo Fries.png",
  },
  {
    id: "fries-loaded",
    name: "Loaded Fries",
    categoryId: "fries",
    price: "RS 300",
    image: "/images/Loaded Fries.png",
  },
  {
    id: "fries-pizza",
    name: "Pizza Fries",
    categoryId: "fries",
    price: "RS 499",
    image: "/images/Pizza Fries.png",
  },

  // Shawarma wraps
  {
    id: "wrap-chicken-shawarma",
    name: "Chicken Shawarma",
    categoryId: "shawarma",
    price: "RS 200",
    description: "Chicken, Cabbage, Cucumber & Sauces",
    image: "/images/Chicken Shawarma.png",
  },
  {
    id: "wrap-zinger-shawarma",
    name: "Zinger Shawarma",
    categoryId: "shawarma",
    price: "RS 350",
    description: "Chopped Zinger Patty, Cabbage, Cucumber & Sauces",
    image: "/images/Zinger Shawarma.png",
  },
  {
    id: "wrap-chicken-roll",
    name: "Chicken Roll Paratha",
    categoryId: "shawarma",
    price: "RS 300",
    description: "Chicken, Cabbage, Cucumber, Onion & Sauces",
    image: "/images/Chicken Roll Paratha.png",
  },
  {
    id: "wrap-zinger-roll",
    name: "Zinger Roll Paratha",
    categoryId: "shawarma",
    price: "RS 400",
    description: "Chopped Zinger Patty, Cabbage, Cucumber, Onion & Sauces",
    image: "/images/Zinger Roll Paratha.png",
  },

  // Chicken
  {
    id: "chicken-crispy-wings",
    name: "Crispy Wings (6 Pieces)",
    categoryId: "chicken",
    price: "RS 499",
    image: "/images/Crispy Wings.png",
  },
  {
    id: "chicken-buffalo-wings",
    name: "Buffalo Sauce Wings (6 Pieces)",
    categoryId: "chicken",
    price: "RS 550",
    image: "/images/Buffalo Sauce Wings.png",
  },
  {
    id: "chicken-drumsticks",
    name: "Drumsticks (3 Pieces)",
    categoryId: "chicken",
    price: "RS 450",
    image: "/images/Drumsticks (3 pieces).png",
  },
  {
    id: "chicken-nuggets",
    name: "Chicken Nuggets (6 Pieces)",
    categoryId: "chicken",
    price: "RS 350",
    image: "/images/Chicken Nuggets.png",
  },
  {
    id: "chicken-broast-full",
    name: "Chicken Broast (Full)",
    categoryId: "chicken",
    price: "RS 1,700",
    image: "/images/Chicken Broast.png",
  },

  // Shakes
  {
    id: "shake-banana",
    name: "Banana Shake",
    categoryId: "shakes",
    price: "RS 200",
    image: "/images/Banana Shake.png",
  },
  {
    id: "shake-mango",
    name: "Mango Shake",
    categoryId: "shakes",
    price: "RS 300",
    image: "/images/Mango Shake.png",
  },
  {
    id: "shake-oreo",
    name: "Oreo Shake",
    categoryId: "shakes",
    price: "RS 250",
    image: "/images/Oreo Shake.png",
  },

  // Soft drinks (size variants)
  {
    id: "drink-pepsi",
    name: "Pepsi",
    categoryId: "drinks",
    price: "RS 100",
    image: "/images/Pepsi 300ml.png",
    variants: [
      {
        id: "drink-pepsi-regular",
        label: "Regular",
        price: "RS 100",
        image: "/images/Pepsi 300ml.png",
      },
      {
        id: "drink-pepsi-1l",
        label: "1 Litre",
        price: "RS 200",
        image: "/images/Pepsi 1 Litre.png",
      },
      {
        id: "drink-pepsi-1-5l",
        label: "1.5 Litres",
        price: "RS 250",
        image: "/images/Pepsi 1.5 Litre.png",
      },
    ],
  },
  {
    id: "drink-coke",
    name: "Coke",
    categoryId: "drinks",
    price: "RS 100",
    image: "/images/Coke.png",
    variants: [
      { id: "drink-coke-regular", label: "Regular", price: "RS 100" },
      { id: "drink-coke-1l", label: "1 Litre", price: "RS 200" },
      { id: "drink-coke-1-5l", label: "1.5 Litres", price: "RS 250" },
    ],
  },
  {
    id: "drink-7up",
    name: "7up",
    categoryId: "drinks",
    price: "RS 100",
    image: "/images/7up.png",
    variants: [
      { id: "drink-7up-regular", label: "Regular", price: "RS 100" },
      { id: "drink-7up-1l", label: "1 Litre", price: "RS 200" },
      { id: "drink-7up-1-5l", label: "1.5 Litres", price: "RS 250" },
    ],
  },
  {
    id: "drink-sprite",
    name: "Sprite",
    categoryId: "drinks",
    price: "RS 100",
    image: "/images/Sprite.png",
    variants: [
      { id: "drink-sprite-regular", label: "Regular", price: "RS 100" },
      { id: "drink-sprite-1l", label: "1 Litre", price: "RS 200" },
      { id: "drink-sprite-1-5l", label: "1.5 Litres", price: "RS 250" },
    ],
  },
  {
    id: "drink-fanta",
    name: "Fanta",
    categoryId: "drinks",
    price: "RS 100",
    image: "/images/Fanta.png",
    variants: [
      { id: "drink-fanta-regular", label: "Regular", price: "RS 100" },
    ],
  },
  {
    id: "drink-dew",
    name: "Mountain Dew",
    categoryId: "drinks",
    price: "RS 100",
    image: "/images/Mountain Dew.png",
    variants: [
      { id: "drink-dew-regular", label: "Regular", price: "RS 100" },
    ],
  },
  {
    id: "drink-sting",
    name: "Sting",
    categoryId: "drinks",
    price: "RS 80",
    image: "/images/Sting 300ml.png",
    variants: [
      {
        id: "drink-sting-300ml",
        label: "300ml",
        price: "RS 80",
        image: "/images/Sting 300ml.png",
      },
      {
        id: "drink-sting-500ml",
        label: "500ml",
        price: "RS 120",
        image: "/images/Sting 500ml.png",
      },
    ],
  },

  // Ice creams (scoop variants)
  {
    id: "icecream",
    name: "Ice Cream",
    categoryId: "icecream",
    price: "RS 100",
    image: "/images/Ice Cream.png",
    variants: [
      { id: "icecream-single", label: "Single Scoop", price: "RS 100" },
      { id: "icecream-double", label: "Double Scoop", price: "RS 150" },
      { id: "icecream-triple", label: "Triple Scoop", price: "RS 200" },
    ],
  },

  // Dips
  {
    id: "dip-garlic-mayo",
    name: "Garlic Mayo Dip",
    categoryId: "dips",
    price: "RS 50",
    image: "/images/Garlic Mayo Dip.png",
  },
  {
    id: "dip-white-sauce",
    name: "White Sauce Dip",
    categoryId: "dips",
    price: "RS 50",
    image: "/images/White Sauce Dip.png",
  },
];

export const bestSellers: Product[] = [
  {
    id: "burger-zinger",
    name: "Zinger Burger",
    price: "RS 499",
    categoryId: "burgers",
  },
  {
    id: "burger-mighty",
    name: "Mighty Burger",
    price: "RS 700",
    categoryId: "burgers",
  },
  {
    id: "fries-loaded",
    name: "Loaded Fries",
    price: "RS 300",
    categoryId: "fries",
  },
  {
    id: "pizza-bh-special",
    name: "BH Special Pizza",
    price: "RS 800",
    categoryId: "pizzas",
  },
  {
    id: "chicken-crispy-wings",
    name: "Crispy Wings (6 Pieces)",
    price: "RS 499",
    categoryId: "chicken",
  },
  {
    id: "wrap-zinger-shawarma",
    name: "Zinger Shawarma",
    price: "RS 350",
    categoryId: "shawarma",
  },
  {
    id: "burger-double-cheese",
    name: "Double Cheese Burger",
    price: "RS 600",
    categoryId: "burgers",
  },
  {
    id: "shake-oreo",
    name: "Oreo Shake",
    price: "RS 250",
    categoryId: "shakes",
  },
];

export const topDeals: Product[] = [
  {
    id: "deal-solo-1",
    name: "Solo Deal 1",
    price: "RS 650",
    description: "Zinger Burger, Plain Fries, Drink (Regular), Dip",
    categoryId: "deals",
  },
  {
    id: "deal-solo-2",
    name: "Solo Deal 2",
    price: "RS 950",
    description: "BH Special Pizza (S), Plain Fries, Drink (Regular), Dip",
    categoryId: "deals",
  },
  {
    id: "deal-duo",
    name: "Duo Box",
    price: "RS 1,510",
    description:
      "BH Special Pizza (S), 2 Patty Burgers (Chicken), 2 Drinks (Regular), Dip",
    categoryId: "deals",
  },
  {
    id: "deal-duo-xtreme",
    name: "Duo Box (Xtreme)",
    price: "RS 1,750",
    description: "BH Special Pizza (M), 2 Zinger Pieces, Drink (1 Litre), Dip",
    categoryId: "deals",
  },
  {
    id: "deal-family-1",
    name: "Family Feast 1",
    price: "RS 2,650",
    description:
      "4 Zinger Burgers, Crispy Wings (6 Pieces), Large Fries, Drink (1.5L), Dip. Rs. 50 supports Feed the Hunger.",
    categoryId: "deals",
  },
  {
    id: "deal-family-2",
    name: "Family Feast 2",
    price: "RS 2,950",
    description:
      "BH Special Pizza (L), 3 Zinger Burgers, Large Fries, Drink (1.5L), Dip",
    categoryId: "deals",
  },
];

export const footerColumns = [
  [
    { label: "Store Locator", href: "/store-locator" },
    { label: "About Us", href: "/about" },
  ],
  [
    { label: "Explore Menu", href: "/menu" },
    { label: "Contact Us", href: "/contact-us" },
  ],
  [
    { label: "Feed the Hunger", href: "/feed-the-hunger" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
  [{ label: "Privacy Policy", href: "/privacy-policy" }],
];

export function getMenuItemById(id: string) {
  return (
    menuItems.find((item) => item.id === id) ??
    menuItems.find((item) => item.variants?.some((v) => v.id === id))
  );
}

export function getMenuImage(id: string) {
  for (const item of menuItems) {
    if (item.id === id) return item.image;
    const variant = item.variants?.find((entry) => entry.id === id);
    if (variant) return variant.image ?? item.image;
  }
  return undefined;
}

export function resolveMenuSelection(
  item: MenuItem,
  variantId?: string,
): { id: string; name: string; price: number } {
  const variant =
    item.variants?.find((v) => v.id === variantId) ?? item.variants?.[0];
  if (variant) {
    return {
      id: variant.id,
      name: `${item.name} (${variant.label})`,
      price: parseMenuPrice(variant.price),
    };
  }
  return {
    id: item.id,
    name: item.name,
    price: parseMenuPrice(item.price),
  };
}

function parseMenuPrice(price?: string) {
  if (!price) return 0;
  const digits = price.replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
}
