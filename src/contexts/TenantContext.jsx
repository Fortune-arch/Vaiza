import { createContext, useContext, useEffect, useState } from "react";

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

  const savedIds = data.saved;
  const isSaved = (id) => savedIds.includes(id);
  const toggleSave = (id) =>
    setData((d) => ({
      ...d,
      saved: d.saved.includes(id)
        ? d.saved.filter((x) => x !== id)
        : [...d.saved, id],
    }));
  const removeSaved = (id) =>
    setData((d) => ({ ...d, saved: d.saved.filter((x) => x !== id) }));

  const bookings = data.bookings;
  const getBooking = (id) => bookings.find((b) => b.id === id);
  const createBooking = (booking) =>
    setData((d) => ({ ...d, bookings: [booking, ...d.bookings] }));
  const updateBooking = (id, patch) =>
    setData((d) => ({
      ...d,
      bookings: d.bookings.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    }));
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
