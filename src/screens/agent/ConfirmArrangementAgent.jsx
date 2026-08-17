import { Link, useNavigate, useParams } from "react-router-dom";
import { getListing, formatPrice } from "../../data/listings";
import { useAgent } from "../../contexts/AgentContext";
import { formatLongDate } from "../../utils/dates";

const ConfirmArrangementAgent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getAppointment, updateAppointment } = useAgent();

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

  const handleConfirm = () => {
    updateAppointment(appt.id, { status: "deal-pending", dealConfirmed: true });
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
        <div className="w-14 h-14 rounded-2xl bg-success/10 flex items-center justify-center">
          <svg className="w-7 h-7 text-success" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="mt-5 font-display font-bold text-xl text-ink">Confirm deal completed</h1>
        <p className="mt-2 text-sm text-muted">
          Confirm that the rental agreement with {appt.tenantName} has been completed offline — rent paid, keys handed over.
          The tenant will also confirm on their side.
        </p>

        <dl className="mt-6 space-y-3 bg-background rounded-2xl p-4 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Property</dt>
            <dd className="font-semibold text-ink text-right">{listing.title}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Tenant</dt>
            <dd className="font-semibold text-ink text-right">{appt.tenantName}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Inspection date</dt>
            <dd className="font-semibold text-ink text-right">{formatLongDate(appt.date)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Inspection fee</dt>
            <dd className="font-semibold text-ink text-right">{formatPrice(appt.fee)}</dd>
          </div>
        </dl>

        <button onClick={handleConfirm} className="mt-6 w-full btn-primary py-3.5 text-sm">
          Confirm Deal Completed
        </button>
        <Link to={`/agent/appointments/${appt.id}`} className="mt-3 block text-center text-sm font-medium text-muted hover:text-ink transition-colors">
          Not yet — go back
        </Link>

        {appt.dealConfirmed && (
          <div className="mt-6 rounded-2xl bg-accent/10 ring-1 ring-accent/30 p-4 text-center">
            <p className="text-sm font-medium text-warning">
              You've already confirmed. Waiting for {appt.tenantName} to confirm too…
            </p>
            <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted">
              <svg className="w-3.5 h-3.5 animate-spin" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Waiting for tenant confirmation
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConfirmArrangementAgent;