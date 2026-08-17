import { useState } from "react";
import { Link } from "react-router-dom";
import { useAgent } from "../../contexts/AgentContext";
import { getListing } from "../../data/listings";
import { formatShortDate } from "../../utils/dates";

const APPT_STATUS = {
  confirmed: { label: "Confirmed", cls: "bg-primary/10 text-primary" },
  countered: { label: "Awaiting tenant", cls: "bg-warning/10 text-warning" },
  "clocked-in": { label: "Clocked in", cls: "bg-primary/10 text-primary" },
  "code-entered": { label: "Code entered", cls: "bg-warning/10 text-warning" },
  "deal-pending": { label: "Confirming deal", cls: "bg-accent/10 text-warning" },
  completed: { label: "Completed", cls: "bg-background text-muted" },
  cancelled: { label: "Cancelled", cls: "bg-error/10 text-error" },
  "no-show": { label: "No show", cls: "bg-error/10 text-error" },
};

const ctaFor = (a) => {
  if (a.status === "confirmed") return "Clock In";
  if (a.status === "clocked-in") return "Show code";
  if (a.status === "code-entered" && !a.dealConfirmed) return "Confirm deal";
  if (a.status === "deal-pending") return "Open";
  return "View";
};

const actionFor = (a) => {
  if (a.status === "confirmed") return `/agent/appointments/${a.id}/clock-in`;
  if (a.status === "clocked-in") return `/agent/appointments/${a.id}/code`;
  return `/agent/appointments/${a.id}`;
};

const AppointmentRow = ({ a }) => {
  const listing = getListing(a.listingId);
  const s = APPT_STATUS[a.status] || APPT_STATUS.confirmed;
  return (
    <Link
      to={actionFor(a)}
      className="group bg-white rounded-2xl overflow-hidden ring-1 ring-border/60 hover:shadow-lg transition-shadow"
    >
      <div className="flex items-center gap-4 p-4">
        <img src={listing?.image} alt={listing?.title} className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-semibold text-ink text-sm truncate">{listing?.title}</h3>
              <p className="text-xs text-muted truncate">{listing?.location}</p>
            </div>
            <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${s.cls}`}>{s.label}</span>
          </div>
          <div className="mt-2 flex items-center gap-3 text-xs text-muted">
            <span className="inline-flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {formatShortDate(a.date)}
            </span>
            <span>{a.time}</span>
            <span className="hidden sm:inline">· {a.tenantName}</span>
          </div>
        </div>
        <div className="shrink-0 hidden sm:block">
          <span className="btn-secondary text-xs py-2.5 px-4">{ctaFor(a)}</span>
        </div>
      </div>
    </Link>
  );
};

const TodaysAppointments = () => {
  const { appointments } = useAgent();
  const [tab, setTab] = useState("Today");

  const todayIso = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate()
    ).padStart(2, "0")}`;
  };

  const today = todayIso();
  const todays = appointments.filter((a) => a.date === today);
  const upcoming = appointments.filter((a) => a.date > today);
  const list = tab === "Today" ? todays : upcoming;

  return (
    <div>
      <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink">Appointments</h1>
      <p className="mt-1 text-muted text-sm">Clock in when you arrive at each property.</p>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
        {["Today", "Upcoming"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              tab === t ? "bg-primary text-white" : "bg-white text-muted ring-1 ring-border hover:bg-background"
            }`}
          >
            {t} <span className={tab === t ? "text-white/70" : "text-muted/70"}>
              ({t === "Today" ? todays.length : upcoming.length})
            </span>
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="mt-12 text-center py-16 bg-white rounded-3xl ring-1 ring-border/60">
          <div className="w-16 h-16 mx-auto rounded-full bg-background flex items-center justify-center">
            <svg className="w-8 h-8 text-muted/70" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="mt-4 font-display font-semibold text-ink text-lg">
            No {tab.toLowerCase()} appointments
          </h3>
          <p className="mt-1 text-muted text-sm">New inspection requests will appear here once approved.</p>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {list.map((a) => (
            <AppointmentRow key={a.id} a={a} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TodaysAppointments;