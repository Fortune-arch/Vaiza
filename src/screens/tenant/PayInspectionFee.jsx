import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getListing, formatPrice } from "../../data/listings";
import { useTenant } from "../../contexts/TenantContext";
import { formatLongDate } from "../../utils/dates";

const METHODS = [
  { id: "card", label: "Card", icon: "card" },
  { id: "transfer", label: "Bank Transfer", icon: "bank" },
  { id: "ussd", label: "USSD", icon: "phone" },
];

const icons = {
  card: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h4m-6-9h16a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z" />
  ),
  bank: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M4 18h16M6 18V9m4 9V9m4 9V9m4 9V9M3 7l9-4 9 4H3z" />
  ),
  phone: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  ),
};

const PayInspectionFee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBooking, updateBooking } = useTenant();
  const booking = getBooking(id);
  const listing = booking ? getListing(booking.listingId) : null;

  const [method, setMethod] = useState("card");
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvv: "" });
  const [phase, setPhase] = useState("method"); // method | processing | success
  const [error, setError] = useState("");

  if (!booking || !listing) {
    return (
      <div className="text-center py-20">
        <h1 className="font-display font-bold text-2xl text-ink">Booking not found</h1>
        <Link to="/tenant/bookings" className="mt-4 inline-block btn-primary text-sm">My bookings</Link>
      </div>
    );
  }

  const handlePay = () => {
    if (method === "card") {
      const num = card.number.replace(/\s/g, "");
      if (!/^\d{16}$/.test(num)) return setError("Enter a valid 16-digit card number.");
      if (card.expiry.length < 4) return setError("Enter the card expiry date.");
      if (card.cvv.length < 3) return setError("Enter the card CVV.");
      setError("");
    }
    setPhase("processing");
    setTimeout(() => {
      updateBooking(booking.id, { status: "confirmed", paymentMethod: method });
      setPhase("success");
    }, 1600);
  };

  if (phase === "success") {
    return (
      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-3xl p-7 sm:p-10 ring-1 ring-border/60 shadow-sm text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-success/10 flex items-center justify-center animate-fade-in">
            <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="mt-5 font-display font-bold text-2xl text-ink">Payment successful</h1>
          <p className="mt-2 text-sm text-muted">
            Your inspection is now <span className="font-semibold text-primary">confirmed</span>. See you at the property!
          </p>
          <button onClick={() => navigate(`/tenant/bookings/${booking.id}`)} className="mt-7 w-full btn-primary py-3.5 text-sm">
            View Booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="font-display font-bold text-2xl text-ink">Secure your inspection</h1>
      <p className="mt-1 text-muted text-sm">Pay the inspection fee to confirm your appointment.</p>

      <div className="mt-6 bg-white rounded-3xl p-5 ring-1 ring-border/60">
        <div className="flex items-center gap-3">
          <img src={listing.image} alt={listing.title} className="w-14 h-14 rounded-xl object-cover" />
          <div className="min-w-0">
            <p className="font-semibold text-ink text-sm truncate">{listing.title}</p>
            <p className="text-xs text-muted">{formatLongDate(booking.date)} · {booking.time}</p>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between bg-background rounded-2xl px-4 py-3">
          <span className="text-sm text-muted">Inspection fee</span>
          <span className="font-display font-bold text-lg text-ink">{formatPrice(booking.fee)}</span>
        </div>
      </div>

      <h2 className="mt-7 font-display font-bold text-lg text-ink">Payment method</h2>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        {METHODS.map((m) => (
          <button
            key={m.id}
            onClick={() => {
              setMethod(m.id);
              setError("");
            }}
            className={`rounded-2xl border p-3 text-center transition-colors ${
              method === m.id ? "border-primary bg-primary/5 text-primary" : "border-border text-muted hover:border-border"
            }`}
          >
            <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {icons[m.icon]}
            </svg>
            <span className="block mt-1.5 text-xs font-semibold">{m.label}</span>
          </button>
        ))}
      </div>

      {/* Method details */}
      {method === "card" && (
        <div className="mt-4 bg-white rounded-3xl p-5 ring-1 ring-border/60 space-y-3">
          <input
            value={card.number}
            onChange={(e) => setCard({ ...card, number: e.target.value.replace(/[^\d ]/g, "").slice(0, 19) })}
            placeholder="Card number"
            inputMode="numeric"
            className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          <input
            value={card.name}
            onChange={(e) => setCard({ ...card, name: e.target.value })}
            placeholder="Name on card"
            className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              value={card.expiry}
              onChange={(e) => setCard({ ...card, expiry: e.target.value.replace(/[^\d/]/g, "").slice(0, 5) })}
              placeholder="MM/YY"
              className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            <input
              value={card.cvv}
              onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })}
              placeholder="CVV"
              inputMode="numeric"
              className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>
      )}

      {method === "transfer" && (
        <div className="mt-4 bg-white rounded-3xl p-5 ring-1 ring-border/60">
          <p className="text-sm text-muted">Transfer the fee to:</p>
          <div className="mt-3 bg-background rounded-2xl p-4 space-y-2 text-sm">
            <p className="flex justify-between"><span className="text-muted">Bank</span><span className="font-semibold text-ink">GTBank</span></p>
            <p className="flex justify-between"><span className="text-muted">Account</span><span className="font-semibold text-ink">0123456789</span></p>
            <p className="flex justify-between"><span className="text-muted">Name</span><span className="font-semibold text-ink">Vaiza Inspections</span></p>
          </div>
          <p className="mt-3 text-xs text-muted/70">This is a simulation — no real transfer happens.</p>
        </div>
      )}

      {method === "ussd" && (
        <div className="mt-4 bg-white rounded-3xl p-5 ring-1 ring-border/60">
          <p className="text-sm text-muted">Dial the code from your bank&apos;s line:</p>
          <div className="mt-3 bg-ink text-white rounded-2xl py-4 text-center font-display font-bold tracking-[0.3em]">
            *737*0001#
          </div>
          <p className="mt-3 text-xs text-muted/70">This is a simulation — no real charge occurs.</p>
        </div>
      )}

      {error && (
        <p className="mt-4 text-sm text-error bg-error/10 border border-error/20 rounded-lg px-3 py-2">{error}</p>
      )}

      <button
        onClick={handlePay}
        disabled={phase === "processing"}
        className="mt-5 w-full btn-primary py-3.5 text-sm disabled:opacity-70"
      >
        {phase === "processing" ? "Processing payment…" : `Pay ${formatPrice(booking.fee)}`}
      </button>
      <p className="mt-3 text-center text-xs text-muted/70 flex items-center justify-center gap-1.5">
        <svg className="w-3.5 h-3.5 text-success" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
        Secure simulated payment
      </p>
    </div>
  );
};

export default PayInspectionFee;
