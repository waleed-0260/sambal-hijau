// NOTE: No public menu/pricing was available for Sambal Hijau Restaurant.
// These are illustrative placeholder kampung dishes, priced to match the
// real RM 1–20 per-person range. Swap for the real menu when available.

export type MenuCategory =
  | "Sambal Specials"
  | "Rice & Noodles"
  | "Grilled & Fried"
  | "Sides & Ulam"
  | "Drinks & Desserts";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  badge?: "Signature" | "Vegan" | "Spicy" | "Popular";
  featured?: boolean;
};

export const menuCategories: MenuCategory[] = [
  "Sambal Specials",
  "Rice & Noodles",
  "Grilled & Fried",
  "Sides & Ulam",
  "Drinks & Desserts",
];

export const menuItems: MenuItem[] = [
  {
    id: "ayam-goreng-sambal-hijau",
    name: "Ayam Goreng Sambal Hijau",
    description: "Crispy fried chicken smothered in our signature green chili sambal.",
    price: 9,
    category: "Sambal Specials",
    image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80&auto=format",
    badge: "Signature",
    featured: true,
  },
  {
    id: "ikan-goreng-sambal-hijau",
    name: "Ikan Goreng Sambal Hijau",
    description: "Whole fried fish, generously topped with fiery sambal hijau.",
    price: 10,
    category: "Sambal Specials",
    image: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=800&q=80&auto=format",
    badge: "Spicy",
    featured: true,
  },
  {
    id: "sambal-hijau-extra",
    name: "Sambal Hijau Extra",
    description: "Extra side portion of our house-made green chili sambal.",
    price: 2,
    category: "Sambal Specials",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80&auto=format",
    badge: "Spicy",
  },
  {
    id: "nasi-putih",
    name: "Nasi Putih",
    description: "Steamed white rice, the everyday base for every kampung plate.",
    price: 1.5,
    category: "Rice & Noodles",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format",
  },
  {
    id: "nasi-lemak-kampung",
    name: "Nasi Lemak Kampung",
    description: "Coconut rice with anchovies, peanuts, egg, and a scoop of sambal.",
    price: 5,
    category: "Rice & Noodles",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format",
    badge: "Popular",
    featured: true,
  },
  {
    id: "mee-goreng-kampung",
    name: "Mee Goreng Kampung",
    description: "Wok-fried yellow noodles with vegetables and a smoky kampung kick.",
    price: 6,
    category: "Rice & Noodles",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80&auto=format",
  },
  {
    id: "ayam-percik",
    name: "Ayam Percik",
    description: "Grilled chicken basted in a rich, slightly spiced coconut glaze.",
    price: 8,
    category: "Grilled & Fried",
    image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80&auto=format",
  },
  {
    id: "ikan-bakar",
    name: "Ikan Bakar",
    description: "Charcoal-grilled fish, smoky and served with a side of sambal.",
    price: 12,
    category: "Grilled & Fried",
    image: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=800&q=80&auto=format",
    badge: "Popular",
    featured: true,
  },
  {
    id: "ulam-ulaman-segar",
    name: "Ulam-Ulaman Segar",
    description: "Fresh raw herbs and vegetables, the traditional cooling side to sambal.",
    price: 3,
    category: "Sides & Ulam",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80&auto=format",
    badge: "Vegan",
  },
  {
    id: "tempe-tahu-goreng",
    name: "Tempe & Tahu Goreng",
    description: "Golden fried tempeh and tofu, a kampung table staple.",
    price: 4,
    category: "Sides & Ulam",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format",
    badge: "Vegan",
  },
  {
    id: "telur-dadar",
    name: "Telur Dadar",
    description: "Simple, comforting Malay-style fried omelette.",
    price: 3,
    category: "Sides & Ulam",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80&auto=format",
  },
  {
    id: "teh-ais",
    name: "Teh Ais",
    description: "Classic iced milk tea, sweet and refreshing.",
    price: 3,
    category: "Drinks & Desserts",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80&auto=format",
  },
  {
    id: "air-bandung",
    name: "Air Bandung",
    description: "Rose syrup milk drink, vividly pink and cooling.",
    price: 4,
    category: "Drinks & Desserts",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80&auto=format",
  },
  {
    id: "cendol",
    name: "Cendol",
    description: "Shaved ice dessert with palm sugar, coconut milk, and rice jelly.",
    price: 5,
    category: "Drinks & Desserts",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80&auto=format",
    badge: "Popular",
  },
];

export function getFeaturedItems(): MenuItem[] {
  return menuItems.filter((item) => item.featured);
}

export function getItemsByCategory(category: MenuCategory): MenuItem[] {
  return menuItems.filter((item) => item.category === category);
}
