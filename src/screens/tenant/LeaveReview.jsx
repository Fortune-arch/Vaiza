import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getListing } from "../../data/listings";
import { useTenant } from "../../contexts/TenantContext";

const REVIEW_OPTIONS = ["Very poor", "Poor", "Okay", "Good", "Excellent"];

const LeaveReview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBooking, updateBooking } = useTenant();
  const booking = getBooking(id);
  const listing = booking ? getListing(booking.listingId) : null;

  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!booking || !listing) {
    return (
      <div className="text-center py-20">
        <h1 className="font-display font-bold text-2xl text-ink">Booking not found</h1>
        <Link to="/tenant/bookings" className="mt-4 inline-block btn-primary text-sm">My bookings</Link>
      </div>
    );
  }

  const handleSubmit = () => {
    if (rating === 0) return;
    updateBooking(booking.id, { review: { rating, text }, reviewed: true });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-3xl p-7 sm:p-10 ring-1 ring-border/60 shadow-sm text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-success/10 flex items-center justify-center animate-fade-in">
            <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="mt-5 font-display font-bold text-2xl text-ink">Review submitted</h1>
          <p className="mt-2 text-sm text-muted">Thanks for helping other renters with your feedback.</p>
          <div className="mt-4 flex justify-center gap-1">
            {Array.from({ length: rating }).map((_, i) => (
              <svg key={i} className="w-6 h-6 text-warning" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.364 1.118l1.287 3.957c.3.922-.755 1.688-1.539 1.118l-3.366-2.446a1 1 0 00-1.176 0l-3.366 2.446c-.784.57-1.838-.196-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.385c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.958z" />
              </svg>
            ))}
          </div>
          <button onClick={() => navigate("/tenant/bookings")} className="mt-7 w-full btn-primary py-3.5 text-sm">
            Back to My Bookings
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
      <div className="bg-white rounded-3xl p-7 sm:p-9 ring-1 ring-border/60 shadow-sm">
        <h1 className="font-display font-bold text-2xl text-ink">How was your experience?</h1>
        <p className="mt-1 text-muted text-sm">Review your rental experience at {listing.title}.</p>

        <div className="mt-7 text-center">
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(0)} onClick={() => setRating(n)} aria-label={`${n} star`}>
                <svg
                  className={`w-9 h-9 transition-colors ${
                    n <= (hover || rating) ? "text-warning" : "text-muted/40"
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.364 1.118l1.287 3.957c.3.922-.755 1.688-1.539 1.118l-3.366-2.446a1 1 0 00-1.176 0l-3.366 2.446c-.784.57-1.838-.196-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.385c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.958z" />
                </svg>
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm font-semibold text-ink">
            {rating ? REVIEW_OPTIONS[rating - 1] : "Tap to rate"}
          </p>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Share your experience — the property, the agent, the process… (optional)"
          rows={4}
          className="mt-6 w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />

        <button
          onClick={handleSubmit}
          disabled={rating === 0}
          className="mt-6 w-full btn-primary py-3.5 text-sm disabled:opacity-50"
        >
          Submit Review
        </button>
      </div>
    </div>
  );
};

export default LeaveReview;
