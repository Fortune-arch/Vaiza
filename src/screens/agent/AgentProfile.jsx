import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useAgent } from "../../contexts/AgentContext";

const Row = ({ label, value, badge }) => (
  <div className="flex items-center justify-between gap-3 py-3">
    <dt className="text-sm text-muted">{label}</dt>
    <dd className="text-sm font-semibold text-ink text-right flex items-center gap-2">
      {value}
      {badge}
    </dd>
  </div>
);

const AgentProfile = () => {
  const { user, logout } = useAuth();
  const { properties, rating, appointments } = useAgent();

  const attachedProperties = properties.filter((p) => p.status === "attached").length;
  const completed = appointments.filter((a) => a.status === "completed").length;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Profile header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 ring-1 ring-border/60 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <span className="font-display font-bold text-2xl text-primary">
              {(user?.name || "A").charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h1 className="font-display font-bold text-xl sm:text-2xl text-ink">{user?.name || "Agent"}</h1>
              {user?.nin_verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-success/10 text-success px-2.5 py-0.5 text-[11px] font-semibold">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Verified
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-muted">
              {user?.phone ? `+234 ${user.phone}` : user?.email || "Registered agent"} · Aba, Abia State
            </p>
            <div className="mt-2 flex items-center justify-center sm:justify-start gap-4 text-sm">
              <span className="font-bold text-ink">{rating} <span className="text-accent">★</span></span>
              <span className="text-muted">·</span>
              <span className="font-medium text-ink">{completed} completed</span>
              <span className="text-muted">·</span>
              <span className="font-medium text-ink">{attachedProperties} attached</span>
            </div>
          </div>
        </div>

        <dl className="mt-6 divide-y divide-border/60 border-t border-border/60">
          <Row
            label="Identity verification"
            value={user?.nin_verified ? "Verified" : "Not verified"}
            badge={
              user?.nin_verified ? (
                <span className="text-xs font-semibold text-success">✓</span>
              ) : (
                <Link to="/agent/verify" className="text-xs font-semibold text-primary hover:underline">Verify now</Link>
              )
            }
          />
          <Row label="Agent standing" value="Good" badge={<span className="text-xs font-semibold text-success bg-success/10 rounded-full px-2.5 py-0.5">No issues</span>} />
          <Row label="Attached properties" value={`${attachedProperties}`} />
          <Row label="Phone" value={user?.phone || "—"} />
          <Row label="Email" value={user?.email || "—"} />
        </dl>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link to="/agent/properties" className="btn-secondary py-3 text-sm text-center">
            My Properties
          </Link>
          <Link to="/agent/availability" className="btn-secondary py-3 text-sm text-center">
            Availability
          </Link>
          <Link to="/agent/billing" className="btn-secondary py-3 text-sm text-center">
            Billing & Payouts
          </Link>
        </div>

        <button onClick={logout} className="mt-4 w-full btn-destructive py-3 text-sm">
          Sign Out
        </button>
      </div>

      <p className="mt-5 text-center text-xs text-muted/70">
        This is a prototype — agent data is stored locally in your browser.
      </p>
    </div>
  );
};

export default AgentProfile;