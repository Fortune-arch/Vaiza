import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getListing, formatPrice } from "../../data/listings";
import { useTenant } from "../../contexts/TenantContext";
import BookingStatusChip from "../../components/tenant/BookingStatusChip";
import { formatShortDate } from "../../utils/dates";

const TABS = ["All", "Upcoming", "Completed", "Cancelled"];
const UPCOMING = ["requested", "approved", "countered", "payment-required", "confirmed", "inspection", "deal-pending"];

const MyBookings = () => {
  const { bookings } = useTenant();
  const navigate = useNavigate();
  const [tab, setTab] = useState("All");

  const filtered = bookings.filter((b) => {
    if (tab === "All") return true;
    if (tab === "Upcoming") return UPCOMING.includes(b.status);
    if (tab === "Completed") return b.status === "completed";
    if (tab === "Cancelled") return b.status === "cancelled";
    return true;
  });

  const count = (t) =>
    t === "All"
      ? bookings.length
      : t === "Upcoming"
      ? bookings.filter((b) => UPCOMING.includes(b.status)).length
      : bookings.filter((b) => b.status === t.toLowerCase()).length;

  const ctaFor = (b) => {
    if (b.status === "approved" || b.status === "payment-required") return "Pay fee";
    if (b.status === "inspection") return "Enter code";
    if (b.status === "confirmed") return "View";
    if (b.status === "completed" && !b.reviewSubmitted) return "Leave review";
    return "View";
  };

  return (
    <div>
      <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink">My Bookings</h1>
      <p className="mt-1 text-muted text-sm">Track your property inspections.</p>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              tab === t ? "bg-primary text-white" : "bg-white text-muted ring-1 ring-border hover:bg-background"
            }`}
          >
            {t} <span className={tab === t ? "text-white/70" : "text-muted/70"}>({count(t)})</span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 text-center py-16 bg-white rounded-3xl ring-1 ring-border/60">
          <div className="w-16 h-16 mx-auto rounded-full bg-background flex items-center justify-center">
            <svg className="w-8 h-8 text-muted/70" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="mt-4 font-display font-semibold text-ink text-lg">No bookings here</h3>
          <p className="mt-1 text-muted text-sm">When you request an inspection, it will show up here.</p>
          <Link to="/" className="mt-6 inline-block btn-primary text-sm">Browse properties</Link>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {filtered.map((b) => {
            const listing = getListing(b.listingId);
            if (!listing) return null;
            return (
              <div
                key={b.id}
                onClick={() => navigate(`/tenant/bookings/${b.id}`)}
                className="group bg-white rounded-2xl overflow-hidden ring-1 ring-border/60 hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="flex items-center gap-4 p-4">
                  <img src={listing.image} alt={listing.title} className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-semibold text-ink text-sm truncate">{listing.title}</h3>
                        <p className="text-xs text-muted truncate">{listing.location}</p>
                      </div>
                      <BookingStatusChip status={b.status} />
                    </div>
                    <div className="mt-2 flex items-center gap-3 text-xs text-muted">
                      <span className="inline-flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {formatShortDate(b.date)}
                      </span>
                      <span>{b.time}</span>
                      <span className="hidden sm:inline">· Fee {formatPrice(b.fee)}</span>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (b.status === "approved" || b.status === "payment-required") navigate(`/tenant/bookings/${b.id}/pay`);
                        else if (b.status === "inspection") navigate(`/tenant/bookings/${b.id}/code-entry`);
                        else if (b.status === "completed" && !b.reviewSubmitted) navigate(`/tenant/bookings/${b.id}/review`);
                        else navigate(`/tenant/bookings/${b.id}`);
                      }}
                      className="hidden sm:block btn-secondary text-xs py-2.5 px-4"
                    >
                      {ctaFor(b)}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
