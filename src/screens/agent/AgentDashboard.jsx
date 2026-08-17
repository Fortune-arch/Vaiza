import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useAgent } from "../../contexts/AgentContext";
import { getListing } from "../../data/listings";
import { formatShortDate } from "../../utils/dates";

const AgentDashboard = () => {
  const { user } = useAuth();
  const {
    appointments,
    requests,
    properties,
    rating,
  } = useAgent();

  const todayIso = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate()
    ).padStart(2, "0")}`;
  };

  const todays = appointments.filter((a) => a.date === todayIso());
  const pendingRequests = requests.filter((r) => r.status === "pending");
  const attachedProperties = properties.filter((p) => p.status === "attached");

  const stats = [
    {
      label: "Today's appointments",
      value: todays.length,
      icon: "calendar",
      to: "/agent/appointments",
      tone: "text-primary bg-primary/10",
    },
    {
      label: "Pending requests",
      value: pendingRequests.length,
      icon: "inbox",
      to: "/agent/requests",
      tone: "text-warning bg-warning/10",
    },
    {
      label: "Attached properties",
      value: attachedProperties.length,
      icon: "building",
      to: "/agent/properties",
      tone: "text-success bg-success/10",
    },
    {
      label: "Agent rating",
      value: `${rating} ★`,
      icon: "star",
      to: "/agent/reviews",
      tone: "text-accent bg-accent/10",
    },
  ];

  const statIcons = {
    calendar: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    ),
    inbox: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
    ),
    building: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    ),
    star: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118L2.077 10.1c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    ),
  };

  return (
    <div>
      <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink">
        Good day, {user?.name || "Agent"}
      </h1>
      <p className="mt-1 text-muted text-sm">
        Here's your day at a glance.
      </p>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            to={s.to}
            className="bg-white rounded-2xl p-4 sm:p-5 ring-1 ring-border/60 hover:shadow-lg transition-shadow"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.tone}`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {statIcons[s.icon]}
              </svg>
            </div>
            <p className="mt-3 font-display font-bold text-2xl text-ink">{s.value}</p>
            <p className="text-xs text-muted">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's appointments */}
        <section className="bg-white rounded-3xl p-5 sm:p-6 ring-1 ring-border/60">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-lg text-ink">Today's appointments</h2>
            <Link to="/agent/appointments" className="text-sm font-semibold text-primary hover:underline">
              View all
            </Link>
          </div>
          {todays.length === 0 ? (
            <p className="mt-4 text-sm text-muted">No appointments scheduled today.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {todays.map((a) => {
                const listing = getListing(a.listingId);
                return (
                  <Link
                    key={a.id}
                    to={`/agent/appointments/${a.id}`}
                    className="flex items-center gap-3 rounded-2xl p-3 ring-1 ring-border/60 hover:bg-background transition-colors"
                  >
                    <img
                      src={a.tenantPhoto}
                      alt={a.tenantName}
                      className="w-11 h-11 rounded-full object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-ink text-sm truncate">{a.tenantName}</p>
                      <p className="text-xs text-muted truncate">
                        {listing?.title} · {formatShortDate(a.date)} at {a.time}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5">
                      {a.status === "confirmed" ? "Confirmed" : a.status.replace("-", " ")}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* Pending requests */}
        <section className="bg-white rounded-3xl p-5 sm:p-6 ring-1 ring-border/60">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-lg text-ink">Pending inspection requests</h2>
            <Link to="/agent/requests" className="text-sm font-semibold text-primary hover:underline">
              Respond
            </Link>
          </div>
          {pendingRequests.length === 0 ? (
            <p className="mt-4 text-sm text-muted">No pending requests. Tenants can request inspections during your available hours.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {pendingRequests.map((r) => {
                const listing = getListing(r.listingId);
                return (
                  <div key={r.id} className="rounded-2xl p-3 ring-1 ring-border/60">
                    <div className="flex items-center gap-3">
                      <img
                        src={r.tenantPhoto}
                        alt={r.tenantName}
                        className="w-11 h-11 rounded-full object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-ink text-sm truncate">{r.tenantName}</p>
                        <p className="text-xs text-muted truncate">
                          {listing?.title} · {formatShortDate(r.requestedDate)} at {r.requestedTime}
                        </p>
                      </div>
                      <Link
                        to="/agent/requests"
                        className="shrink-0 text-xs font-semibold text-warning bg-warning/10 rounded-full px-3 py-1.5"
                      >
                        Deadline
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          <p className="mt-4 text-xs text-muted/70">
            Not tied to a property yet? Accept a landlord's offer or use an invite code from{" "}
            <Link to="/agent/attach" className="font-semibold text-primary hover:underline">Attach to Property</Link>.
          </p>
        </section>
      </div>
    </div>
  );
};

export default AgentDashboard;