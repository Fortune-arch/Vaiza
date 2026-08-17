import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getListing } from "../../data/listings";
import { useAgent } from "../../contexts/AgentContext";
import { formatShortDate } from "../../utils/dates";

const NoShowAppeal = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getAppointment, fileAppeal, updateAppointment } = useAgent();
  const [waited, setWaited] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(35 * 60);
  const [note, setNote] = useState("");

  const appt = getAppointment(id);
  const listing = appt ? getListing(appt.listingId) : null;

  useEffect(() => {
    if (waited) return;
    const interval = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(interval);
          setWaited(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [waited]);

  if (!appt || !listing) {
    return (
      <div className="text-center py-20">
        <h1 className="font-display font-bold text-2xl text-ink">Appointment not found</h1>
        <Link to="/agent/appointments" className="mt-4 inline-block btn-primary text-sm">Appointments</Link>
      </div>
    );
  }

  const mm = Math.floor(secondsLeft / 60);
  const ss = String(secondsLeft % 60).padStart(2, "0");

  const handleFileAppeal = () => {
    // eslint-disable-next-line react-hooks/purity
    const appealId = `appeal-${Date.now()}`;
    fileAppeal({
      id: appealId,
      appointmentId: appt.id,
      listingId: appt.listingId,
      tenantName: appt.tenantName,
      date: appt.date,
      note,
      // eslint-disable-next-line react-hooks/purity
      filedAt: Date.now(),
    });
    updateAppointment(appt.id, { status: "no-show" });
    navigate(`/agent/appointments/${appt.id}`);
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
        <div className="w-14 h-14 rounded-2xl bg-warning/10 flex items-center justify-center">
          <svg className="w-7 h-7 text-warning" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="mt-5 font-display font-bold text-xl text-ink">File no-show appeal</h1>
        <p className="mt-1.5 text-sm text-muted">
          {listing.title} · {appt.tenantName} · {formatShortDate(appt.date)} at {appt.time}
        </p>

        {!waited ? (
          <div className="mt-6 rounded-2xl bg-background ring-1 ring-border/60 p-6 text-center">
            <p className="font-display font-bold text-3xl text-primary tabular-nums">
              {mm}:{ss}
            </p>
            <p className="mt-2 text-sm text-muted">
              Mandatory 35-minute wait required before filing a no-show appeal.
            </p>
            <div className="mt-4 mx-auto w-full max-w-xs h-1.5 rounded-full bg-border overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-1000"
                style={{ width: `${100 - (secondsLeft / 2100) * 100}%` }}
              />
            </div>
          </div>
        ) : (
          <>
            <div className="mt-6 rounded-2xl bg-success/10 ring-1 ring-success/20 p-4">
              <p className="text-sm font-semibold text-success flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Wait satisfied
              </p>
              <p className="mt-1 text-xs text-muted">
                Your clock-in evidence is auto-attached: video, GPS match, and time of arrival.
              </p>
            </div>

            <div className="mt-4 bg-background rounded-2xl ring-1 ring-border/60 overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-ink to-ink/70 flex items-center justify-center">
                <svg className="w-8 h-8 text-white/60" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="px-3 py-2 text-[11px] text-muted/70">Auto-attached clock-in video thumbnail</p>
            </div>

            <div className="mt-4">
              <label className="block text-xs font-medium text-muted mb-1">Optional note</label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={2}
                placeholder="e.g. Tenant didn't arrive or respond to calls"
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary resize-none"
              />
            </div>

            <div className="mt-4 rounded-2xl bg-background ring-1 ring-border/60 p-4 text-xs text-muted">
              If approved, you'll receive <span className="font-semibold text-ink">30–50% of the inspection fee</span> as
              compensation, reviewed within 48 hours. Repeated no-shows may lower a tenant's standing.
            </div>

            <button onClick={handleFileAppeal} className="mt-6 w-full btn-primary py-3.5 text-sm">
              File Appeal
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default NoShowAppeal;