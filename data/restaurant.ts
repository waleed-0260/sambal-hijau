export const restaurant = {
  name: "Sambal Hijau Restaurant",
  cuisine: "Malaysian (kampung-style, sambal specialist)",
  rating: 4.1,
  reviewCount: "6,293",
  pricePerPerson: "RM 1–20",
  address:
    "2990, Jalan Sungai Penchala, Kampung Sungai Penchala, 60000 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur, Malaysia",
  phone: "+60 3-7731 2045",
  hours: "Closed today · Opens 10 am Thu (hours vary by day)",
  concept:
    "A beloved local eatery known for its signature sambal hijau (green chili sambal) and generous, affordable kampung-style cooking.",
  peakTimesNote:
    "Usually busy around 6pm — up to a 1-hour wait during peak hours.",
  instagram: "https://www.instagram.com/restoransambalhijau/",
  tiktok: "https://www.tiktok.com/@sambalhijaupenchala",
  facebook: "https://www.facebook.com/restoransambalhijau",
  website: "https://www.facebook.com/restoransambalhijau/",
} as const;

export const weeklyHours = [
  { day: "Monday", hours: "10:00 am – 9:30 pm" },
  { day: "Tuesday", hours: "10:00 am – 9:30 pm" },
  { day: "Wednesday", hours: "Closed" },
  { day: "Thursday", hours: "10:00 am – 9:30 pm" },
  { day: "Friday", hours: "10:00 am – 9:30 pm" },
  { day: "Saturday", hours: "10:00 am – 9:30 pm" },
  { day: "Sunday", hours: "10:00 am – 9:30 pm" },
] as const;

export const reviews = [
  {
    quote:
      "The sambal hijau alone is worth the trip — sharp, herby heat that wakes up every bite of rice.",
    author: "Aina R.",
  },
  {
    quote:
      "Portions are huge for the price. Left completely full and still paid less than a fast-food meal.",
    author: "Farid K.",
  },
  {
    quote:
      "Always packed, always loud, always worth the wait. This is what a real kampung eatery should feel like.",
    author: "Mei L.",
  },
] as const;
