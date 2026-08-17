import { useState } from "react";
import { Link } from "react-router-dom";
import { useAgent } from "../../contexts/AgentContext";
import { feeCeiling, formatFee, MAX_INSPECTION_FEE } from "../../utils/fees";

const PROPERTY_STATUS = {
  attached: { label: "Attached", cls: "bg-success/10 text-success" },
  pending: { label: "Pending confirmation", cls: "bg-warning/10 text-warning" },
};

const FeeEditor = ({ property }) => {
  const { updateProperty } = useAgent();
  const ceiling = feeCeiling(property.propertyType);
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(String(property.inspectionFee));
  const [error, setError] = useState("");

  const handleChange = (raw) => {
    const num = Number(raw);
    if (!Number.isNaN(num) && num > ceiling) {
      setValue(String(ceiling));
      setError("");
      return;
    }
    setValue(raw);
    setError("");
  };

  const handleSave = () => {
    const num = Number(value);
    if (!Number.isNaN(num) && num > 0 && num <= ceiling) {
      updateProperty(property.id, { inspectionFee: num });
      setEditing(false);
    } else {
      setError(`Enter a fee between ₦1 and ₦${ceiling.toLocaleString("en-NG")}.`);
    }
  };

  if (!editing) {
    return (
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-ink">{formatFee(property.inspectionFee)}</p>
          <p className="text-[11px] text-muted/70">Max {formatFee(ceiling)} for {property.propertyType}</p>
        </div>
        <button
          onClick={() => setEditing(true)}
          className="shrink-0 text-xs font-semibold text-primary hover:underline"
        >
          Edit fee
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          inputMode="numeric"
          placeholder="₦"
          className="w-32 rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-primary"
        />
        <button onClick={handleSave} className="btn-primary text-xs py-2 px-3.5 shrink-0">
          Save
        </button>
        <button onClick={() => { setEditing(false); setError(""); setValue(String(property.inspectionFee)); }} className="btn-ghost text-xs py-2 px-2 shrink-0">
          Cancel
        </button>
      </div>
      <p className="mt-1.5 text-[11px] text-muted/70">
        Cap: {formatFee(ceiling)} for {property.propertyType} · never above {formatFee(MAX_INSPECTION_FEE)}
      </p>
      {error && <p className="mt-1 text-[11px] text-error">{error}</p>}
    </div>
  );
};

const MyProperties = () => {
  const { properties } = useAgent();

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink">My Properties</h1>
          <p className="mt-1 text-muted text-sm">
            Properties listed by landlords that you're engaged on. Rent and listing content belong to the landlord —
            you manage inspections and set the inspection fee.
          </p>
        </div>
        <Link to="/agent/attach" className="btn-secondary text-xs sm:text-sm py-2.5 px-4 shrink-0">
          Attach to Property
        </Link>
      </div>

      {properties.length === 0 ? (
        <div className="mt-8 text-center py-16 bg-white rounded-3xl ring-1 ring-border/60">
          <div className="w-16 h-16 mx-auto rounded-full bg-background flex items-center justify-center">
            <svg className="w-8 h-8 text-muted/70" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h3 className="mt-4 font-display font-semibold text-ink text-lg">No properties yet</h3>
          <p className="mt-1 text-muted text-sm">
            Landlords list their properties on Vaiza. Get tied to one with an invite code or by accepting a landlord's offer.
          </p>
          <Link to="/agent/attach" className="mt-6 inline-block btn-primary text-sm">Attach to Property</Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {properties.map((p) => {
            const s = PROPERTY_STATUS[p.status] || PROPERTY_STATUS.pending;
            return (
              <div key={p.id} className="bg-white rounded-2xl overflow-hidden ring-1 ring-border/60 hover:shadow-lg transition-shadow flex flex-col">
                {p.photos.length > 0 ? (
                  <img src={p.photos[0]} alt={p.title} className="w-full h-36 object-cover" />
                ) : (
                  <div className="w-full h-36 border-b border-dashed border-border bg-background/50 flex items-center justify-center">
                    <p className="text-xs text-muted/70">Awaiting landlord photos</p>
                  </div>
                )}
                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-accent uppercase tracking-wider">{p.propertyType}</p>
                      <h3 className="font-semibold text-ink text-sm truncate mt-0.5">{p.title}</h3>
                      <p className="text-xs text-muted truncate">{p.area}, {p.city}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${s.cls}`}>{s.label}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <p className="font-bold text-ink text-sm">{p.rentLabel}</p>
                  </div>
                  <p className="mt-0.5 text-xs text-muted">
                    Listed by <span className="font-semibold text-ink">{p.landlordName}</span>
                  </p>
                  <div className="mt-4 pt-3 border-t border-border/60">
                    <FeeEditor property={p} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyProperties;