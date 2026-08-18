import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api";

const AgentContext = createContext();

const STORAGE_KEY = "vaiza-agent-data";

const isoDaysFromNow = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
};

const seed = () => {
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

const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw);
    const valid =
      Array.isArray(parsed.properties) &&
      Array.isArray(parsed.appointments) &&
      Array.isArray(parsed.requests) &&
      Array.isArray(parsed.reviews) &&
      Array.isArray(parsed.transactions) &&
      parsed.availability &&
      parsed.rating !== undefined;
    return valid ? parsed : seed();
  } catch {
    return seed();
  }
};

export const AgentProvider = ({ children }) => {
  const [data, setData] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* ignore quota errors */
    }
  }, [data]);

  useEffect(() => {
    api("/agent")
      .then((server) => setData(server))
      .catch(() => {
        /* keep local cache if server unreachable */
      });
  }, []);

  const properties = data.properties;
  const getProperty = (id) => properties.find((p) => p.id === id);
  const attachProperty = (property) => {
    setData((d) => ({ ...d, properties: [property, ...d.properties] }));
    api("/agent/properties", { method: "POST", body: property }).catch(() => {});
  };
  const updateProperty = (id, patch) => {
    setData((d) => ({
      ...d,
      properties: d.properties.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
    api(`/agent/properties/${id}`, { method: "PATCH", body: patch }).catch(() => {});
  };

  const appointments = data.appointments;
  const getAppointment = (id) => appointments.find((a) => a.id === id);
  const createAppointment = (appt) => {
    setData((d) => ({ ...d, appointments: [appt, ...d.appointments] }));
    api("/agent/appointments", { method: "POST", body: appt }).catch(() => {});
  };
  const updateAppointment = (id, patch) => {
    setData((d) => ({
      ...d,
      appointments: d.appointments.map((a) =>
        a.id === id ? { ...a, ...patch } : a
      ),
    }));
    api(`/agent/appointments/${id}`, { method: "PATCH", body: patch }).catch(() => {});
  };
  const setAppointmentStatus = (id, status) => updateAppointment(id, { status });

  const requests = data.requests;
  const getRequest = (id) => requests.find((r) => r.id === id);
  const respondToRequest = (id, response) => {
    setData((d) => ({
      ...d,
      requests: d.requests.map((r) =>
        r.id === id ? { ...r, ...response, status: response.status } : r
      ),
    }));
    api(`/agent/requests/${id}/respond`, { method: "POST", body: response }).catch(() => {});
  };

  const reviews = data.reviews;
  const flagReview = (id) => {
    setData((d) => ({
      ...d,
      reviews: d.reviews.map((r) =>
        r.id === id ? { ...r, flagged: !r.flagged } : r
      ),
    }));
    api(`/agent/reviews/${id}/flag`, { method: "POST" }).catch(() => {});
  };

  const transactions = data.transactions;
  const addTransaction = (tx) => {
    setData((d) => ({ ...d, transactions: [tx, ...d.transactions] }));
    api("/agent/transactions", { method: "POST", body: tx }).catch(() => {});
  };

  const availability = data.availability;
  const saveAvailability = (availability) => {
    setData((d) => ({ ...d, availability }));
    api("/agent/availability", { method: "PUT", body: availability }).catch(() => {});
  };

  const appeals = data.appeals;
  const fileAppeal = (appeal) => {
    setData((d) => ({ ...d, appeals: [appeal, ...d.appeals] }));
    api("/agent/appeals", { method: "POST", body: appeal }).catch(() => {});
  };

  return (
    <AgentContext.Provider
      value={{
        properties,
        getProperty,
        attachProperty,
        updateProperty,
        appointments,
        getAppointment,
        createAppointment,
        updateAppointment,
        setAppointmentStatus,
        requests,
        getRequest,
        respondToRequest,
        reviews,
        flagReview,
        transactions,
        addTransaction,
        availability,
        saveAvailability,
        appeals,
        fileAppeal,
        rating: data.rating,
      }}
    >
      {children}
    </AgentContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAgent = () => useContext(AgentContext);
export default AgentContext;