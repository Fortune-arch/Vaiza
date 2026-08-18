import { api } from "../api.js";

export const AGENT_OFFERS = [
  {
    id: "of-1",
    landlordName: "Mrs. Obi",
    landlordVerified: true,
    propertyType: "Single room",
    beds: 1,
    baths: 1,
    size: 320,
    area: "Zion Avenue",
    city: "Aba",
    address: "Zion Avenue, Umungasi, Aba, Abia State, Nigeria",
    rentPrice: 80000,
    rentLabel: "₦960,000/year",
    requestedAt: "Today",
    photos: [
      "https://images.unsplash.com/photo-1561931879-212f46d8fa0e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    ],
    description:
      "Self-contained single room with a private bathroom and kitchenette. Tiled floors throughout, ceiling fans, and a secure gated compound with dedicated parking.",
    amenities: ["Self-contained", "Kitchenette", "Ceiling fan", "Gated compound", "Water supply", "Parking"],
  },
  {
    id: "of-2",
    landlordName: "Chief Ibe",
    landlordVerified: true,
    propertyType: "1-2 bed",
    beds: 2,
    baths: 2,
    size: 980,
    area: "Dennis Osadebe Ave",
    city: "Aba",
    address: "Dennis Osadebe Avenue, Ogbor Hill, Aba, Abia State, Nigeria",
    rentPrice: 150000,
    rentLabel: "₦1,800,000/year",
    requestedAt: "Yesterday",
    photos: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    ],
    description:
      "Neat 2-bedroom flat on a quiet avenue. Separate dining area, fitted kitchen, air conditioners in both bedrooms, and a standby generator wired into the apartment.",
    amenities: ["Air conditioning", "Fitted kitchen", "Dining area", "Standby generator", "Gated compound", "Parking"],
  },
];

export const getAgentOffer = (id) => AGENT_OFFERS.find((o) => o.id === id);

export const loadOffers = async () => {
  try {
    const data = await api("/offers");
    if (Array.isArray(data)) {
      AGENT_OFFERS.length = 0;
      AGENT_OFFERS.push(...data);
    }
  } catch {
    /* keep bundled fallback if server is unreachable */
  }
  return AGENT_OFFERS;
};