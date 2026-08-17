import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getListing } from "../../data/listings";
import { useAgent } from "../../contexts/AgentContext";

const REASONS = [
  "Emergency",
  "Property no longer available",
  "Scheduling conflict",
  "Tenant requested cancellation",
  "Other",
];

const CancelAppointmentAgent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getAppointment, updateAppointment } = useAgent();
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const appt = getAppointment(id);
  const listing = appt ? getListing(appt.listingId) : null;

  if (!appt || !listing) {
    return (
      <div className="text-center py-20">
        <h1 className="font-display font-bold text-2xl text-ink">Appointment not found</h1>
        <Link to="/agent/appointments" className="mt-4 inline-block btn-primary text-sm">Appointments</Link>
      </div>
    );
  }

  const hoursBefore = Math.max(0, Math.ceil((new Date(appt.date).getTime() - Date.now()) / 3600000));
  const moreThan24h = hoursBefore >= 24;

  const handleCancel = () => {
    if (!reason) {
      setError("Please select a reason for cancelling.");
      return;
    }
    setError("");
    setSubmitted(true);
    updateAppointment(appt.id, { status: "cancelled", cancelReason: reason });
  };

  return (
    <div className="max-w-lg mx-auto">
      <Link
        to={`/agent/appointments/${appt.id}`}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to appointment
      </Link>

      <div className="mt-5 bg-white rounded-3xl p-7 sm:p-8 ring-1 ring-border/60 shadow-sm">
        <div className="w-14 h-14 rounded-2xl bg-error/10 flex items-center justify-center">
          <svg className="w-7 h-7 text-error" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="mt-5 font-display font-bold text-xl text-ink">Cancel appointment</h1>
        <p className="mt-1.5 text-sm text-muted">
          {listing.title} · {appt.tenantName} · {appt.date} at {appt.time}
        </p>

        {submitted ? (
          <div className="mt-6 rounded-2xl bg-success/10 ring-1 ring-success/20 p-5 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-success/15 flex items-center justify-center">
              <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="mt-3 font-semibold text-ink text-sm">Cancellation submitted</p>
            <p className="mt-1 text-xs text-muted">
              {appt.tenantName} has been notified. The tenant's fee will be refunded automatically.
            </p>
            <button onClick={() => navigate(`/agent/appointments/${appt.id}`)} className="mt-5 w-full btn-primary py-3 text-sm">
              Back to appointment
            </button>
          </div>
        ) : (
          <>
            {/* Timing info */}
            <div
              className={`mt-6 rounded-2xl p-4 text-sm ${
                moreThan24h ? "bg-success/10 ring-1 ring-success/20" : "bg-warning/10 ring-1 ring-warning/20"
              }`}
            >
              <p className={`font-semibold ${moreThan24h ? "text-success" : "text-warning"}`}>
                {moreThan24h ? "More than 24 hours before the appointment" : "Within 24 hours of the appointment"}
              </p>
              <p className="mt-1 text-xs text-muted">
                {moreThan24h
                  ? "No penalty — your agent standing is not affected."
                  : "Late cancellations are noted on your agent standing and reviewed within 48 hours."}
              </p>
            </div>

            {/* Reason selector */}
            <div className="mt-6">
              <label className="block text-sm font-medium text-ink mb-2">Reason for cancellation</label>
              <div className="grid grid-cols-1 gap-2">
                {REASONS.map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setReason(r);
                      setError("");
                    }}
                    className={`rounded-xl border px-4 py-3 text-sm text-left font-medium transition-colors ${
                      reason === r
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-border text-muted hover:border-border"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              {error && <p className="mt-2 text-xs text-error">{error}</p>}
            </div>

            <button onClick={handleCancel} className="mt-6 w-full btn-destructive py-3.5 text-sm">
              Confirm Cancellation
            </button>
            <Link to={`/agent/appointments/${appt.id}`} className="mt-3 block text-center text-sm font-medium text-muted hover:text-ink transition-colors">
              Keep the appointment
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default CancelAppointmentAgent;