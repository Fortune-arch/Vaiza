import { useParams, useNavigate, Link } from "react-router-dom";
import { getListing, formatPrice } from "../../data/listings";
import { useTenant } from "../../contexts/TenantContext";
import BookingStatusChip from "../../components/tenant/BookingStatusChip";
import BookingProgress from "../../components/tenant/BookingProgress";
import { formatLongDate, daysUntil, formatShortDate } from "../../utils/dates";

const PROTOTYPE_STATES = [
  { value: "requested", label: "Requested" },
  { value: "approved", label: "Approved" },
  { value: "countered", label: "Countered" },
  { value: "payment-required", label: "Payment Required" },
  { value: "confirmed", label: "Confirmed" },
  { value: "inspection", label: "Inspection" },
  { value: "completed", label: "Completed" },
];

const BookingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBooking, updateBooking, setBookingStatus } = useTenant();

  const booking = getBooking(id);
  const listing = booking ? getListing(booking.listingId) : null;

  if (!booking || !listing) {
    return (
      <div className="text-center py-20">
        <h1 className="font-display font-bold text-2xl text-ink">Booking not found</h1>
        <Link to="/tenant/bookings" className="mt-4 inline-block btn-primary text-sm">My bookings</Link>
      </div>
    );
  }

  const setPrototype = (value) => {
    if (value === "countered" && !booking.agentDate) {
      const d = new Date();
      d.setDate(d.getDate() + 1);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
        d.getDate()
      ).padStart(2, "0")}`;
      updateBooking(booking.id, {
        status: "countered",
        agentDate: iso,
        agentTime: booking.time === "10:00 AM" ? "2:00 PM" : "10:00 AM",
      });
    } else {
      setBookingStatus(booking.id, value);
    }
  };

  const acceptCounter = () => {
    updateBooking(booking.id, {
      date: booking.agentDate,
      time: booking.agentTime,
      status: "payment-required",
    });
  };

  const finishInspection = () => {
    setBookingStatus(booking.id, "inspection");
  };

  const countdown = daysUntil(booking.date);
  const countdownText =
    countdown === null
      ? "Inspection date not set"
      : countdown <= 0
      ? "Inspection is today"
      : countdown === 1
      ? "Inspection is tomorrow"
      : `Inspection in ${countdown} days`;

  return (
    <div>
      <Link
        to="/tenant/bookings"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        My bookings
      </Link>

      {/* Property summary */}
      <div className="mt-5 bg-white rounded-3xl overflow-hidden ring-1 ring-border/60">
        <div className="flex items-center gap-4 p-4">
          <img src={listing.image} alt={listing.title} className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover shrink-0" />
          <div className="min-w-0 flex-1">
            <h1 className="font-display font-bold text-lg sm:text-xl text-ink truncate">{listing.title}</h1>
            <p className="text-muted text-sm truncate">{listing.location}</p>
            <div className="mt-1.5 flex items-center gap-2">
              <span className="font-semibold text-primary text-sm">{listing.rentLabel} · <span className="text-muted/70 font-normal">≈{formatPrice(listing.price)}/mo</span></span>
              <BookingStatusChip status={booking.status} />
            </div>
          </div>
        </div>
      </div>

      {/* Progress tracker */}
      <div className="mt-6 bg-white rounded-3xl p-5 sm:p-6 ring-1 ring-border/60">
        <p className="text-xs font-semibold text-muted/70 uppercase tracking-wider mb-4">Journey</p>
        {booking.status === "cancelled" ? (
          <p className="text-sm text-muted">This inspection was cancelled.</p>
        ) : (
          <BookingProgress status={booking.status} />
        )}
      </div>

      {/* State content */}
      <div className="mt-6">
        {renderState(booking, listing, {
          navigate,
          acceptCounter,
          finishInspection,
          countdownText,
        })}
      </div>

      {/* Prototype state control */}
      <details className="mt-8 bg-background rounded-2xl ring-1 ring-border/70 overflow-hidden group">
        <summary className="cursor-pointer select-none px-4 py-3 text-sm font-medium text-muted hover:text-ink flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Prototype State
          <span className="text-[11px] text-muted/70 group-open:hidden">(tap to switch booking state)</span>
        </summary>
        <div className="px-4 pb-4 pt-1">
          <div className="flex flex-wrap gap-2">
            {PROTOTYPE_STATES.map((s) => (
              <button
                key={s.value}
                onClick={() => setPrototype(s.value)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  booking.status === s.value
                    ? "bg-primary text-white"
                    : "bg-white text-muted ring-1 ring-border hover:bg-background"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <p className="mt-3 text-[11px] text-muted/70">
            Development-only control to simulate agent responses and test every UI state.
          </p>
        </div>
      </details>
    </div>
  );
};

const InfoRow = ({ label, value }) => (
  <div className="flex justify-between gap-3 text-sm">
    <dt className="text-muted">{label}</dt>
    <dd className="font-semibold text-ink text-right">{value}</dd>
  </div>
);

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-3xl p-6 sm:p-7 ring-1 ring-border/60 ${className}`}>{children}</div>
);

const renderState = (booking, listing, { navigate, acceptCounter, finishInspection, countdownText }) => {
  const { status } = booking;
  const agent = listing.agentName;
  const fee = formatPrice(booking.fee);

  if (status === "cancelled") {
    return (
      <Card className="text-center">
        <div className="w-14 h-14 mx-auto rounded-full bg-error/10 flex items-center justify-center">
          <svg className="w-7 h-7 text-error" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="mt-4 font-display font-bold text-xl text-ink">Inspection cancelled</h2>
        <p className="mt-1 text-sm text-muted">This appointment has been cancelled. You can request a new inspection anytime.</p>
        <Link to="/" className="mt-6 inline-block btn-primary text-sm">Browse properties</Link>
      </Card>
    );
  }

  if (status === "requested") {
    return (
      <Card>
        <h2 className="font-display font-bold text-xl text-ink">Awaiting response</h2>
        <p className="mt-2 text-sm text-muted">
          Your inspection request has been sent to {agent}. They usually respond within 24 hours. Use the{" "}
          <span className="font-medium text-ink">Prototype State</span> control below to simulate the agent approving
          or suggesting a new time.
        </p>
        <dl className="mt-5 space-y-3 bg-background rounded-2xl p-4">
          <InfoRow label="Property" value={listing.title} />
          <InfoRow label="Date" value={formatLongDate(booking.date)} />
          <InfoRow label="Time" value={booking.time} />
          <InfoRow label="Inspection fee" value={fee} />
        </dl>
      </Card>
    );
  }

  if (status === "approved") {
    return (
      <Card>
        <div className="flex items-center gap-2 text-success">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h2 className="font-display font-bold text-xl text-ink">Inspection approved</h2>
        </div>
        <p className="mt-2 text-sm text-muted">{agent} approved your inspection. Pay the inspection fee to confirm your slot.</p>
        <dl className="mt-5 space-y-3 bg-background rounded-2xl p-4">
          <InfoRow label="Property" value={listing.title} />
          <InfoRow label="Date" value={formatLongDate(booking.date)} />
          <InfoRow label="Time" value={booking.time} />
          <InfoRow label="Agent" value={agent} />
          <InfoRow label="Inspection fee" value={fee} />
        </dl>
        <button onClick={() => navigate(`/tenant/bookings/${booking.id}/pay`)} className="mt-6 w-full btn-primary py-3.5 text-sm">
          Pay Inspection Fee
        </button>
      </Card>
    );
  }

  if (status === "countered") {
    return (
      <Card>
        <div className="flex items-center gap-2 text-warning">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
          <h2 className="font-display font-bold text-xl text-ink">Agent suggested a new time</h2>
        </div>
        <p className="mt-2 text-sm text-muted">{agent} is unavailable at your requested time and suggested an alternative.</p>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-background rounded-2xl p-4">
            <p className="text-[11px] text-muted/70 uppercase tracking-wider">Your requested time</p>
            <p className="mt-1 font-semibold text-ink text-sm">{formatLongDate(booking.date)}</p>
            <p className="text-sm text-ink">{booking.time}</p>
          </div>
          <div className="bg-primary/5 ring-1 ring-primary/20 rounded-2xl p-4">
            <p className="text-[11px] text-primary uppercase tracking-wider">Agent&apos;s suggested time</p>
            <p className="mt-1 font-semibold text-primary text-sm">{formatLongDate(booking.agentDate)}</p>
            <p className="text-sm text-primary">{booking.agentTime}</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button onClick={acceptCounter} className="btn-primary py-3.5 text-sm">Accept New Time</button>
          <button
            onClick={() => navigate(`/tenant/request-inspection/${listing.id}?booking=${booking.id}`)}
            className="btn-secondary py-3.5 text-sm"
          >
            Choose Another Time
          </button>
        </div>
      </Card>
    );
  }

  if (status === "payment-required") {
    return (
      <Card>
        <h2 className="font-display font-bold text-xl text-ink">Awaiting payment</h2>
        <p className="mt-2 text-sm text-muted">Your new inspection time is set. Pay the inspection fee to confirm.</p>
        <dl className="mt-5 space-y-3 bg-background rounded-2xl p-4">
          <InfoRow label="Property" value={listing.title} />
          <InfoRow label="Date" value={formatLongDate(booking.date)} />
          <InfoRow label="Time" value={booking.time} />
          <InfoRow label="Inspection fee" value={fee} />
        </dl>
        <button onClick={() => navigate(`/tenant/bookings/${booking.id}/pay`)} className="mt-6 w-full btn-primary py-3.5 text-sm">
          Pay Inspection Fee
        </button>
      </Card>
    );
  }

  if (status === "confirmed") {
    return (
      <Card className="overflow-hidden">
        <div className="bg-primary text-white -m-6 sm:-m-7 p-6 sm:p-7 rounded-b-[2rem]">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="font-display font-bold text-xl">Inspection confirmed</h2>
          </div>
          <p className="mt-2 text-sm text-white/85">Your inspection appointment is locked in.</p>
          <div className="mt-4 flex items-center gap-3 bg-white/15 rounded-2xl px-4 py-3">
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-semibold text-sm">{countdownText}</span>
          </div>
        </div>

        <dl className="mt-5 space-y-3">
          <InfoRow label="Property" value={listing.title} />
          <InfoRow label="Agent" value={agent} />
          <InfoRow label="Date" value={formatLongDate(booking.date)} />
          <InfoRow label="Time" value={booking.time} />
          <InfoRow label="Address" value={listing.address} />
        </dl>

        <div className="mt-5 bg-accent/10 ring-1 ring-accent/30 rounded-2xl p-4">
          <p className="text-sm font-semibold text-ink flex items-center gap-2">
            <svg className="w-4 h-4 text-warning" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Inspection instructions
          </p>
          <p className="mt-1.5 text-sm text-muted">
            Arrive at the agreed property location at your scheduled time. The agent will give you a confirmation code after the inspection.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link to={`/listing/${listing.id}`} className="btn-secondary py-3.5 text-sm text-center">View Property</Link>
          <button onClick={finishInspection} className="btn-primary py-3.5 text-sm">I&apos;ve completed my inspection</button>
        </div>
        <Link to={`/tenant/bookings/${booking.id}/cancel`} className="mt-4 block text-center text-sm font-medium text-error hover:underline">
          Cancel Inspection
        </Link>
      </Card>
    );
  }

  if (status === "inspection") {
    return (
      <Card className="text-center">
        {booking.inspectionVerified ? (
          <>
            <div className="w-14 h-14 mx-auto rounded-full bg-success/10 flex items-center justify-center">
              <svg className="w-7 h-7 text-success" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="mt-4 font-display font-bold text-xl text-ink">Inspection verified</h2>
            <p className="mt-2 text-sm text-muted">
              Your inspection is verified. Let us know what you&apos;d like to do next.
            </p>
            <button onClick={() => navigate(`/tenant/bookings/${booking.id}/decision`)} className="mt-6 btn-primary w-full py-3.5 text-sm">
              Continue
            </button>
          </>
        ) : (
          <>
            <div className="w-14 h-14 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
              <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h2 className="mt-4 font-display font-bold text-xl text-ink">Inspection complete</h2>
            <p className="mt-2 text-sm text-muted">
              Enter the confirmation code the agent gave you to verify your inspection.
            </p>
            <button onClick={() => navigate(`/tenant/bookings/${booking.id}/code-entry`)} className="mt-6 btn-primary w-full py-3.5 text-sm">
              Enter Confirmation Code
            </button>
          </>
        )}
      </Card>
    );
  }

  if (status === "deal-pending") {
    return (
      <Card>
        <h2 className="font-display font-bold text-xl text-ink">Confirm your rental arrangement</h2>
        <p className="mt-2 text-sm text-muted">
          {booking.dealConfirmed
            ? "You've confirmed the deal. We're waiting for the agent to confirm."
            : "Confirm that you and the agent have completed the rental arrangement."}
        </p>
        <dl className="mt-5 space-y-3 bg-background rounded-2xl p-4">
          <InfoRow label="Property" value={listing.title} />
          <InfoRow label="Agent" value={agent} />
          <InfoRow label="Inspection date" value={formatShortDate(booking.date)} />
        </dl>
        {!booking.dealConfirmed ? (
          <button onClick={() => navigate(`/tenant/bookings/${booking.id}/confirm`)} className="mt-6 w-full btn-primary py-3.5 text-sm">
            Confirm Deal Completed
          </button>
        ) : (
          <div className="mt-5 text-center bg-accent/10 ring-1 ring-accent/30 rounded-2xl py-4 px-4">
            <p className="text-sm font-medium text-warning">Waiting for agent confirmation…</p>
            <Link to={`/tenant/bookings/${booking.id}/confirm`} className="mt-2 inline-block text-sm font-semibold text-primary hover:underline">
              Open deal confirmation
            </Link>
          </div>
        )}
      </Card>
    );
  }

  // completed
  return (
    <Card className="text-center">
      <div className="w-14 h-14 mx-auto rounded-full bg-success/10 flex items-center justify-center">
        <svg className="w-7 h-7 text-success" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h2 className="mt-4 font-display font-bold text-xl text-ink">Deal completed</h2>
      <p className="mt-2 text-sm text-muted">
        {listing.title} — congrats on your new home! {booking.moveInSaved ? "Your move-in is documented." : "Document your move-in and leave a review."}
      </p>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {!booking.moveInSaved && (
          <Link to={`/tenant/bookings/${booking.id}/move-in`} className="btn-primary py-3.5 text-sm text-center">
            Document Move-In
          </Link>
        )}
        {!booking.reviewSubmitted && (
          <Link to={`/tenant/bookings/${booking.id}/review`} className="btn-secondary py-3.5 text-sm text-center">
            Leave a Review
          </Link>
        )}
        {booking.moveInSaved && booking.reviewSubmitted && (
          <p className="col-span-full text-sm text-muted">All done — thanks for renting with Vaiza!</p>
        )}
      </div>
    </Card>
  );
};

export default BookingDetail;
