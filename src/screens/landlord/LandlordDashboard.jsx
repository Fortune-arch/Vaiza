import { Link, useNavigate } from "react-router-dom";
import { useLandlord } from "../../contexts/LandlordContext";
import { StatusChip } from "../../components/landlord/StatusChip";

const StatCard = ({ icon, label, value, note }) => (
  <div className="bg-white rounded-2xl p-5 ring-1 ring-border/60">
    <div className="flex items-center justify-between">
      <p className="text-sm font-medium text-muted">{label}</p>
      <span className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
        <svg className="w-4.5 h-4.5 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          {icon}
        </svg>
      </span>
    </div>
    <p className="mt-3 font-display font-bold text-2xl sm:text-[28px] text-ink leading-none">{value}</p>
    <p className="mt-2 text-xs text-muted/80">{note}</p>
  </div>
);

const statIcons = {
  total: <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />,
  listed: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />,
  unlisted: <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />,
};

const actionIcons = {
  plus: <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />,
  building: statIcons.total,
  badge: statIcons.listed,
};

const Donut = ({ pct, color }) => {
  const r = 52;
  const c = 2 * Math.PI * r;
  const dash = (pct / 100) * c;
  return (
    <svg viewBox="0 0 140 140" className="w-40 h-40 -rotate-90">
      <circle cx="70" cy="70" r={r} fill="none" stroke="var(--color-border)" strokeWidth="16" />
      <circle
        cx="70"
        cy="70"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="16"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${c - dash}`}
      />
      <text
        x="70"
        y="70"
        textAnchor="middle"
        dominantBaseline="central"
        transform="rotate(90 70 70)"
        fill="var(--color-ink)"
        fontSize="26"
        fontWeight="700"
      >
        {pct}%
      </text>
    </svg>
  );
};

const LandlordDashboard = () => {
  const { profile, properties, agents, activities, attention, selfAgent } = useLandlord();
  const navigate = useNavigate();

  if (properties.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-24 px-4 text-center">
        <div className="w-16 h-16 mx-auto rounded-3xl bg-primary/10 flex items-center justify-center">
          <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <h1 className="mt-5 font-display font-bold text-2xl text-ink">Add your first property</h1>
        <p className="mt-2 text-muted text-sm">
          Start managing your properties and staying on top of everything in one place.
        </p>
        <Link to="/landlord/properties/new" className="mt-6 inline-block btn-primary text-sm py-3 px-6">
          Add Property
        </Link>
      </div>
    );
  }

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const firstName = (profile?.name || "Landlord").split(" ")[0];

  const total = properties.length;
  const listed = properties.filter((p) => p.status === "listed").length;
  const unlisted = properties.filter((p) => p.status === "unlisted").length;
  const listedPct = total ? Math.round((listed / total) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink">
            {greeting}, {firstName}
          </h1>
          <p className="mt-1 text-muted text-sm">
            Here&apos;s an overview of your properties and agents.
          </p>
        </div>
        <Link to="/landlord/properties/new" className="btn-primary py-3 px-6 text-sm shrink-0 w-fit">
          + Add Property
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={statIcons.total}
          label="Total Properties"
          value={total}
          note={`${listed} of ${total} currently listed`}
        />
        <StatCard icon={statIcons.listed} label="Listed" value={listed} note={`${listedPct}% of your portfolio`} />
        <StatCard icon={statIcons.unlisted} label="Unlisted" value={unlisted} note={`${unlisted} not on the market`} />
        <StatCard icon={statIcons.listed} label="Listed for Rent" value={listed} note={`${listed} open to inspection requests`} />
      </div>

      {/* Self-agent banner */}
      {selfAgent ? (
        <div className="rounded-2xl bg-success/10 ring-1 ring-success/20 px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <svg className="w-6 h-6 text-success shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-ink">You&apos;re managing as your own agent</p>
            <p className="text-xs text-muted mt-0.5">
              Agent invites are disabled while you&apos;re the active agent.
            </p>
          </div>
          <Link to="/landlord/agents/self-agent" className="text-sm font-semibold text-success hover:underline shrink-0">
            Manage agent profile
          </Link>
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-2xl bg-primary/10 ring-1 ring-primary/20 px-5 py-5 sm:px-7 sm:py-6">
          <div className="absolute inset-y-0 left-0 w-1.5 bg-primary" />
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <div className="w-12 h-12 rounded-2xl bg-white ring-1 ring-primary/20 flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="font-display font-bold text-lg text-ink">Don&apos;t need agents?</h2>
              <p className="mt-0.5 text-sm text-muted">
                Manage your properties yourself as an agent — no extra verification needed.
              </p>
            </div>
            <Link to="/landlord/agents/self-agent" className="btn-primary py-3 px-6 text-sm shrink-0 w-fit">
              Manage property
            </Link>
          </div>
        </div>
      )}

      {/* Listing breakdown + Agents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-6 ring-1 ring-border/60">
          <h2 className="font-display font-bold text-lg text-ink">Listing Status</h2>
          <div className="mt-5 flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
            <div className="shrink-0">
              <Donut pct={listedPct} color="var(--color-primary)" />
            </div>
            <div className="w-full space-y-3">
              {[
                { label: "Listed", value: listed, dot: "bg-[#2563eb]" },
                { label: "Unlisted", value: unlisted, dot: "bg-muted" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${row.dot}`} />
                    <span className="text-sm text-muted">{row.label}</span>
                  </div>
                  <span className="text-sm font-semibold text-ink">{row.value}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-border">
                <p className="text-xs text-muted/80">
                  {listedPct}% of your properties are currently listed for rent.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 ring-1 ring-border/60">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-ink">Your Agents</h2>
            <Link to="/landlord/agents" className="text-sm font-semibold text-primary hover:underline">
              View Agents
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {selfAgent && (
              <div className="flex items-center gap-4 rounded-2xl ring-1 ring-primary/25 bg-primary/5 p-4">
                <img src={selfAgent.photo} alt={selfAgent.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-ink text-sm flex items-center gap-1.5">
                    {selfAgent.name}
                    <span className="inline-flex items-center text-[10px] font-semibold text-primary bg-primary/10 px-1.5 py-0.5 rounded-full">
                      You
                    </span>
                  </p>
                  <p className="text-xs text-muted mt-0.5">
                    You manage this as your own agent · Verified Agent
                  </p>
                </div>
              </div>
            )}
            {agents.length === 0 && !selfAgent ? (
              <p className="text-sm text-muted">No agents yet. Invite your first agent to get started.</p>
            ) : (
              agents.map((ag) => (
                <div key={ag.id} className="flex items-center gap-4 rounded-2xl ring-1 ring-border/60 p-4">
                  <img src={ag.photo} alt={ag.name} className="w-12 h-12 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-ink text-sm flex items-center gap-1.5">
                      {ag.name}
                      {ag.verified && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-success bg-success/10 px-1.5 py-0.5 rounded-full">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Verified Agent
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-muted mt-0.5">
                      {ag.properties} properties managed{ag.rating > 0 ? ` · ${ag.rating} ★` : " · Pending approval"}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* My Properties */}
      <div className="bg-white rounded-2xl ring-1 ring-border/60 overflow-hidden">
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <h2 className="font-display font-bold text-lg text-ink">My Properties</h2>
          <Link to="/landlord/properties" className="text-sm font-semibold text-primary hover:underline">
            View all
          </Link>
        </div>

        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] font-semibold text-muted/70 uppercase tracking-wider border-y border-border bg-background/60">
                <th className="px-6 py-3">Property</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Rent</th>
                <th className="px-6 py-3">Agent</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-border/60 last:border-0 hover:bg-background/40 transition-colors cursor-pointer"
                  onClick={() => navigate(`/landlord/properties/${p.id}`)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.title} className="w-12 h-9 rounded-lg object-cover ring-1 ring-border" />
                      <span className="font-semibold text-ink">{p.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-muted">{p.location}</td>
                  <td className="px-4 py-4"><StatusChip status={p.status} /></td>
                  <td className="px-4 py-4 font-semibold text-ink">{p.rent}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <img src={p.agentPhoto} alt={p.agent} className="w-7 h-7 rounded-full object-cover" />
                      <span className="text-muted">{p.agent}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden divide-y divide-border/60">
          {properties.map((p) => (
            <div key={p.id} className="p-5">
              <div className="flex gap-4">
                <img src={p.image} alt={p.title} className="w-24 h-20 rounded-xl object-cover ring-1 ring-border shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-ink text-sm leading-snug">{p.title}</h3>
                    <StatusChip status={p.status} />
                  </div>
                  <p className="text-xs text-muted mt-1">{p.location}</p>
                  <p className="text-sm font-semibold text-primary mt-2">{p.rent}</p>
                </div>
              </div>
              <Link
                to={`/landlord/properties/${p.id}`}
                className="mt-4 w-full inline-flex items-center justify-center rounded-xl ring-1 ring-border text-ink text-xs font-semibold py-2.5 hover:bg-background transition-colors"
              >
                View Property
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl p-6 ring-1 ring-border/60">
        <h2 className="font-display font-bold text-lg text-ink">Recent Activity</h2>
        <ul className="mt-4 space-y-4">
          {activities.map((a) => (
            <li key={a.id} className="flex items-start gap-3">
              <span className="mt-1.5 w-2 h-2 rounded-full bg-primary/40 shrink-0" />
              <div className="min-w-0">
                <p className="text-sm text-ink leading-snug">{a.text}</p>
                <p className="text-[11px] text-muted/70 mt-0.5">{a.time}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Attention + Quick Actions + Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-6 ring-1 ring-border/60">
          <h2 className="font-display font-bold text-lg text-ink">Needs Your Attention</h2>
          {attention.length === 0 ? (
            <div className="mt-5 text-center py-6">
              <div className="w-12 h-12 mx-auto rounded-full bg-success/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="mt-3 font-semibold text-ink text-sm">Everything looks good</p>
              <p className="mt-1 text-xs text-muted">There&apos;s nothing that needs your attention right now.</p>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {attention.map((a) => (
                <li key={a.id} className="flex items-start gap-3 rounded-xl bg-warning/5 ring-1 ring-warning/15 p-3.5">
                  <svg className="w-4.5 h-4.5 text-warning shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <p className="text-sm text-ink leading-snug">{a.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 ring-1 ring-border/60">
          <h2 className="font-display font-bold text-lg text-ink">Quick Actions</h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[{ label: "Add Property", to: "/landlord/properties/new", icon: "plus" }, { label: "View Properties", to: "/landlord/properties", icon: "building" }, { label: "Manage Agents", to: "/landlord/agents", icon: "badge" }].map((q) => (
              <Link
                key={q.label}
                to={q.to}
                className="flex items-center gap-2.5 rounded-xl ring-1 ring-border px-3.5 py-3 text-sm font-medium text-ink hover:bg-background hover:ring-border transition-colors"
              >
                <svg className="w-4.5 h-4.5 text-primary shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  {actionIcons[q.icon]}
                </svg>
                {q.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 ring-1 ring-border/60">
          <h2 className="font-display font-bold text-lg text-ink">Profile</h2>
          <div className="mt-4 flex items-center gap-4">
            <img src={profile?.photo} alt={profile?.name} className="w-16 h-16 rounded-full object-cover ring-2 ring-border" />
            <div>
              <p className="font-semibold text-ink">{profile?.name}</p>
              <p className="text-xs text-success font-medium mt-0.5 flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Verified Landlord
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="bg-background rounded-xl p-3 text-center">
              <p className="font-display font-bold text-ink">{total}</p>
              <p className="text-[11px] text-muted">Properties</p>
            </div>
            <div className="bg-background rounded-xl p-3 text-center">
              <p className="font-display font-bold text-ink">{listed}</p>
              <p className="text-[11px] text-muted">Listed</p>
            </div>
          </div>
          <Link to="/landlord/profile" className="mt-4 w-full inline-flex items-center justify-center rounded-xl ring-1 ring-border text-sm font-semibold text-ink py-2.5 hover:bg-background transition-colors">
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandlordDashboard;