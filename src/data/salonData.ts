export interface ServiceItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  category: "hair-beard" | "facial-skin" | "spa-relax";
  popular?: boolean;
}

export interface ComboPackage {
  id: string;
  name: string;
  includes: string[];
  regularPrice: number;
  saveAmount: number;
  price: number;
  featured?: boolean;
}

export interface AdditionalService {
  id: string;
  name: string;
  price: number;
}

export const SALON_INFO = {
  name: "NK Gents Salon",
  handle: "@nkgentssalon",
  instagramUrl: "https://www.instagram.com/nkgentssalon/",
  tagline: "Style · Groom · Relax · Recharge",
  heroHeadline: "Fresh Cuts. Sharp Looks.",
  heroSubheadline: "Complete Men's Grooming Under One Roof",
  motto: "Your Style, Our Passion",
  phoneDisplay: "+971 54 403 77 27",
  phoneHref: "tel:+971544037727",
  whatsappNumber: "971544037727",
  address: {
    building: "Al Khazna Centre",
    shop: "Shop #13A",
    landmark: "Near Karama Park, Landmark Zain Restaurant Building",
    area: "Al Karama, Dubai",
    country: "United Arab Emirates",
    full: "Al Khazna Centre, Shop #13A, Near Karama Park, Landmark Zain Restaurant Building, Al Karama, Dubai, UAE",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Al+Khazna+Centre+Al+Karama+Dubai",
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: "hair-cut",
    name: "Hair Cut",
    subtitle: "Trendy & Classic Styles",
    price: 15,
    category: "hair-beard",
    popular: true,
  },
  {
    id: "hair-cut-shave",
    name: "Hair Cut + Shave / Beard Trim",
    subtitle: "Complete Grooming",
    price: 20,
    category: "hair-beard",
    popular: true,
  },
  {
    id: "shave-beard-trim",
    name: "Shave / Beard Trim",
    subtitle: "Clean & Sharp Look",
    price: 10,
    category: "hair-beard",
  },
  {
    id: "head-massage",
    name: "Head Massage",
    subtitle: "Relax & Rejuvenate",
    price: 15,
    category: "spa-relax",
  },
  {
    id: "hair-coloring",
    name: "Hair Coloring",
    subtitle: "Refresh Your Look",
    price: 20,
    category: "hair-beard",
  },
  {
    id: "beard-coloring",
    name: "Beard Coloring",
    subtitle: "Natural & Defined Look",
    price: 15,
    category: "hair-beard",
  },
  {
    id: "hair-beard-coloring",
    name: "Hair & Beard Coloring",
    subtitle: "Complete Transformation",
    price: 30,
    category: "hair-beard",
  },
  {
    id: "face-clean-up",
    name: "Face Clean Up",
    subtitle: "Quick Refresh",
    price: 10,
    category: "facial-skin",
  },
  {
    id: "normal-facial",
    name: "Normal Facial",
    subtitle: "Deep Clean & Rejuvenate",
    price: 20,
    category: "facial-skin",
  },
  {
    id: "premium-facial",
    name: "Premium Facial",
    subtitle: "Advanced Care & Radiance",
    price: 30,
    category: "facial-skin",
    popular: true,
  },
  {
    id: "deluxe-premium-facial",
    name: "Deluxe Premium Facial",
    subtitle: "Enhanced Care & Brightening",
    price: 40,
    category: "facial-skin",
  },
  {
    id: "hair-spa",
    name: "Hair Spa",
    subtitle: "Nourish, Strengthen & Shine",
    price: 40,
    category: "spa-relax",
    popular: true,
  },
  {
    id: "de-tan-face",
    name: "De-Tan (Face)",
    subtitle: "Remove Tan & Brighten Skin",
    price: 25,
    category: "facial-skin",
  },
];

export const COMBO_PACKAGES: ComboPackage[] = [
  {
    id: "fresh-look-combo",
    name: "Fresh Look Combo",
    includes: ["Hair Cut", "Head Massage"],
    regularPrice: 30,
    saveAmount: 5,
    price: 25,
  },
  {
    id: "simple-groom-combo",
    name: "Simple Groom Combo",
    includes: ["Hair Cut", "Beard Trim"],
    regularPrice: 25,
    saveAmount: 5,
    price: 20,
  },
  {
    id: "classic-groom-combo",
    name: "Classic Groom Combo",
    includes: ["Hair Cut", "Beard Trim", "Head Massage"],
    regularPrice: 40,
    saveAmount: 5,
    price: 35,
    featured: true,
  },
  {
    id: "face-refresh-combo",
    name: "Face Refresh Combo",
    includes: ["Face Clean Up", "De-Tan (Face)"],
    regularPrice: 35,
    saveAmount: 5,
    price: 30,
  },
  {
    id: "style-color-combo",
    name: "Style & Color Combo",
    includes: ["Hair Cut", "Hair Coloring"],
    regularPrice: 35,
    saveAmount: 5,
    price: 30,
  },
  {
    id: "executive-groom-combo",
    name: "Executive Groom Combo",
    includes: ["Hair Cut", "Beard Trim", "Normal Facial"],
    regularPrice: 45,
    saveAmount: 5,
    price: 40,
  },
  {
    id: "premium-groom-combo",
    name: "Premium Groom Combo",
    includes: ["Hair Cut", "Beard Trim", "Premium Facial"],
    regularPrice: 55,
    saveAmount: 10,
    price: 45,
  },
  {
    id: "hair-spa-refresh-combo",
    name: "Hair Spa Refresh Combo",
    includes: ["Hair Cut", "Hair Spa"],
    regularPrice: 55,
    saveAmount: 10,
    price: 45,
  },
  {
    id: "royal-grooming-combo",
    name: "Royal Grooming Combo",
    includes: ["Hair Cut", "Beard Trim", "Head Massage", "Premium Facial"],
    regularPrice: 70,
    saveAmount: 10,
    price: 60,
    featured: true,
  },
];

export const ADDITIONAL_SERVICES: AdditionalService[] = [
  { id: "hair-wash-shampoo", name: "Hair Wash & Shampoo", price: 10 },
  { id: "hair-styling-blow-dry", name: "Hair Styling / Blow Dry", price: 10 },
  { id: "hair-cut-wash", name: "Hair Cut + Hair Wash", price: 20 },
  { id: "beard-shaping-styling", name: "Beard Shaping & Styling", price: 15 },
  { id: "face-scrub-steam", name: "Face Scrub & Steam", price: 20 },
  {
    id: "blackhead-removal-cleanup",
    name: "Black Head Removal & Face Clean Up",
    price: 20,
  },
];
