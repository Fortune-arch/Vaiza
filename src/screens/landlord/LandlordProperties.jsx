import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useLandlord } from "../../contexts/LandlordContext";
import { StatusChip } from "../../components/landlord/StatusChip";
import StopManagingDialog from "../../components/landlord/StopManagingDialog";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "listed", label: "Listed" },
  { key: "unlisted", label: "Unlisted" },
];

const LandlordProperties = () => {
  const { properties, selfAgent, stopManagingProperty } = useLandlord();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [stopTarget, setStopTarget] = useState(null);

  const counts = useMemo(
    () => ({
      all: properties.length,
      listed: properties.filter((p) => p.status === "listed").length,
      unlisted: properties.filter((p) => p.status === "unlisted").length,
    }),
    [properties]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return properties.filter((p) => {
      const matchFilter = filter === "all" || p.status === filter;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        (p.address || "").toLowerCase().includes(q);
      return matchFilter && matchQuery;
    });
  }, [properties, query, filter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink">Properties</h1>
          <p className="mt-1 text-muted text-sm">
            {counts.all === 0
              ? "No properties in your portfolio yet."
              : `${counts.all} propert${counts.all === 1 ? "y" : "ies"} in your portfolio.`}
          </p>
        </div>
        <Link to="/landlord/properties/new" className="btn-primary py-3 px-6 text-sm shrink-0 w-fit">
          + Add Property
        </Link>
      </div>

      {/* Search + filters */}
      <div className="space-y-3">
        <div className="relative max-w-md">
          <svg
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-muted"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or location..."
            className="w-full rounded-xl bg-white ring-1 ring-border pl-10 pr-4 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-primary/30 transition-shadow placeholder:text-muted/60"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold ring-1 transition-colors ${
                  active
                    ? "bg-primary text-white ring-primary"
                    : "bg-white text-muted ring-border hover:text-ink hover:ring-border"
                }`}
              >
                {f.label}
                <span
                  className={`rounded-full px-1.5 text-[10px] font-bold ${
                    active ? "bg-white/20 text-white" : "bg-background text-muted"
                  }`}
                >
                  {counts[f.key]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl ring-1 ring-border/60 px-6 py-16 text-center">
          <div className="w-14 h-14 mx-auto rounded-3xl bg-background flex items-center justify-center">
            <svg className="w-7 h-7 text-muted" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h2 className="mt-4 font-display font-bold text-lg text-ink">
            {properties.length === 0 ? "No properties yet" : "No matching properties"}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {properties.length === 0
              ? "Add your first property to start managing your portfolio."
              : "Try a different search or filter."}
          </p>
          {properties.length === 0 && (
            <Link to="/landlord/properties/new" className="mt-5 inline-block btn-primary text-sm py-3 px-6">
              Add Property
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((p) => {
            const isSelfManaged = !!selfAgent && p.agent === selfAgent.name;
            return (
              <div
                key={p.id}
                className="group bg-white rounded-2xl ring-1 ring-border/60 overflow-hidden hover:ring-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <Link to={`/landlord/properties/${p.id}`} className="block">
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3">
                      <StatusChip status={p.status} />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-ink leading-snug">{p.title}</h3>
                    <p className="text-xs text-muted mt-1 flex items-center gap-1">
                      <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      {p.location}
                    </p>
                  </div>
                </Link>
                <div className="px-5 pb-5">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[11px] text-muted/70 font-medium">Rent</p>
                      <p className="text-sm font-bold text-primary">{p.rent}</p>
                    </div>
                    <div className="text-right min-w-0">
                      <p className="text-[11px] text-muted/70 font-medium">Agent</p>
                      <p className="text-xs text-ink font-medium truncate">
                        {p.agent ? (
                          <span className="inline-flex items-center gap-1">
                            {p.agent}
                            {isSelfManaged && (
                              <span className="inline-flex items-center rounded-full px-1.5 py-0.5 text-[9px] font-bold text-primary bg-primary/10 ring-1 ring-primary/20">
                                You
                              </span>
                            )}
                          </span>
                        ) : (
                          "Not assigned"
                        )}
                      </p>
                    </div>
                  </div>
                  {isSelfManaged && (
                    <button
                      onClick={() => setStopTarget(p)}
                      className="mt-3 w-full rounded-xl ring-1 ring-error/30 text-error text-xs font-semibold py-2.5 hover:bg-error/5 transition-colors"
                    >
                      Stop managing
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {stopTarget && (
        <StopManagingDialog
          title="Stop managing this property?"
          message="What should happen to this property?"
          managed={[stopTarget]}
          onConfirm={(mode) => {
            stopManagingProperty(stopTarget.id, mode);
            setStopTarget(null);
          }}
          onCancel={() => setStopTarget(null)}
        />
      )}
    </div>
  );
};

export default LandlordProperties;