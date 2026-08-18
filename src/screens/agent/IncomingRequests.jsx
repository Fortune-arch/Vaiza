import { useState } from "react";
import { useAgent } from "../../contexts/AgentContext";
import { getListing, formatPrice } from "../../data/listings";
import CountdownTimer from "../../components/shared/CountdownTimer";
import { formatShortDate } from "../../utils/dates";

const TIME_SLOTS = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];

const RequestCard = ({ req }) => {
  const { respondToRequest, createAppointment } = useAgent();
  const [mode, setMode] = useState(null); // null | counter
  const [counterDate, setCounterDate] = useState("");
  const [counterTime, setCounterTime] = useState("");
  const [error, setError] = useState("");
  const listing = getListing(req.listingId);

  const handleApprove = () => {
    // eslint-disable-next-line react-hooks/purity
    const apptId = `appt-${Date.now()}`;
    createAppointment({
      id: apptId,
      listingId: req.listingId,
      tenantName: req.tenantName,
      tenantPhoto: req.tenantPhoto,
      date: req.requestedDate,
      time: req.requestedTime,
      status: "confirmed",
      fee: listing?.inspectionFee || 5000,
    });
    respondToRequest(req.id, { status: "approved" });
  };

  const handleCounter = () => {
    if (!counterDate || !counterTime) {
      setError("Pick a new date and time for the tenant.");
      return;
    }
    setError("");
    // eslint-disable-next-line react-hooks/purity
    const apptId = `appt-${Date.now()}`;
    createAppointment({
      id: apptId,
      listingId: req.listingId,
      tenantName: req.tenantName,
      tenantPhoto: req.tenantPhoto,
      date: counterDate,
      time: counterTime,
      status: "countered",
      fee: listing?.inspectionFee || 5000,
    });
    respondToRequest(req.id, { status: "countered", agentDate: counterDate, agentTime: counterTime });
  };

  const handleDecline = () => {
    respondToRequest(req.id, { status: "declined" });
  };

  const resolvedNote =
    req.status === "approved"
      ? "You approved this request — the tenant will pay to confirm."
      : req.status === "countered"
      ? "You suggested a new time — awaiting tenant's decision."
      : req.status === "declined"
      ? "Request declined."
      : null;

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 ring-1 ring-border/60">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <img src={req.tenantPhoto} alt={req.tenantName} className="w-11 h-11 rounded-full object-cover shrink-0" />
          <div className="min-w-0">
            <p className="font-semibold text-ink text-sm truncate">{req.tenantName}</p>
            <p className="text-xs text-muted truncate">
              {listing?.title} · {formatShortDate(req.requestedDate)} at {req.requestedTime}
            </p>
            <p className="text-xs text-muted/70 truncate mt-0.5">
              {listing ? `${listing.rentLabel} · ≈${formatPrice(listing.price)}/mo · Fee ${formatPrice(listing.inspectionFee)}` : ""}
            </p>
          </div>
        </div>
        {req.status === "pending" ? (
          <div className="shrink-0 text-right">
            <p className="text-[11px] text-muted/70 uppercase tracking-wider">Respond in</p>
            <CountdownTimer deadline={req.deadline} />
          </div>
        ) : (
          <span
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
              req.status === "approved"
                ? "bg-success/10 text-success"
                : req.status === "countered"
                ? "bg-warning/10 text-warning"
                : "bg-error/10 text-error"
            }`}
          >
            {req.status === "approved" ? "Approved" : req.status === "countered" ? "New time sent" : "Declined"}
          </span>
        )}
      </div>

      {resolvedNote && (
        <p className="mt-3 text-xs text-muted bg-background rounded-xl px-3 py-2">{resolvedNote}</p>
      )}

      {req.status === "pending" && mode === null && (
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={handleApprove} className="btn-primary text-xs py-2.5 px-4">
            Approve
          </button>
          <button onClick={() => setMode("counter")} className="btn-secondary text-xs py-2.5 px-4">
            Suggest New Time
          </button>
          <button onClick={handleDecline} className="text-xs font-semibold text-error hover:underline py-2.5 px-3">
            Decline
          </button>
        </div>
      )}

      {req.status === "pending" && mode === "counter" && (
        <div className="mt-4 bg-background rounded-2xl p-4">
          <p className="text-sm font-semibold text-ink">Suggest a new time</p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-muted mb-1">New date</label>
              <input
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={counterDate}
                onChange={(e) => setCounterDate(e.target.value)}
                className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1">New time</label>
              <select
                value={counterTime}
                onChange={(e) => setCounterTime(e.target.value)}
                className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none focus:border-primary bg-white"
              >
                <option value="">Select a slot</option>
                {TIME_SLOTS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          {error && <p className="mt-2 text-xs text-error">{error}</p>}
          <div className="mt-3 flex gap-2">
            <button onClick={handleCounter} className="btn-primary text-xs py-2.5 px-4">
              Send Suggestion
            </button>
            <button onClick={() => setMode(null)} className="btn-ghost text-xs py-2.5 px-3">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const IncomingRequests = () => {
  const { requests } = useAgent();
  const pending = requests.filter((r) => r.status === "pending");
  const resolved = requests.filter((r) => r.status !== "pending");

  return (
    <div>
      <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink">Inspection Requests</h1>
      <p className="mt-1 text-muted text-sm">
        Tenants requested inspections during your available hours. Respond within the deadline to keep your standing.
      </p>

      {pending.length === 0 && (
        <div className="mt-8 text-center py-16 bg-white rounded-3xl ring-1 ring-border/60">
          <div className="w-16 h-16 mx-auto rounded-full bg-background flex items-center justify-center">
            <svg className="w-8 h-8 text-muted/70" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          <h3 className="mt-4 font-display font-semibold text-ink text-lg">No pending requests</h3>
          <p className="mt-1 text-muted text-sm">
            Tenants can request inspections during your available hours — set them in your schedule.
          </p>
        </div>
      )}

      {pending.length > 0 && (
        <div className="mt-6 space-y-4">
          {pending.map((r) => (
            <RequestCard key={r.id} req={r} />
          ))}
        </div>
      )}

      {resolved.length > 0 && (
        <div className="mt-8">
          <h2 className="font-display font-semibold text-lg text-ink">Recently resolved</h2>
          <div className="mt-3 space-y-3">
            {resolved.map((r) => (
              <RequestCard key={r.id} req={r} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default IncomingRequests;