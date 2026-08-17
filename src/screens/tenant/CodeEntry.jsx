import { useRef, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getListing } from "../../data/listings";
import { useTenant } from "../../contexts/TenantContext";

const CodeEntry = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBooking, updateBooking } = useTenant();
  const booking = getBooking(id);
  const listing = booking ? getListing(booking.listingId) : null;

  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [phase, setPhase] = useState("form"); // form | verifying | done
  const [error, setError] = useState("");
  const inputs = useRef([]);

  if (!booking || !listing) {
    return (
      <div className="text-center py-20">
        <h1 className="font-display font-bold text-2xl text-ink">Booking not found</h1>
        <Link to="/tenant/bookings" className="mt-4 inline-block btn-primary text-sm">My bookings</Link>
      </div>
    );
  }

  const handleChange = (i, val) => {
    const v = val.replace(/\D/g, "");
    if (v.length > 1) return;
    const next = [...digits];
    next[i] = v;
    setDigits(next);
    setError("");
    if (v && i < 5) inputs.current[i + 1]?.focus();
  };

  const handleKey = (i, e) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) inputs.current[i - 1]?.focus();
  };

  const code = digits.join("");
  const handleVerify = () => {
    if (code.length < 6) {
      setError("Enter the 6-digit code from your agent.");
      return;
    }
    setPhase("verifying");
    setTimeout(() => {
      updateBooking(booking.id, { inspectionVerified: true, status: "inspection" });
      setPhase("done");
    }, 1300);
  };

  const handlePaste = (e) => {
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (text) {
      e.preventDefault();
      const next = Array(6).fill("");
      text.split("").forEach((c, i) => (next[i] = c));
      setDigits(next);
      inputs.current[Math.min(text.length, 5)]?.focus();
    }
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
          <h1 className="mt-5 font-display font-bold text-2xl text-ink">Inspection verified</h1>
          <p className="mt-2 text-sm text-muted">
            Your inspection for {listing.title} is verified. What would you like to do next?
          </p>
          <button onClick={() => navigate(`/tenant/bookings/${booking.id}/decision`)} className="mt-7 w-full btn-primary py-3.5 text-sm">
            Continue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-white rounded-3xl p-7 sm:p-9 ring-1 ring-border/60 shadow-sm text-center">
        <div className="w-14 h-14 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
          <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <h1 className="mt-5 font-display font-bold text-2xl text-ink">Verify your inspection</h1>
        <p className="mt-2 text-sm text-muted">
          Enter the confirmation code provided by the agent after your inspection.
        </p>

        <div className="mt-7 flex justify-center gap-2" onPaste={handlePaste}>
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => (inputs.current[i] = el)}
              value={d}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKey(i, e)}
              inputMode="numeric"
              maxLength={1}
              className={`w-11 h-13 sm:w-12 sm:h-14 text-center font-display font-bold text-xl rounded-xl border outline-none transition-colors ${
                error ? "border-error" : "border-border focus:border-primary focus:ring-2 focus:ring-primary/20"
              }`}
              style={{ height: 56 }}
            />
          ))}
        </div>
        {error && <p className="mt-3 text-sm text-error">{error}</p>}
        <p className="mt-3 text-xs text-muted/70">Any 6-digit code works in this demo.</p>

        <button
          onClick={handleVerify}
          disabled={phase === "verifying"}
          className="mt-7 w-full btn-primary py-3.5 text-sm disabled:opacity-70"
        >
          {phase === "verifying" ? "Verifying…" : "Verify Inspection"}
        </button>
      </div>
    </div>
  );
};

export default CodeEntry;
