import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getListing } from "../../data/listings";
import { useAgent } from "../../contexts/AgentContext";

const genCode = () =>
  Math.random().toString(36).substring(2, 8).toUpperCase();

const ShowCode = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getAppointment, updateAppointment } = useAgent();
  const [code] = useState(genCode);
  const [copied, setCopied] = useState(false);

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

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  };

  const handleTenantEntered = () => {
    updateAppointment(appt.id, { status: "code-entered" });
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

      <div className="mt-5 bg-white rounded-3xl p-7 sm:p-9 ring-1 ring-border/60 shadow-sm text-center">
        <div className="mx-auto w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
          <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
          </svg>
        </div>
        <h1 className="mt-5 font-display font-bold text-xl text-ink">Share this code with the tenant</h1>
        <p className="mt-1.5 text-sm text-muted">
          {appt.tenantName} will enter this code in their app to verify the inspection happened. One-time use.
        </p>

        <button
          onClick={copy}
          className="mt-6 w-full bg-background rounded-2xl py-6 px-4 ring-1 ring-border/60 hover:ring-primary/40 transition-shadow"
        >
          <span className="block font-display font-bold text-4xl sm:text-5xl tracking-[0.35em] text-primary select-all">
            {code}
          </span>
          <span className="mt-2 inline-block text-xs font-semibold text-primary">
            {copied ? "Copied!" : "Tap to copy"}
          </span>
        </button>

        <button onClick={handleTenantEntered} className="mt-6 w-full btn-primary py-3.5 text-sm">
          Mark as Entered
        </button>
        <p className="mt-3 text-xs text-muted/70">
          Only tap this after the tenant has entered the code successfully.
        </p>
      </div>
    </div>
  );
};

export default ShowCode;