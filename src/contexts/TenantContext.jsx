import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api";

const TenantContext = createContext();

const STORAGE_KEY = "vaiza-tenant-data";

const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return {
      saved: Array.isArray(parsed?.saved) ? parsed.saved : [],
      bookings: Array.isArray(parsed?.bookings) ? parsed.bookings : [],
    };
  } catch {
    return { saved: [], bookings: [] };
  }
};

export const TenantProvider = ({ children }) => {
  const [data, setData] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* ignore quota errors */
    }
  }, [data]);

  useEffect(() => {
    api("/tenant")
      .then((server) => setData({ saved: server.saved, bookings: server.bookings }))
      .catch(() => {
        /* keep local cache if server unreachable */
      });
  }, []);

  const savedIds = data.saved;
  const isSaved = (id) => savedIds.includes(id);
  const toggleSave = (id) => {
    const saving = !savedIds.includes(id);
    setData((d) => ({
      ...d,
      saved: saving ? [...d.saved, id] : d.saved.filter((x) => x !== id),
    }));
    const method = saving ? "POST" : "DELETE";
    api(`/tenant/saved/${id}`, { method }).catch(() => {});
  };
  const removeSaved = (id) => {
    setData((d) => ({ ...d, saved: d.saved.filter((x) => x !== id) }));
    api(`/tenant/saved/${id}`, { method: "DELETE" }).catch(() => {});
  };

  const bookings = data.bookings;
  const getBooking = (id) => bookings.find((b) => b.id === id);
  const createBooking = (booking) => {
    setData((d) => ({ ...d, bookings: [booking, ...d.bookings] }));
    api("/tenant/bookings", { method: "POST", body: { booking } }).catch(() => {});
  };
  const updateBooking = (id, patch) => {
    setData((d) => ({
      ...d,
      bookings: d.bookings.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    }));
    api(`/tenant/bookings/${id}`, { method: "PATCH", body: patch }).catch(() => {});
  };
  const setBookingStatus = (id, status) => updateBooking(id, { status });

  return (
    <TenantContext.Provider
      value={{
        savedIds,
        isSaved,
        toggleSave,
        removeSaved,
        bookings,
        getBooking,
        createBooking,
        updateBooking,
        setBookingStatus,
      }}
    >
      {children}
    </TenantContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTenant = () => useContext(TenantContext);
export default TenantContext;