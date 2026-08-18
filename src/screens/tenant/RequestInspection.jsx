import { useMemo, useState } from "react";
import { useParams, useNavigate, useSearchParams, Navigate, Link } from "react-router-dom";
import { getListing, formatPrice } from "../../data/listings";
import { useAuth } from "../../contexts/AuthContext";
import { useTenant } from "../../contexts/TenantContext";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const nextWeekdays = (count) => {
  const result = [];
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (result.length < count) {
    const day = d.getDay();
    if (day !== 0 && day !== 6) {
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
        d.getDate()
      ).padStart(2, "0")}`;
      result.push({
        iso,
        dayShort: DAYS[day],
        dayNum: d.getDate(),
        monthShort: MONTHS[d.getMonth()],
        dayLong: LONG[day],
        full: `${LONG[day]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`,
      });
    }
    d.setDate(d.getDate() + 1);
  }
  return result;
};

const TIME_SLOTS = [
  { time: "9:00 AM", available: true },
  { time: "10:00 AM", available: true },
  { time: "11:00 AM", available: false },
  { time: "12:00 PM", available: true },
  { time: "2:00 PM", available: true },
  { time: "3:00 PM", available: false },
  { time: "4:00 PM", available: true },
  { time: "5:00 PM", available: true },
];

const RequestInspection = () => {
  const { listingId } = useParams();
  const [searchParams] = useSearchParams();
  const editBookingId = searchParams.get("booking");
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getBooking, createBooking, updateBooking } = useTenant();

  const listing = getListing(listingId);
  const existing = editBookingId ? getBooking(editBookingId) : null;

  const [selectedDate, setSelectedDate] = useState(existing?.date || "");
  const [selectedTime, setSelectedTime] = useState(existing?.time || "");
  const [error, setError] = useState("");

  const dates = useMemo(() => nextWeekdays(5), []);

  if (!user?.nin_verified) {
    return (
      <Navigate
        to={`/tenant/verify-nin?next=${encodeURIComponent(`/tenant/request-inspection/${listingId}`)}`}
        replace
      />
    );
  }

  if (!listing) {
    return (
      <div className="text-center py-20">
        <h1 className="font-display font-bold text-2xl text-ink">Property not found</h1>
        <Link to="/" className="mt-4 inline-block btn-primary text-sm">Browse homes</Link>
      </div>
    );
  }

  const selectedDateObj = dates.find((d) => d.iso === selectedDate);

  const handleSubmit = () => {
    if (!selectedDate || !selectedTime) {
      setError("Please select a date and time for your inspection.");
      return;
    }
    setError("");

    if (existing) {
      updateBooking(existing.id, { date: selectedDate, time: selectedTime, status: "payment-required" });
      navigate(`/tenant/bookings/${existing.id}`);
      return;
    }

    // eslint-disable-next-line react-hooks/purity
    const bookingId = `bk-${Date.now()}`;
    createBooking({
      id: bookingId,
      listingId: listing.id,
      status: "requested",
      date: selectedDate,
      time: selectedTime,
      fee: listing.inspectionFee,
      paymentMethod: null,
      inspectionVerified: false,
      decision: null,
      dealConfirmed: false,
      dealAgentConfirmed: false,
      moveInSaved: false,
      reviewSubmitted: false,
    });
    navigate(`/tenant/request-success/${bookingId}`);
  };

  const summaryCard = (
    <div className="bg-white rounded-3xl p-6 ring-1 ring-border/60 shadow-sm">
      <h3 className="font-display font-bold text-lg text-ink">Inspection summary</h3>
      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-muted">Date</dt>
          <dd className="font-semibold text-ink text-right">
            {selectedDateObj ? selectedDateObj.full : "—"}
          </dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted">Time</dt>
          <dd className="font-semibold text-ink">{selectedTime || "—"}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted">Inspection fee</dt>
          <dd className="font-semibold text-ink">{formatPrice(listing.inspectionFee)}</dd>
        </div>
      </dl>
      {error && (
        <p className="mt-4 text-sm text-error bg-error/10 border border-error/20 rounded-lg px-3 py-2">{error}</p>
      )}
      <button onClick={handleSubmit} className="mt-5 w-full btn-primary py-3.5 text-sm">
        Request Inspection
      </button>
      <p className="mt-3 text-center text-xs text-muted/70">
        No payment is taken at this stage. We'll ask you to pay the inspection fee only after the agent approves.
      </p>
    </div>
  );

  return (
    <div>
      <Link
        to={`/listing/${listing.id}`}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to property
      </Link>

      {/* Property summary */}
      <div className="mt-5 bg-white rounded-3xl overflow-hidden ring-1 ring-border/60">
        <div className="flex gap-4 p-4">
          <img src={listing.image} alt={listing.title} className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover shrink-0" />
          <div className="min-w-0">
            <p className="text-xs font-semibold text-accent uppercase tracking-wider">{listing.propertyType}</p>
            <h1 className="font-display font-bold text-lg sm:text-xl text-ink truncate">{listing.title}</h1>
            <p className="text-muted text-sm truncate">{listing.location}</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-sm">
              <span className="font-semibold text-primary">{listing.rentLabel} <span className="text-muted/70 font-normal">≈{formatPrice(listing.price)}/mo</span></span>
              <span className="text-muted/70">·</span>
              <span className="text-muted">Fee {formatPrice(listing.inspectionFee)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8">
        <div>
          <h2 className="font-display font-bold text-2xl text-ink">Choose a time to inspect</h2>
          <p className="mt-1 text-muted text-sm">Pick a date and an available time slot.</p>

          {/* Date selector */}
          <div className="mt-5 flex gap-2.5 overflow-x-auto pb-2 -mx-1 px-1">
            {dates.map((d) => {
              const active = d.iso === selectedDate;
              const past = d.iso < todayIso();
              return (
                <button
                  key={d.iso}
                  disabled={past}
                  onClick={() => {
                    setSelectedDate(d.iso);
                    setError("");
                  }}
                  className={`shrink-0 w-[74px] rounded-2xl border py-3 text-center transition-all disabled:opacity-40 ${
                    active
                      ? "border-primary bg-primary text-white shadow-lg shadow-primary/20"
                      : "border-border bg-white text-ink hover:border-primary/50"
                  }`}
                >
                  <span className={`block text-[11px] font-medium ${active ? "text-white/80" : "text-muted/70"}`}>{d.dayShort}</span>
                  <span className="block font-display font-bold text-lg leading-tight">{d.dayNum}</span>
                  <span className={`block text-[11px] ${active ? "text-white/80" : "text-muted/70"}`}>{d.monthShort}</span>
                </button>
              );
            })}
          </div>

          {/* Time slots */}
          <div className="mt-6">
            <h3 className="font-semibold text-ink text-sm">Available times</h3>
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {TIME_SLOTS.map((s) => {
                const active = s.time === selectedTime;
                return (
                  <button
                    key={s.time}
                    disabled={!s.available}
                    onClick={() => {
                      setSelectedTime(s.time);
                      setError("");
                    }}
                    className={`rounded-xl border py-3 text-sm font-medium transition-all disabled:cursor-not-allowed ${
                      !s.available
                        ? "border-border bg-background text-muted/40 line-through"
                        : active
                        ? "border-primary bg-primary/5 text-primary ring-1 ring-primary"
                        : "border-border bg-white text-ink hover:border-primary/50"
                    }`}
                  >
                    {s.time}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Desktop sticky summary */}
        <div className="lg:sticky lg:top-24 self-start hidden lg:block">{summaryCard}</div>
      </div>

      {/* Mobile sticky CTA */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-border px-5 py-3">
        <div className="max-w-3xl mx-auto">
          {error && <p className="text-xs text-error mb-2 text-center">{error}</p>}
          <button onClick={handleSubmit} className="w-full btn-primary py-3.5 text-sm">
            Request Inspection
          </button>
        </div>
      </div>
    </div>
  );
};

const todayIso = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export default RequestInspection;
