import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getListing } from "../../data/listings";
import { useAgent } from "../../contexts/AgentContext";
import { formatShortDate } from "../../utils/dates";

const ClockIn = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getAppointment, updateAppointment } = useAgent();

  const appt = getAppointment(id);
  const listing = appt ? getListing(appt.listingId) : null;

  const [phase, setPhase] = useState("permission"); // permission | locating | verified | denied
  const [note, setNote] = useState("");

  if (!appt || !listing) {
    return (
      <div className="text-center py-20">
        <h1 className="font-display font-bold text-2xl text-ink">Appointment not found</h1>
        <Link to="/agent/appointments" className="mt-4 inline-block btn-primary text-sm">Appointments</Link>
      </div>
    );
  }

  const handleRequestPermission = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      setPhase("locating");
      setTimeout(() => setPhase("verified"), 1600);
    } catch {
      setPhase("denied");
    }
  };

  const handleClockIn = () => {
    updateAppointment(appt.id, {
      status: "clocked-in",
      // eslint-disable-next-line react-hooks/purity
      clockedInAt: Date.now(),
    });
    navigate(`/agent/appointments/${appt.id}/code`);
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

      <div className="mt-5 bg-white rounded-2xl overflow-hidden ring-1 ring-border/60">
        <div className="flex gap-4 p-4">
          <img src={listing.image} alt={listing.title} className="w-16 h-16 rounded-xl object-cover shrink-0" />
          <div>
            <p className="font-semibold text-ink text-sm truncate">{listing.title}</p>
            <p className="text-xs text-muted">{listing.location}</p>
            <p className="text-xs text-muted mt-0.5">{formatShortDate(appt.date)} at {appt.time} · {appt.tenantName}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-3xl p-6 sm:p-7 ring-1 ring-border/60">
        <h1 className="font-display font-bold text-xl text-ink">Clock In</h1>
        <p className="mt-1.5 text-sm text-muted">
          Verify you're at the property before the inspection. We capture a short video and match your GPS to the listing pin.
        </p>

        {phase === "permission" && (
          <div className="mt-6">
            <button onClick={handleRequestPermission} className="w-full btn-primary py-3.5 text-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Allow Camera & Start Verification
            </button>
            <p className="mt-3 text-center text-xs text-muted/70">
              Camera is used only to record your clock-in evidence on this prototype.
            </p>
          </div>
        )}

        {phase === "locating" && (
          <div className="mt-6 text-center py-8">
            <div className="w-12 h-12 mx-auto rounded-full border-4 border-border border-t-primary animate-spin" />
            <p className="mt-4 font-medium text-ink text-sm">Verifying location…</p>
            <p className="mt-1 text-xs text-muted">Checking GPS against the listing pin and capturing video.</p>
          </div>
        )}

        {phase === "verified" && (
          <div className="mt-6">
            <div className="rounded-2xl bg-success/10 ring-1 ring-success/20 p-4">
              <p className="text-sm font-semibold text-success flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Location verified — matches listing
              </p>
              <p className="mt-1 text-xs text-muted">
                GPS coordinates match the property pin within the acceptable radius. Video evidence captured.
              </p>
            </div>
            <div className="mt-4 bg-background rounded-2xl aspect-video flex items-center justify-center ring-1 ring-border/60">
              <svg className="w-8 h-8 text-muted/60" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="mt-2 text-[11px] text-muted/70 text-center">Clock-in video preview (demo)</p>
            <button onClick={handleClockIn} className="mt-5 w-full btn-primary py-3.5 text-sm">
              Confirm Clock-In
            </button>
          </div>
        )}

        {phase === "denied" && (
          <div className="mt-6">
            <div className="rounded-2xl bg-warning/10 ring-1 ring-warning/20 p-4">
              <p className="text-sm font-semibold text-warning flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Camera permission denied
              </p>
              <p className="mt-1 text-xs text-muted">
                You can still clock in, but the visit will be flagged for review without video evidence.
              </p>
            </div>
            <div className="mt-4">
              <label className="block text-xs font-medium text-muted mb-1">Optional note</label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Camera unavailable on this device"
                rows={2}
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary resize-none"
              />
            </div>
            <button onClick={handleClockIn} className="mt-4 w-full btn-primary py-3.5 text-sm">
              Confirm Clock-In Anyway
            </button>
            <button onClick={() => setPhase("permission")} className="mt-2 w-full btn-ghost py-2.5 text-sm">
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClockIn;