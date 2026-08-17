import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getListing } from "../../data/listings";
import { useTenant } from "../../contexts/TenantContext";

const PostInspectionDecision = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBooking, updateBooking } = useTenant();
  const booking = getBooking(id);
  const listing = booking ? getListing(booking.listingId) : null;
  const [showConfirm, setShowConfirm] = useState(false);
  const [notInterested, setNotInterested] = useState(false);

  if (!booking || !listing) {
    return (
      <div className="text-center py-20">
        <h1 className="font-display font-bold text-2xl text-ink">Booking not found</h1>
        <Link to="/tenant/bookings" className="mt-4 inline-block btn-primary text-sm">My bookings</Link>
      </div>
    );
  }

  if (notInterested) {
    return (
      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-3xl p-7 sm:p-10 ring-1 ring-border/60 shadow-sm text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-background flex items-center justify-center animate-fade-in">
            <svg className="w-8 h-8 text-muted" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h1 className="mt-5 font-display font-bold text-2xl text-ink">Thanks for letting us know</h1>
          <p className="mt-2 text-sm text-muted">
            We&apos;ve marked {listing.title} as not for you. The agent has been informed and your inspection fee will be refunded.
          </p>
          <button onClick={() => navigate("/")} className="mt-7 w-full btn-primary py-3.5 text-sm">
            Browse Properties
          </button>
          <Link to="/tenant/bookings" className="mt-3 block text-sm font-semibold text-muted hover:text-ink transition-colors">
            Back to My Bookings
          </Link>
        </div>
      </div>
    );
  }

  const handleProceed = () => {
    updateBooking(booking.id, { decision: "proceed" });
    navigate(`/tenant/bookings/${booking.id}/confirm`);
  };

  const handleNotInterested = () => {
    updateBooking(booking.id, { decision: "not-interested" });
    setNotInterested(true);
  };

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="font-display font-bold text-2xl text-ink">What would you like to do?</h1>
      <p className="mt-1 text-muted text-sm">You inspected {listing.title}. Choose your next step.</p>

      <div className="mt-6 space-y-4">
        <button
          onClick={handleProceed}
          className="w-full text-left bg-white rounded-3xl p-6 ring-1 ring-primary/30 hover:ring-2 hover:ring-primary shadow-sm transition-all hover:-translate-y-0.5"
        >
          <div className="flex items-start gap-4">
            <span className="w-11 h-11 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </span>
            <div>
              <p className="font-display font-bold text-lg text-ink">Proceed with Property</p>
              <p className="mt-1 text-sm text-muted">I&apos;d like to continue with this property.</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => setShowConfirm(true)}
          className="w-full text-left bg-white rounded-3xl p-6 ring-1 ring-border hover:ring-2 hover:ring-error/40 shadow-sm transition-all"
        >
          <div className="flex items-start gap-4">
            <span className="w-11 h-11 rounded-2xl bg-background flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-muted" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </span>
            <div>
              <p className="font-display font-bold text-lg text-ink">Not Interested</p>
              <p className="mt-1 text-sm text-muted">This property isn&apos;t right for me.</p>
            </div>
          </div>
        </button>
      </div>

      {/* Confirmation modal */}
      {showConfirm && (
        <div className="modal-overlay" onClick={() => setShowConfirm(false)}>
          <div className="modal-content text-center" onClick={(e) => e.stopPropagation()}>
            <div className="w-14 h-14 mx-auto rounded-full bg-error/10 flex items-center justify-center">
              <svg className="w-7 h-7 text-error" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="mt-4 font-display font-bold text-xl text-ink">Are you sure?</h3>
            <p className="mt-2 text-sm text-muted">
              You won&apos;t be able to proceed with {listing.title} after this.
            </p>
            <button onClick={handleNotInterested} className="mt-6 w-full btn-destructive py-3 text-sm">
              Yes, I&apos;m not interested
            </button>
            <button onClick={() => setShowConfirm(false)} className="mt-2 w-full btn-secondary py-3 text-sm">
              Go Back
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostInspectionDecision;
