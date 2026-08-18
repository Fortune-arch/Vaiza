import { feeCeiling, MAX_INSPECTION_FEE } from "../utils/fees.js";
import { api } from "../api.js";

const fmt = (n) =>
  "₦" + Number(n).toLocaleString("en-NG");

export const cities = ["All", "Aba", "Umuahia", "Enugu", "Port Harcourt", "Lagos"];

export const propertyTypes = ["All", "Single room", "Studio", "1-2 bed", "3+ bed", "Duplex", "Commercial"];

export const priceRanges = [
  { label: "Any price", min: 0, max: Infinity },
  { label: "Below ₦100k", min: 0, max: 100000 },
  { label: "₦100k – ₦250k", min: 100000, max: 250000 },
  { label: "₦250k – ₦500k", min: 250000, max: 500000 },
  { label: "Above ₦500k", min: 500000, max: Infinity },
];

export const INSPECTION_FEE = MAX_INSPECTION_FEE;

const WALKTHROUGH = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4";

export const listings = [
  {
    id: "1",
    title: "Modern 2 Bedroom Flat",
    propertyType: "1-2 bed",
    beds: 2,
    baths: 2,
    size: 1100,
    price: 100000,
    rentLabel: "₦1,200,000/year",
    inspectionFee: feeCeiling("1-2 bed"),
    location: "GRA, Aba",
    city: "Aba",
    area: "GRA",
    address: "GRA, Aba, Abia State, Nigeria",
    lat: 5.1011,
    lng: 7.352,
    agentName: "Daniel Okoro",
    agentPhoto:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
    agentRating: 4.8,
    agentVerified: true,
    reviews: 23,
    image: "/Image%20Folder/1c6c19e7eabc98d530bb04eb1f012a80.jpg",
    gallery: [
      "/Image%20Folder/1c6c19e7eabc98d530bb04eb1f012a80.jpg",
      "/Image%20Folder/c2ca1ba7ddca28cc49eaff30df9c004d.jpg",
      "/Image%20Folder/ca6094a9712079221cf188e06b2928a2.jpg",
      "/Image%20Folder/dcb11b5babfd2738567d657715a3dd8c.jpg",
      "/Image%20Folder/e61d5350d770e5be9b0259299425145d.jpg",
    ],
    videoUrl: WALKTHROUGH,
    featured: true,
    status: "live",
    amenities: ["Water", "Security", "Parking", "Compound", "Prepaid meter"],
    description:
      "A bright and spacious 2-bedroom apartment in a quiet, secure GRA estate. Features a generous living room, fitted kitchen, and cross-ventilation. Walking distance to markets, schools, and the expressway.",
  },
  {
    id: "2",
    title: "Single Room Self-Contain",
    propertyType: "Single room",
    beds: 1,
    baths: 1,
    size: 320,
    price: 80000,
    rentLabel: "₦960,000/year",
    inspectionFee: feeCeiling("Single room"),
    location: "Zion Avenue, Aba",
    city: "Aba",
    area: "Zion Avenue",
    address: "Zion Avenue, Aba, Abia State, Nigeria",
    lat: 5.0903,
    lng: 7.3425,
    agentName: "Ada Nnamdi",
    agentPhoto:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    agentRating: 4.5,
    agentVerified: true,
    reviews: 41,
    image: "/Image%20Folder/Property%202/9f4758fae5105457f49c4abedafc3f0e.jpg",
    gallery: [
      "/Image%20Folder/Property%202/9f4758fae5105457f49c4abedafc3f0e.jpg",
      "/Image%20Folder/Property%202/b39b281e79fb4d0adf7e0b3c98beaa36.jpg",
      "/Image%20Folder/Property%202/caa4e6da9d0b9c3477700d7f2ff90320.jpg",
    ],
    videoUrl: "",
    featured: false,
    status: "live",
    amenities: ["Water", "Toilet", "Bath", "Neat compound"],
    description:
      "Neat and affordable single room self-contain with private toilet and bath. Great for students and young professionals. Safe, gated compound with steady water supply.",
  },
  {
    id: "3",
    title: "Luxury 3-Bedroom",
    propertyType: "3+ bed",
    beds: 3,
    baths: 4,
    size: 1850,
    price: 450000,
    rentLabel: "₦5,400,000/year",
    inspectionFee: feeCeiling("3+ bed"),
    location: "Internal Road, Aba",
    city: "Aba",
    area: "Internal Road",
    address: "Internal Road, Aba, Abia State, Nigeria",
    lat: 5.1167,
    lng: 7.3717,
    agentName: "Emeka Sunday",
    agentPhoto:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    agentRating: 4.9,
    agentVerified: true,
    reviews: 17,
    image: "/Image%20Folder/Property%203/1337d429af5c3086c246380682d14549.jpg",
    gallery: [
      "/Image%20Folder/Property%203/1337d429af5c3086c246380682d14549.jpg",
      "/Image%20Folder/Property%203/2867c42dc7eaa8854d95de1c5463df23.jpg",
      "/Image%20Folder/Property%203/388a19ad9f7f80ce00ed8ea9181a2349.jpg",
      "/Image%20Folder/Property%203/6d77fbfd7d01f04f1b6c687ad7859622.jpg",
      "/Image%20Folder/Property%203/70fa9cf6b607b3e31af0e6bf8a3ebfb9.jpg",
      "/Image%20Folder/Property%203/d4da9dbe8781c20f8ab2fd673ae4a2a1.jpg",
    ],
    videoUrl: WALKTHROUGH,
    featured: true,
    status: "live",
    amenities: ["Dedicated meter", "CCTV", "Boys quarter", "Borehole", "Parking", "Solar-ready"],
    description:
      "Stunning 3-bedroom terrace in an upscale neighborhood. Spacious rooms en-suite, modern kitchen with built-in cabinets, and a beautiful living area. Perfect for families who value comfort and security.",
  },
  {
    id: "4",
    title: "Ogbor Hill Studio Apartment",
    propertyType: "Studio",
    beds: 1,
    baths: 1,
    size: 480,
    price: 120000,
    rentLabel: "₦1,440,000/year",
    inspectionFee: feeCeiling("Studio"),
    location: "Ogbor Hill, Aba",
    city: "Aba",
    area: "Ogbor Hill",
    address: "Ogbor Hill, Aba, Abia State, Nigeria",
    lat: 5.1129,
    lng: 7.3714,
    agentName: "Kelechi Ajaero",
    agentPhoto:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    agentRating: 4.4,
    agentVerified: false,
    reviews: 9,
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    ],
    videoUrl: "",
    featured: false,
    status: "live",
    amenities: ["Water", "Security", "Prepaid meter"],
    description:
      "Compact and stylish studio apartment on Ogbor Hill. Ideal for single occupancy or couples. Newly painted with good lighting and ventilation.",
  },
  {
    id: "5",
    title: "World Bank Housing 4-Bedroom",
    propertyType: "3+ bed",
    beds: 4,
    baths: 4,
    size: 2400,
    price: 600000,
    rentLabel: "₦7,200,000/year",
    inspectionFee: feeCeiling("3+ bed"),
    location: "World Bank Housing Estate, Umuahia",
    city: "Umuahia",
    area: "World Bank Housing",
    address: "World Bank Housing Estate, Umuahia, Abia State, Nigeria",
    lat: 5.5285,
    lng: 7.5057,
    agentName: "Ngozi Bello",
    agentPhoto:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
    agentRating: 4.7,
    agentVerified: true,
    reviews: 31,
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    ],
    videoUrl: WALKTHROUGH,
    featured: true,
    status: "live",
    amenities: ["Borehole", "CCTV", "Boys quarter", "Fenced", "Parking", "Generator house"],
    description:
      "Beautifully finished 4-bedroom duplex in the prestigious World Bank Housing Estate. Large compound, paved parking, and modern finishing throughout.",
  },
  {
    id: "6",
    title: "Umuahia Road 2-Bedroom Flat",
    propertyType: "1-2 bed",
    beds: 2,
    baths: 2,
    size: 980,
    price: 180000,
    rentLabel: "₦2,160,000/year",
    inspectionFee: feeCeiling("1-2 bed"),
    location: "Umuahia Road, Aba",
    city: "Aba",
    area: "Umuahia Road",
    address: "Umuahia Road, Aba, Abia State, Nigeria",
    lat: 5.1225,
    lng: 7.384,
    agentName: "Ify Emeka",
    agentPhoto:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    agentRating: 4.6,
    agentVerified: true,
    reviews: 12,
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    ],
    videoUrl: "",
    featured: false,
    status: "live",
    amenities: ["Water", "Security", "Parking"],
    description:
      "Well-maintained 2-bedroom flat along Umuahia Road. Good road access and close to banks, restaurants, and shopping. Comes with a clean, tiled interior.",
  },
  {
    id: "7",
    title: "Independence Layout Duplex",
    propertyType: "Duplex",
    beds: 5,
    baths: 5,
    size: 3100,
    price: 850000,
    rentLabel: "₦10,200,000/year",
    inspectionFee: feeCeiling("Duplex"),
    location: "Independence Layout, Enugu",
    city: "Enugu",
    area: "Independence Layout",
    address: "Independence Layout, Enugu, Enugu State, Nigeria",
    lat: 6.4475,
    lng: 7.4905,
    agentName: "Tony Madu",
    agentPhoto:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    agentRating: 4.9,
    agentVerified: true,
    reviews: 44,
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    ],
    videoUrl: WALKTHROUGH,
    featured: true,
    status: "live",
    amenities: ["Boys quarter", "CCTV", "Swimming pool", "Solar", "Parking", "Garden"],
    description:
      "An executive 5-bedroom duplex with a private compound, lush garden, and premium finishes. Designed for families who want space, privacy, and prestige.",
  },
  {
    id: "8",
    title: "GRA 3-Bedroom Bungalow",
    propertyType: "3+ bed",
    beds: 3,
    baths: 3,
    size: 1500,
    price: 320000,
    rentLabel: "₦3,840,000/year",
    inspectionFee: feeCeiling("3+ bed"),
    location: "GRA, Port Harcourt",
    city: "Port Harcourt",
    area: "GRA",
    address: "GRA, Port Harcourt, Rivers State, Nigeria",
    lat: 4.8275,
    lng: 7.011,
    agentName: "Blessing Kalu",
    agentPhoto:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    agentRating: 4.7,
    agentVerified: true,
    reviews: 26,
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80",
    ],
    videoUrl: "",
    featured: false,
    status: "live",
    amenities: ["Borehole", "Security", "Parking", "Fenced"],
    description:
      "Comfortable 3-bedroom bungalow in a serene GRA neighborhood. Tiled throughout, with a spacious sitting room and well-kept compound.",
  },
  {
    id: "9",
    title: "Lekki Phase 1 Mini Flat",
    propertyType: "1-2 bed",
    beds: 2,
    baths: 2,
    size: 900,
    price: 500000,
    rentLabel: "₦6,000,000/year",
    inspectionFee: feeCeiling("1-2 bed"),
    location: "Lekki Phase 1, Lagos",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Lekki Phase 1, Lagos, Lagos State, Nigeria",
    lat: 6.4478,
    lng: 3.4723,
    agentName: "Femi Ade",
    agentPhoto:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    agentRating: 4.8,
    agentVerified: true,
    reviews: 58,
    image:
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    ],
    videoUrl: WALKTHROUGH,
    featured: true,
    status: "live",
    amenities: ["24/7 security", "Power backup", "Water", "Elevator", "Parking"],
    description:
      "Modern 2-bedroom mini flat in a serviced building in Lekki Phase 1. Enjoy 24/7 power, treated water, and a secure, well-managed environment.",
  },
  {
    id: "10",
    title: "Ariaria Commercial Shop",
    propertyType: "Commercial",
    beds: 0,
    baths: 1,
    size: 750,
    price: 220000,
    rentLabel: "₦2,640,000/year",
    inspectionFee: feeCeiling("Commercial"),
    location: "Ariaria International Market, Aba",
    city: "Aba",
    area: "Ariaria",
    address: "Ariaria International Market, Aba, Abia State, Nigeria",
    lat: 5.0933,
    lng: 7.3756,
    agentName: "Uche Obi",
    agentPhoto:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    agentRating: 4.3,
    agentVerified: false,
    reviews: 7,
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80",
    ],
    videoUrl: "",
    featured: false,
    status: "live",
    amenities: ["Market traffic", "Storage", "Security"],
    description:
      "Prime retail space at the heart of Ariaria International Market. High foot traffic, secure, and perfect for a growing business.",
  },
  {
    id: "11",
    title: "Ohanku Road Self-Contain",
    propertyType: "Single room",
    beds: 1,
    baths: 1,
    size: 300,
    price: 95000,
    rentLabel: "₦1,140,000/year",
    inspectionFee: feeCeiling("Single room"),
    location: "Ohanku Road, Aba",
    city: "Aba",
    area: "Ohanku Road",
    address: "Ohanku Road, Aba, Abia State, Nigeria",
    lat: 5.1267,
    lng: 7.3625,
    agentName: "Amara Duru",
    agentPhoto:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=200&q=80",
    agentRating: 4.5,
    agentVerified: true,
    reviews: 19,
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    ],
    videoUrl: "",
    featured: false,
    status: "live",
    amenities: ["Water", "Neat compound", "Security"],
    description:
      "Affordable self-contain on Ohanku Road with personal toilet and bath. Ideal for singles, with easy access to the city center.",
  },
  {
    id: "12",
    title: "Ama Hausa Modern Bungalow",
    propertyType: "3+ bed",
    beds: 3,
    baths: 2,
    size: 1300,
    price: 260000,
    rentLabel: "₦3,120,000/year",
    inspectionFee: feeCeiling("3+ bed"),
    location: "Ama Hausa, Aba",
    city: "Aba",
    area: "Ama Hausa",
    address: "Ama Hausa, Aba, Abia State, Nigeria",
    lat: 5.1065,
    lng: 7.3653,
    agentName: "David Ike",
    agentPhoto:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    agentRating: 4.6,
    agentVerified: true,
    reviews: 14,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80",
    ],
    videoUrl: "",
    featured: false,
    status: "live",
    amenities: ["Borehole", "Parking", "Fenced", "Security"],
    description:
      "Charming 3-bedroom bungalow in a growing neighborhood. Good finishing, ample parking, and a family-friendly environment.",
  },
];

export const formatPrice = fmt;
export const formatYearly = (n) => fmt(Number(n) * 12) + "/year";
export const getListing = (id) => listings.find((l) => l.id === id);

export const loadListings = async () => {
  try {
    const data = await api("/listings");
    if (Array.isArray(data)) {
      listings.length = 0;
      listings.push(...data);
    }
  } catch {
    /* keep bundled fallback if server is unreachable */
  }
  return listings;
};
