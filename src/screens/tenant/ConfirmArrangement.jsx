import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getListing } from "../../data/listings";
import { useTenant } from "../../contexts/TenantContext";
import { formatShortDate } from "../../utils/dates";

const ConfirmArrangement = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBooking, updateBooking } = useTenant();
  const booking = getBooking(id);
  const listing = booking ? getListing(booking.listingId) : null;
  const [phase, setPhase] = useState(booking?.dealConfirmed ? "waiting" : "form"); // form | waiting | done

  if (!booking || !listing) {
    return (
      <div className="text-center py-20">
        <h1 className="font-display font-bold text-2xl text-ink">Booking not found</h1>
        <Link to="/tenant/bookings" className="mt-4 inline-block btn-primary text-sm">My bookings</Link>
      </div>
    );
  }

  const handleConfirm = () => {
    updateBooking(booking.id, { dealConfirmed: true, status: "deal-pending" });
    setPhase("waiting");
  };

  const handleSimulateAgent = () => {
    updateBooking(booking.id, { dealAgentConfirmed: true, status: "completed" });
    setPhase("done");
  };

  if (phase === "done") {
    return (
      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-3xl p-7 sm:p-10 ring-1 ring-border/60 shadow-sm text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-success/10 flex items-center justify-center animate-fade-in">
            <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="mt-5 font-display font-bold text-2xl text-ink">Deal completed</h1>
          <p className="mt-2 text-sm text-muted">
            Both you and {listing.agentName} have confirmed. The rental arrangement is complete.
          </p>
          <button onClick={() => navigate(`/tenant/bookings/${booking.id}/move-in`)} className="mt-7 w-full btn-primary py-3.5 text-sm">
            Document Move-In
          </button>
          <Link to="/tenant/bookings" className="mt-3 block text-sm font-semibold text-muted hover:text-ink transition-colors">
            Back to My Bookings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="font-display font-bold text-2xl text-ink">Confirm your rental arrangement</h1>
      <p className="mt-1 text-muted text-sm">
        Confirm that you and the agent have completed the rental arrangement.
      </p>

      <div className="mt-6 bg-white rounded-3xl p-5 ring-1 ring-border/60">
        <div className="flex items-center gap-3">
          <img src={listing.image} alt={listing.title} className="w-14 h-14 rounded-xl object-cover" />
          <div className="min-w-0">
            <p className="font-semibold text-ink text-sm truncate">{listing.title}</p>
            <p className="text-xs text-muted">{listing.location}</p>
          </div>
        </div>
        <div className="mt-4 space-y-2.5 text-sm">
          <p className="flex justify-between"><span className="text-muted">Agent</span><span className="font-semibold text-ink">{listing.agentName}</span></p>
          <p className="flex justify-between"><span className="text-muted">Inspection date</span><span className="font-semibold text-ink">{formatShortDate(booking.date)}</span></p>
        </div>
      </div>

      {phase === "form" ? (
        <button onClick={handleConfirm} className="mt-6 w-full btn-primary py-3.5 text-sm">
          Confirm Deal Completed
        </button>
      ) : (
        <div className="mt-6 bg-white rounded-3xl p-6 ring-1 ring-border/60 text-center">
          <div className="w-12 h-12 mx-auto rounded-full bg-accent/10 flex items-center justify-center">
            <svg className="w-6 h-6 text-warning animate-pulse" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="mt-3 font-display font-bold text-lg text-ink">Waiting for agent confirmation</h3>
          <p className="mt-2 text-sm text-muted">
            The rental arrangement will be marked complete once both you and the agent confirm.
          </p>
          <button
            onClick={handleSimulateAgent}
            className="mt-5 w-full bg-background hover:bg-border text-ink font-semibold rounded-xl py-3 text-sm transition-colors"
          >
            Simulate Agent Confirmation
          </button>
          <p className="mt-2 text-[11px] text-muted/70">Development control for this frontend-only prototype.</p>
        </div>
      )}
    </div>
  );
};

export default ConfirmArrangement;
