export const RESTAURANT_INFO = {
  name: "The Weekend Wine & More",
  badge: "BYOB",
  fullName: "The Weekend Wine & More | BYOB",
  tagline: "Rooftop Seating · Outdoor Lounge · Live Music",
  locationShort: "Sector 101, Noida",
  address:
    "Lower Ground Floor, Salarpur, near JK Tyre Steel Wheels, opposite Hanuman Murti, Sector 101, Noida, Uttar Pradesh 201304",
  phoneDisplay: "093113 94889",
  phoneHref: "tel:+919311394889",
  whatsappHref:
    "https://wa.me/919311394889?text=Hello%20The%20Weekend%20Wine%20%26%20More%2C%20I%20would%20like%20to%20inquire%20about%20a%20table.",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=The+Weekend+Wine+%26+More+BYOB+Sector+101+Noida+Uttar+Pradesh+201304",
  mapsEmbedSrc:
    "https://maps.google.com/maps?q=Sector%20101,%20Noida,%20Uttar%20Pradesh%20201304&t=&z=15&ie=UTF8&iwloc=&output=embed",
  googleRating: "4.1",
  reviewCount: "899",
  spendingRange: "₹800–2,000 per person",
  features: ["Rooftop seating", "Outdoor seating", "Live music"],
};

export const MENU_CATEGORIES = [
  "All",
  "Tandoor & Grills",
  "Bar Plates & Tapas",
  "Artisanal Mains",
  "Mixers & Zero-Proof",
];

// Illustrative demo menu only — no invented prices or official menu claims.
export const MENU_ITEMS = [
  {
    id: "charcoal-murgh-tikka",
    name: "Smoked Charcoal Murgh Tikka",
    category: "Tandoor & Grills",
    tag: "House Signature · Demo",
    diet: "Non-Veg",
    image: "/images/tandoor-platter.jpg",
    description:
      "Clay-oven charred chicken morsels finished with toasted cumin butter, saffron mint emulsion, and pickled shallots.",
  },
  {
    id: "truffle-wild-mushroom-flatbread",
    name: "Truffle & Wild Mushroom Flatbread",
    category: "Bar Plates & Tapas",
    tag: "Wine Pairing · Demo",
    diet: "Veg",
    image: "/images/gourmet-bites.jpg",
    description:
      "Crisp wood-fired artisanal crust layered with caramelized shallots, roasted forest mushrooms, and aged parmesan shavings.",
  },
  {
    id: "malai-soya-seekh",
    name: "Cardamom Malai Soya & Herb Skewers",
    category: "Tandoor & Grills",
    tag: "Chef Showcase · Demo",
    diet: "Veg",
    image: "/images/tandoor-platter.jpg",
    description:
      "Velvety cashew-cream marinated skewers roasted over glowing charcoal with charred bell peppers and lime zest.",
  },
  {
    id: "amber-rosemary-spritz",
    name: "Smoked Amber Rosemary Spritz",
    category: "Mixers & Zero-Proof",
    tag: "BYOB Mixer · Demo",
    diet: "Veg",
    image: "/images/cocktail-mixers.jpg",
    description:
      "Chilled botanical ginger-citrus reduction poured over hand-cut crystal ice with scorched rosemary and bitter orange.",
  },
  {
    id: "slow-simmered-black-dal",
    name: "Overnight Charcoal Black Dal",
    category: "Artisanal Mains",
    tag: "Classic Table · Demo",
    diet: "Veg",
    image: "/images/gourmet-bites.jpg",
    description:
      "Slow-simmered black lentils finished with roasted garlic, cultured butter, and crisp flaky warqi paratha.",
  },
  {
    id: "spiced-lamb-galouti",
    name: "Saffron Skillet Lamb Bites",
    category: "Bar Plates & Tapas",
    tag: "Rooftop Favorite · Demo",
    diet: "Non-Veg",
    image: "/images/tandoor-platter.jpg",
    description:
      "Aromatic pan-seared spiced medallions paired with warm saffron ulte-tawe bites and pomegranate chutney.",
  },
  {
    id: "spiced-berry-tonic",
    name: "Hibiscus & Black Pepper Tonic",
    category: "Mixers & Zero-Proof",
    tag: "Zero-Proof · Demo",
    diet: "Veg",
    image: "/images/cocktail-mixers.jpg",
    description:
      "Floral hibiscus infusion balanced with cracked Tellicherry peppercorn and crisp artisanal tonic water.",
  },
  {
    id: "butter-garlic-prawns",
    name: "Burnt Garlic & Chilli Skillet Prawns",
    category: "Artisanal Mains",
    tag: "Table Share · Demo",
    diet: "Non-Veg",
    image: "/images/outdoor-patio.jpg",
    description:
      "Seared coastal prawns tossed in golden browned garlic, crushed red chilli oil, and fresh coriander stems.",
  },
];

export const GALLERY_PHOTOS = [
  {
    id: "g1",
    src: "/images/hero-rooftop.jpg",
    title: "Canopy Under The Noida Sky",
    category: "Rooftop Seating",
    aspect: "tall",
  },
  {
    id: "g2",
    src: "/images/wine-pour.jpg",
    title: "Curated BYOB Pouring Ritual",
    category: "BYOB Lounge",
    aspect: "short",
  },
  {
    id: "g3",
    src: "/images/rooftop-terrace.jpg",
    title: "Candlelit Terrace Banquettes",
    category: "Rooftop Seating",
    aspect: "tall",
  },
  {
    id: "g4",
    src: "/images/tandoor-platter.jpg",
    title: "Charcoal-Kissed Tandoor Plates",
    category: "Culinary",
    aspect: "short",
  },
  {
    id: "g5",
    src: "/images/live-music.jpg",
    title: "Unplugged Acoustic Evenings",
    category: "Live Music",
    aspect: "tall",
  },
  {
    id: "g6",
    src: "/images/outdoor-patio.jpg",
    title: "Open-Air Courtyard Tables",
    category: "Outdoor Seating",
    aspect: "short",
  },
  {
    id: "g7",
    src: "/images/cocktail-mixers.jpg",
    title: "Artisanal Chilled Mixers",
    category: "Bar Craft",
    aspect: "tall",
  },
  {
    id: "g8",
    src: "/images/gourmet-bites.jpg",
    title: "Late-Evening Shareable Tapas",
    category: "Culinary",
    aspect: "short",
  },
];

// Illustrative review perspectives grounded in the real 4.1/5 (899 reviews) reputation.
export const GUEST_PERSPECTIVES = [
  {
    id: "r1",
    quote:
      "The rooftop glow after sunset feels miles away from city rush — warm lights, unhurried pours, and acoustic guitars.",
    author: "Aarav M.",
    context: "Illustrative Guest Perspective · Rooftop Seating",
    rating: 5,
  },
  {
    id: "r2",
    quote:
      "Bringing our favorite vintage and pairing it with smoky charcoal platters in Sector 101 has become our Friday ritual.",
    author: "Neha & Kabir S.",
    context: "Illustrative Guest Perspective · BYOB Experience",
    rating: 4,
  },
  {
    id: "r3",
    quote:
      "Great value for the ₹800–2,000 range — attentive service, crisp mixers, and live music that sets the mood just right.",
    author: "Rohan V.",
    context: "Illustrative Guest Perspective · Live Music Night",
    rating: 5,
  },
  {
    id: "r4",
    quote:
      "Outdoor seating hits the sweet spot between lively energy and intimate table conversations under warm amber lanterns.",
    author: "Simran K.",
    context: "Illustrative Guest Perspective · Outdoor Lounge",
    rating: 4,
  },
];
