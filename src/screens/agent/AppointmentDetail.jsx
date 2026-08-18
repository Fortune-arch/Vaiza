import { Link, useNavigate, useParams } from "react-router-dom";
import { getListing, formatPrice } from "../../data/listings";
import { useAgent } from "../../contexts/AgentContext";
import { formatLongDate, formatShortDate } from "../../utils/dates";

const PROTOTYPE_STATES = [
  { value: "confirmed", label: "Confirmed" },
  { value: "clocked-in", label: "Clocked In" },
  { value: "code-entered", label: "Code Entered" },
  { value: "deal-pending", label: "Deal Pending" },
  { value: "completed", label: "Completed" },
  { value: "no-show", label: "No Show" },
  { value: "cancelled", label: "Cancelled" },
];

const STEP = [
  { key: "confirmed", label: "Confirmed" },
  { key: "clocked-in", label: "Clocked in" },
  { key: "code-entered", label: "Code entered" },
  { key: "deal-pending", label: "Deal confirmed" },
  { key: "completed", label: "Completed" },
];

const AppointmentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getAppointment, updateAppointment } = useAgent();

  const appt = getAppointment(id);
  const listing = appt ? getListing(appt.listingId) : null;

  if (!appt || !listing) {
    return (
      <div className="text-center py-20">
        <h1 className="font-display font-bold text-2xl text-ink">Appointment not found</h1>
        <Link to="/agent/appointments" className="mt-4 inline-block btn-primary text-sm">My appointments</Link>
      </div>
    );
  }

  const setPrototype = (value) => {
    const patch = { status: value };
    if (value === "deal-pending") patch.dealConfirmed = true;
    if (value === "completed") {
      patch.dealConfirmed = true;
      patch.dealTenantConfirmed = true;
    }
    updateAppointment(appt.id, patch);
  };

  const currentStep = STEP.map((s) => s.key).indexOf(appt.status);

  return (
    <div>
      <Link
        to="/agent/appointments"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Appointments
      </Link>

      {/* Appointment summary */}
      <div className="mt-5 bg-white rounded-3xl overflow-hidden ring-1 ring-border/60">
        <div className="flex items-center gap-4 p-4">
          <img src={listing.image} alt={listing.title} className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover shrink-0" />
          <div className="min-w-0 flex-1">
            <h1 className="font-display font-bold text-lg sm:text-xl text-ink truncate">{listing.title}</h1>
            <p className="text-muted text-sm truncate">{listing.location}</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <span className="font-semibold text-primary text-sm">{listing.rentLabel} · <span className="text-muted/70 font-normal">≈{formatPrice(listing.price)}/mo</span></span>
              <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold bg-background text-muted ring-1 ring-border">
                {formatShortDate(appt.date)} · {appt.time}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress tracker */}
      <div className="mt-6 bg-white rounded-3xl p-5 sm:p-6 ring-1 ring-border/60">
        <p className="text-xs font-semibold text-muted/70 uppercase tracking-wider mb-4">Inspection journey</p>
        {appt.status === "cancelled" || appt.status === "no-show" ? (
          <p className="text-sm text-muted">
            This appointment was {appt.status === "cancelled" ? "cancelled" : "marked as a no-show"}.
          </p>
        ) : (
          <div className="flex items-center">
            {STEP.map((s, i) => {
              const done = i <= currentStep;
              const active = i === currentStep;
              return (
                <div key={s.key} className="flex-1 flex items-center">
                  <div className="flex flex-col items-center gap-1.5">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold transition-colors ${
                        done ? "bg-primary text-white" : "bg-background text-muted/50 ring-1 ring-border"
                      }`}
                    >
                      {done ? (
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        i + 1
                      )}
                    </div>
                    <span className={`text-[10px] font-medium ${active ? "text-primary" : "text-muted/60"}`}>
                      {s.label}
                    </span>
                  </div>
                  {i < STEP.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-1 mb-5 rounded ${i < currentStep ? "bg-primary" : "bg-border"}`} />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* State content */}
      <div className="mt-6">{renderState(appt, listing, { navigate })}</div>

      {/* Prototype state control */}
      <details className="mt-8 bg-background rounded-2xl ring-1 ring-border/70 overflow-hidden group">
        <summary className="cursor-pointer select-none px-4 py-3 text-sm font-medium text-muted hover:text-ink flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Prototype State
          <span className="text-[11px] text-muted/70 group-open:hidden">(tap to simulate tenant actions)</span>
        </summary>
        <div className="px-4 pb-4 pt-1">
          <div className="flex flex-wrap gap-2">
            {PROTOTYPE_STATES.map((s) => (
              <button
                key={s.value}
                onClick={() => setPrototype(s.value)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  appt.status === s.value
                    ? "bg-primary text-white"
                    : "bg-white text-muted ring-1 ring-border hover:bg-background"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <p className="mt-3 text-[11px] text-muted/70">
            Development-only control to simulate the tenant side (payment, code entry, deal confirmation) and test every UI state.
          </p>
        </div>
      </details>
    </div>
  );
};

const InfoRow = ({ label, value }) => (
  <div className="flex justify-between gap-3 text-sm">
    <dt className="text-muted">{label}</dt>
    <dd className="font-semibold text-ink text-right">{value}</dd>
  </div>
);

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-3xl p-6 sm:p-7 ring-1 ring-border/60 ${className}`}>{children}</div>
);

const renderState = (appt, listing, { navigate }) => {
  const { status } = appt;
  const tenant = appt.tenantName;
  const fee = formatPrice(appt.fee);

  if (status === "cancelled") {
    return (
      <Card className="text-center">
        <div className="w-14 h-14 mx-auto rounded-full bg-error/10 flex items-center justify-center">
          <svg className="w-7 h-7 text-error" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="mt-4 font-display font-bold text-xl text-ink">Appointment cancelled</h2>
        <p className="mt-1 text-sm text-muted">This inspection was cancelled. Your agent standing is unaffected.</p>
        <Link to="/agent/appointments" className="mt-6 inline-block btn-primary text-sm">Back to appointments</Link>
      </Card>
    );
  }

  if (status === "no-show") {
    return (
      <Card>
        <div className="flex items-center gap-2 text-error">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h2 className="font-display font-bold text-xl text-ink">Tenant didn't show up</h2>
        </div>
        <p className="mt-2 text-sm text-muted">
          {tenant} did not arrive for the inspection. Your clock-in evidence is saved — you can file a no-show appeal for partial compensation.
        </p>
        <div className="mt-5 bg-background rounded-2xl p-4 text-sm">
          <InfoRow label="Property" value={listing.title} />
          <InfoRow label="Tenant" value={tenant} />
          <InfoRow label="Date" value={formatLongDate(appt.date)} />
          <InfoRow label="Time" value={appt.time} />
          <InfoRow label="Inspection fee" value={fee} />
        </div>
        <button onClick={() => navigate(`/agent/appointments/${appt.id}/no-show`)} className="mt-6 w-full btn-primary py-3.5 text-sm">
          File No-Show Appeal
        </button>
      </Card>
    );
  }

  if (status === "confirmed") {
    return (
      <Card>
        <div className="flex items-center gap-2 text-primary">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h2 className="font-display font-bold text-xl text-ink">Inspection confirmed</h2>
        </div>
        <p className="mt-2 text-sm text-muted">
          {tenant} paid the inspection fee and is confirmed. When you arrive at the property, clock in to verify your presence.
        </p>
        <dl className="mt-5 space-y-3 bg-background rounded-2xl p-4">
          <InfoRow label="Property" value={listing.title} />
          <InfoRow label="Tenant" value={tenant} />
          <InfoRow label="Date" value={formatLongDate(appt.date)} />
          <InfoRow label="Time" value={appt.time} />
          <InfoRow label="Inspection fee" value={fee} />
        </dl>
        <button onClick={() => navigate(`/agent/appointments/${appt.id}/clock-in`)} className="mt-6 w-full btn-primary py-3.5 text-sm">
          Clock In at Property
        </button>
        <Link to={`/agent/appointments/${appt.id}/cancel`} className="mt-4 block text-center text-sm font-medium text-error hover:underline">
          Cancel Appointment
        </Link>
      </Card>
    );
  }

  if (status === "clocked-in") {
    return (
      <Card>
        <div className="flex items-center gap-2 text-success">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <h2 className="font-display font-bold text-xl text-ink">You're at the property</h2>
        </div>
        <p className="mt-2 text-sm text-muted">
          Clock-in verified with video and GPS. Share the confirmation code with {tenant} after the inspection — they'll enter it to verify the visit.
        </p>
        <button onClick={() => navigate(`/agent/appointments/${appt.id}/code`)} className="mt-6 w-full btn-primary py-3.5 text-sm">
          Show Confirmation Code
        </button>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link to={`/agent/appointments/${appt.id}/cancel`} className="btn-secondary py-3.5 text-sm text-center">
            Cancel Appointment
          </Link>
          <Link to={`/agent/appointments/${appt.id}/no-show`} className="btn-secondary py-3.5 text-sm text-center">
            Mark as No-Show
          </Link>
        </div>
      </Card>
    );
  }

  if (status === "code-entered") {
    return (
      <Card>
        <div className="flex items-center gap-2 text-primary">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
          </svg>
          <h2 className="font-display font-bold text-xl text-ink">Visit verified</h2>
        </div>
        <p className="mt-2 text-sm text-muted">
          {tenant} entered the confirmation code — the inspection is verified on both sides. Confirm the deal once rent and payment are settled offline.
        </p>
        <button onClick={() => navigate(`/agent/appointments/${appt.id}/confirm`)} className="mt-6 w-full btn-primary py-3.5 text-sm">
          Confirm Deal Completed
        </button>
      </Card>
    );
  }

  if (status === "deal-pending") {
    return (
      <Card>
        <div className="flex items-center gap-2 text-warning">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h2 className="font-display font-bold text-xl text-ink">Waiting on the tenant</h2>
        </div>
        <p className="mt-2 text-sm text-muted">
          {appt.dealConfirmed ? "You've confirmed the deal. We're waiting for the tenant to confirm." : "Confirm the deal to close this inspection."}
        </p>
        {!appt.dealConfirmed ? (
          <button onClick={() => navigate(`/agent/appointments/${appt.id}/confirm`)} className="mt-6 w-full btn-primary py-3.5 text-sm">
            Confirm Deal Completed
          </button>
        ) : (
          <div className="mt-5 text-center bg-accent/10 ring-1 ring-accent/30 rounded-2xl py-4 px-4">
            <p className="text-sm font-medium text-warning">Waiting for {tenant} to confirm…</p>
            <Link to={`/agent/appointments/${appt.id}/confirm`} className="mt-2 inline-block text-sm font-semibold text-primary hover:underline">
              Open deal confirmation
            </Link>
          </div>
        )}
      </Card>
    );
  }

  // completed
  return (
    <Card className="text-center">
      <div className="w-14 h-14 mx-auto rounded-full bg-success/10 flex items-center justify-center">
        <svg className="w-7 h-7 text-success" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h2 className="mt-4 font-display font-bold text-xl text-ink">Deal completed</h2>
      <p className="mt-2 text-sm text-muted">
        {listing.title} is rented to {tenant}. Both sides confirmed — this deal is closed.
      </p>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Link to="/agent/properties" className="btn-primary py-3.5 text-sm text-center">My Properties</Link>
        <Link to="/agent/reviews" className="btn-secondary py-3.5 text-sm text-center">View Reviews</Link>
      </div>
    </Card>
  );
};

export default AppointmentDetail;