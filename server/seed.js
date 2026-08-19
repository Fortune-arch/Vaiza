import { listings } from "../src/data/listings.js";
import { AGENT_OFFERS } from "../src/data/agentOffers.js";

const IMG = {
  flat2: "https://images.unsplash.com/photo-1560518341226-4cc34cd9e235?auto=format&fit=crop&w=900&q=80",
  flat1: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80",
  duplex: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
  bungalow: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
  studio: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
  shop: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80",
  terrace: "https://images.unsplash.com/photo-1600607688946-ce5a6ca6e6ef?auto=format&fit=crop&w=900&q=80",
  apartment: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80",
};

const isoDaysFromNow = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
};

const seedAgent = () => {
  const today = isoDaysFromNow(0);
  const tomorrow = isoDaysFromNow(1);
  return {
    properties: [
      {
        id: "al-1",
        title: "Modern 2 Bedroom Flat",
        propertyType: "1-2 bed",
        price: 100000,
        rentLabel: "₦1,200,000/year",
        landlordName: "Mrs. Obi",
        inspectionFee: 2000,
        city: "Aba",
        area: "GRA",
        address: "GRA, Aba, Abia State, Nigeria",
        photos: [
          "https://images.unsplash.com/photo-1560518341226-4cc34cd9e235?auto=format&fit=crop&w=900&q=80",
        ],
        description: "Bright, spacious 2-bedroom flat in a quiet GRA estate.",
        status: "attached",
      },
      {
        id: "al-2",
        title: "Single Room Self-Contain",
        propertyType: "Single room",
        price: 80000,
        rentLabel: "₦960,000/year",
        landlordName: "Chief Ibe",
        inspectionFee: 1000,
        city: "Aba",
        area: "Zion Avenue",
        address: "Zion Avenue, Aba, Abia State, Nigeria",
        photos: [],
        description: "",
        status: "pending",
      },
    ],
    appointments: [
      {
        id: "appt-1",
        listingId: "1",
        tenantName: "Aisha Umar",
        tenantPhoto:
          "https://images.unsplash.com/photo-1599566150163-f6640874b038?w=100&h=100&fit=crop",
        date: today,
        time: "9:00 AM",
        status: "confirmed",
        fee: 5000,
      },
      {
        id: "appt-2",
        listingId: "2",
        tenantName: "Chidi Duru",
        tenantPhoto:
          "https://images.unsplash.com/photo-1606777811885-2eed1b96b1b5?w=100&h=100&fit=crop",
        date: today,
        time: "2:00 PM",
        status: "confirmed",
        fee: 5000,
      },
      {
        id: "appt-3",
        listingId: "3",
        tenantName: "Ngozi Bello",
        tenantPhoto:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
        date: tomorrow,
        time: "10:00 AM",
        status: "confirmed",
        fee: 5000,
      },
    ],
    requests: [
      {
        id: "req-1",
        tenantName: "Ada Mba",
        tenantPhoto:
          "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&h=100&fit=crop",
        listingId: "4",
        requestedDate: today,
        requestedTime: "3:00 PM",
        status: "pending",
        deadline: Date.now() + 2 * 60 * 60 * 1000,
      },
      {
        id: "req-2",
        tenantName: "Kelechi Obi",
        tenantPhoto:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
        listingId: "6",
        requestedDate: tomorrow,
        requestedTime: "10:00 AM",
        status: "pending",
        deadline: Date.now() + 6 * 60 * 60 * 1000,
      },
    ],
    reviews: [
      {
        id: "rev-1",
        tenantName: "Aisha U.",
        rating: 5,
        text: "Very professional and responsive. The inspection was well-organized.",
        date: "Feb 3, 2026",
        flagged: false,
      },
      {
        id: "rev-2",
        tenantName: "Chidi D.",
        rating: 4,
        text: "Great agent. Made the rental process smooth and transparent.",
        date: "Jan 28, 2026",
        flagged: false,
      },
    ],
    transactions: [
      { id: "tx-1", label: "Inspection fee payout — 2-Bedroom GRA", amount: 2000, date: "Feb 1, 2026" },
      { id: "tx-2", label: "Inspection fee payout — Single room", amount: 1000, date: "Jan 15, 2026" },
      { id: "tx-3", label: "Inspection fee payout — 3-Bedroom", amount: 3000, date: "Jan 5, 2026" },
    ],
    availability: {
      monday: { open: "09:00", close: "17:00", enabled: true },
      tuesday: { open: "09:00", close: "17:00", enabled: true },
      wednesday: { open: "09:00", close: "17:00", enabled: true },
      thursday: { open: "09:00", close: "17:00", enabled: true },
      friday: { open: "09:00", close: "17:00", enabled: true },
      saturday: { open: "10:00", close: "14:00", enabled: true },
      sunday: { open: "", close: "", enabled: false },
    },
    appeals: [],
    rating: 4.8,
  };
};

const seedLandlord = () => ({
  profile: {
    name: "Chinedu Okafor",
    businessName: "Okafor Properties",
    phone: "0803 456 7890",
    email: "chinedu@okaforproperties.com",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  properties: [
    {
      id: "lp-1",
      title: "Modern 2 Bedroom Flat",
      location: "GRA, Aba",
      address: "GRA, Aba, Abia State",
      status: "listed",
      rent: "₦1,200,000/year",
      monthlyRent: 100000,
      agent: "Daniel Okoro",
      agentPhoto:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      image: IMG.flat2,
    },
    {
      id: "lp-2",
      title: "Spacious 1 Bedroom Apartment",
      location: "Osisioma, Aba",
      address: "Osisioma, Aba, Abia State",
      status: "listed",
      rent: "₦800,000/year",
      monthlyRent: 67000,
      agent: "Daniel Okoro",
      agentPhoto:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      image: IMG.flat1,
    },
    {
      id: "lp-3",
      title: "Executive 3 Bedroom Duplex",
      location: "Ogbor Hill, Aba",
      address: "Ogbor Hill, Aba, Abia State",
      status: "unlisted",
      rent: "₦2,500,000/year",
      monthlyRent: 208000,
      agent: "Chisom Nwosu",
      agentPhoto:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
      image: IMG.duplex,
    },
    {
      id: "lp-4",
      title: "GRA 3 Bedroom Bungalow",
      location: "GRA, Umuahia",
      address: "GRA, Umuahia, Abia State",
      status: "listed",
      rent: "₦1,800,000/year",
      monthlyRent: 150000,
      agent: "Chisom Nwosu",
      agentPhoto:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
      image: IMG.bungalow,
    },
    {
      id: "lp-5",
      title: "Umuahia Road Studio Apartment",
      location: "Umuahia Road, Aba",
      address: "Umuahia Road, Aba, Abia State",
      status: "listed",
      rent: "₦1,440,000/year",
      monthlyRent: 120000,
      agent: "Daniel Okoro",
      agentPhoto:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      image: IMG.studio,
    },
    {
      id: "lp-6",
      title: "Ariaria Commercial Shop",
      location: "Ariaria, Aba",
      address: "Ariaria International Market, Aba, Abia State",
      status: "unlisted",
      rent: "₦2,640,000/year",
      monthlyRent: 220000,
      agent: "Daniel Okoro",
      agentPhoto:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      image: IMG.shop,
    },
    {
      id: "lp-7",
      title: "Independence Layout Terrace",
      location: "Independence Layout, Enugu",
      address: "Independence Layout, Enugu, Enugu State",
      status: "listed",
      rent: "₦3,120,000/year",
      monthlyRent: 260000,
      agent: "Chisom Nwosu",
      agentPhoto:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
      image: IMG.terrace,
    },
    {
      id: "lp-8",
      title: "Lekki 1 Bedroom Apartment",
      location: "Lekki Phase 1, Lagos",
      address: "Lekki Phase 1, Lagos, Lagos State",
      status: "unlisted",
      rent: "₦3,000,000/year",
      monthlyRent: 250000,
      agent: "Daniel Okoro",
      agentPhoto:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      image: IMG.apartment,
    },
  ],
  agents: [
    {
      id: "ag-1",
      name: "Daniel Okoro",
      photo:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      verified: true,
      properties: 8,
      rating: 4.8,
    },
    {
      id: "ag-2",
      name: "Chisom Nwosu",
      photo:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
      verified: true,
      properties: 3,
      rating: 4.9,
    },
  ],
  selfAgent: null,
  activities: [
    { id: "act-1", text: "Modern 2 Bedroom Flat is now listed for rent", time: "10 mins ago" },
    { id: "act-2", text: "Daniel Okoro updated a property listing", time: "2 hours ago" },
    { id: "act-4", text: "Ariaria Commercial Shop was unlisted", time: "Yesterday" },
    { id: "act-5", text: "Chisom Nwosu requested access to your new listing", time: "2 days ago" },
  ],
  attention: [
    { id: "atn-1", text: "3 properties are not currently listed", tone: "warning" },
    { id: "atn-3", text: "Executive 3 Bedroom Duplex has no agent assigned", tone: "warning" },
  ],
});

export const createSeed = () => ({
  users: [],
  sessions: {},
  saved: {},
  bookings: {},
  listings: listings.map((l) => ({ ...l })),
  agentOffers: AGENT_OFFERS.map((o) => ({ ...o })),
  agent: seedAgent(),
  landlord: seedLandlord(),
});
