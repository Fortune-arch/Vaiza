import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getListing } from "../../data/listings";
import { useTenant } from "../../contexts/TenantContext";
import { formatLongDate } from "../../utils/dates";

const REASONS = [
  "Something came up",
  "I found another property",
  "The property is no longer suitable",
  "Other",
];

const CancelAppointment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBooking, updateBooking } = useTenant();
  const booking = getBooking(id);
  const listing = booking ? getListing(booking.listingId) : null;
  const [reason, setReason] = useState("");
  const [cancelled, setCancelled] = useState(false);

  if (!booking || !listing) {
    return (
      <div className="text-center py-20">
        <h1 className="font-display font-bold text-2xl text-ink">Booking not found</h1>
        <Link to="/tenant/bookings" className="mt-4 inline-block btn-primary text-sm">My bookings</Link>
      </div>
    );
  }

  const handleCancel = () => {
    updateBooking(booking.id, { status: "cancelled", cancelReason: reason });
    setCancelled(true);
  };

  if (cancelled) {
    return (
      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-3xl p-7 sm:p-10 ring-1 ring-border/60 shadow-sm text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-error/10 flex items-center justify-center animate-fade-in">
            <svg className="w-8 h-8 text-error" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h1 className="mt-5 font-display font-bold text-2xl text-ink">Inspection cancelled</h1>
          <p className="mt-2 text-sm text-muted">
            Your inspection for {listing.title} has been cancelled.
          </p>
          <button onClick={() => navigate(`/tenant/bookings/${booking.id}`)} className="mt-7 w-full btn-primary py-3.5 text-sm">
            Back to Booking
          </button>
          <Link to="/" className="mt-3 block text-sm font-semibold text-muted hover:text-ink transition-colors">
            Browse more properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="font-display font-bold text-2xl text-ink">Cancel inspection?</h1>
      <p className="mt-1 text-muted text-sm">Once cancelled, this appointment can&apos;t be reopened.</p>

      <div className="mt-6 bg-white rounded-3xl p-5 ring-1 ring-border/60">
        <div className="flex items-center gap-3">
          <img src={listing.image} alt={listing.title} className="w-14 h-14 rounded-xl object-cover" />
          <div className="min-w-0">
            <p className="font-semibold text-ink text-sm truncate">{listing.title}</p>
            <p className="text-xs text-muted">{listing.location}</p>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between bg-background rounded-2xl px-4 py-3 text-sm">
          <span className="text-muted">Appointment</span>
          <span className="font-semibold text-ink">{formatLongDate(booking.date)} · {booking.time}</span>
        </div>
      </div>

      <h2 className="mt-7 font-display font-bold text-lg text-ink">Reason for cancelling</h2>
      <div className="mt-3 space-y-2">
        {REASONS.map((r) => (
          <button
            key={r}
            onClick={() => setReason(r)}
            className={`w-full flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium text-left transition-colors ${
              reason === r ? "border-error bg-error/10 text-ink" : "border-border text-muted hover:border-border"
            }`}
          >
            <span
              className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                reason === r ? "border-error" : "border-border"
              }`}
            >
              {reason === r && <span className="w-2 h-2 rounded-full bg-error" />}
            </span>
            {r}
          </button>
        ))}
      </div>

      {reason === "Other" && (
        <textarea
          value={booking._other || ""}
          onChange={(e) => updateBooking(booking.id, { _other: e.target.value })}
          placeholder="Tell us more (optional)"
          rows={2}
          className="mt-3 w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      )}

      <button onClick={handleCancel} className="mt-6 w-full btn-destructive py-3.5 text-sm">
        Cancel Inspection
      </button>
      <button onClick={() => navigate(`/tenant/bookings/${booking.id}`)} className="mt-3 w-full btn-secondary py-3.5 text-sm">
        Keep Appointment
      </button>
    </div>
  );
};

export default CancelAppointment;
