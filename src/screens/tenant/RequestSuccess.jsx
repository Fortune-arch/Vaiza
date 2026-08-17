import { useParams, Link, useNavigate } from "react-router-dom";
import { getListing, formatPrice } from "../../data/listings";
import { useTenant } from "../../contexts/TenantContext";
import { formatLongDate } from "../../utils/dates";

const RequestSuccess = () => {
  const { bookingId } = useParams();
  const { getBooking } = useTenant();
  const navigate = useNavigate();
  const booking = getBooking(bookingId);
  const listing = booking ? getListing(booking.listingId) : null;

  if (!booking || !listing) {
    return (
      <div className="text-center py-20">
        <h1 className="font-display font-bold text-2xl text-ink">Booking not found</h1>
        <Link to="/tenant/bookings" className="mt-4 inline-block btn-primary text-sm">My bookings</Link>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-white rounded-3xl p-7 sm:p-10 ring-1 ring-border/60 shadow-sm text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-success/10 flex items-center justify-center animate-fade-in">
          <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>

        <h1 className="mt-5 font-display font-bold text-2xl text-ink">Inspection request sent</h1>
        <p className="mt-2 text-muted text-sm">
          Your request has been sent to the agent. We&apos;ll let you know when they respond.
        </p>

        <div className="mt-6 bg-background rounded-2xl p-5 text-left space-y-3">
          <div className="flex items-center gap-3">
            <img src={listing.image} alt={listing.title} className="w-12 h-12 rounded-xl object-cover" />
            <div className="min-w-0">
              <p className="font-semibold text-ink text-sm truncate">{listing.title}</p>
              <p className="text-xs text-muted truncate">{listing.location}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-[11px] text-muted/70">Date</p>
              <p className="text-sm font-semibold text-ink">{formatLongDate(booking.date)}</p>
            </div>
            <div>
              <p className="text-[11px] text-muted/70">Time</p>
              <p className="text-sm font-semibold text-ink">{booking.time}</p>
            </div>
            <div>
              <p className="text-[11px] text-muted/70">Fee</p>
              <p className="text-sm font-semibold text-ink">{formatPrice(booking.fee)}</p>
            </div>
          </div>
        </div>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent/10 ring-1 ring-accent/30 px-4 py-2 text-sm font-medium text-warning">
          <span className="w-2 h-2 rounded-full bg-warning animate-pulse" />
          Awaiting response
        </div>

        <button onClick={() => navigate(`/tenant/bookings/${booking.id}`)} className="mt-7 w-full btn-primary py-3.5 text-sm">
          View Booking
        </button>
        <Link to="/" className="mt-3 block text-sm font-semibold text-muted hover:text-ink transition-colors">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default RequestSuccess;
