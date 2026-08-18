import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAgent } from "../../contexts/AgentContext";
import { feeCeiling, formatFee } from "../../utils/fees";
import { AGENT_OFFERS, loadOffers } from "../../data/agentOffers";

const AttachProperty = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { attachProperty } = useAgent();
  const [tab, setTab] = useState(location.state?.tab === "offers" ? "offers" : "code"); // code | offers
  const [offers, setOffers] = useState(AGENT_OFFERS);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [attached, setAttached] = useState(false);

  useEffect(() => {
    loadOffers().then(setOffers);
  }, []);

  const handleEnterCode = (e) => {
    e.preventDefault();
    if (!/^[A-Z0-9]{4,10}$/i.test(code)) {
      setError("Enter a valid invite code (e.g. INV-12345).");
      return;
    }
    setError("");
    const id = `al-${Date.now()}`;
    attachProperty({
      id,
      title: "New property (invite)",
      propertyType: "1-2 bed",
      price: 0,
      rentLabel: "Rent set by landlord",
      landlordName: `Landlord ${code.slice(0, 4)}`,
      inspectionFee: feeCeiling("1-2 bed"),
      city: "Aba",
      area: "—",
      photos: [],
      description: "",
      status: "pending",
    });
    setAttached(true);
    setTimeout(() => navigate("/agent/properties"), 700);
  };

  const handleAcceptOffer = (offer) => {
    // eslint-disable-next-line react-hooks/purity
    const id = `al-${Date.now()}`;
    attachProperty({
      id,
      title: `${offer.propertyType}, ${offer.area}`,
      propertyType: offer.propertyType,
      price: offer.rentPrice,
      rentLabel: offer.rentLabel,
      landlordName: offer.landlordName,
      inspectionFee: feeCeiling(offer.propertyType),
      city: offer.city,
      area: offer.area,
      address: offer.address,
      photos: offer.photos,
      description: offer.description,
      status: "attached",
    });
    navigate("/agent/properties");
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Link
        to="/agent/properties"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        My properties
      </Link>

      <h1 className="mt-5 font-display font-bold text-2xl sm:text-3xl text-ink">Attach to a property</h1>
      <p className="mt-1 text-muted text-sm">
        Landlords list their properties on Vaiza — agents get tied to a property to manage its inspections. Attach with
        the landlord's invite code or accept their offer. Rent and listing content stay with the landlord.
      </p>

      {/* Tabs */}
      <div className="mt-6 bg-white rounded-2xl p-1.5 ring-1 ring-border/60 inline-flex">
        <button
          onClick={() => setTab("code")}
          className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
            tab === "code" ? "bg-primary text-white" : "text-muted hover:bg-background"
          }`}
        >
          Path A · Enter Invite Code
        </button>
        <button
          onClick={() => setTab("offers")}
          className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
            tab === "offers" ? "bg-primary text-white" : "text-muted hover:bg-background"
          }`}
        >
          Path B · Browse Offers
        </button>
      </div>

      {/* Path A */}
      {tab === "code" && (
        <div className="mt-4 bg-white rounded-3xl p-6 sm:p-8 ring-1 ring-border/60 shadow-sm">
          <p className="text-sm text-muted">
            Enter the invite code the landlord gave you to be tied to their property. Once attached, you manage the
            inspections and set the inspection fee within the property-type cap.
          </p>
          <form onSubmit={handleEnterCode} className="mt-5">
            <input
              type="text"
              value={code}
              onChange={(e) => {
                setCode(e.target.value.toUpperCase());
                setError("");
              }}
              placeholder="INV-12345"
              className="w-full rounded-xl border border-border px-4 py-3.5 text-sm text-center tracking-widest outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-shadow uppercase"
            />
            {error && <p className="mt-2 text-xs text-error">{error}</p>}
            <button type="submit" disabled={attached} className="mt-4 w-full btn-primary py-3.5 text-sm">
              {attached ? "Attached — opening properties…" : "Attach Property"}
            </button>
          </form>
        </div>
      )}

      {/* Path B */}
      {tab === "offers" && (
        <div className="mt-4 space-y-4">
          {offers.map((offer) => (
            <div key={offer.id} className="bg-white rounded-2xl p-5 ring-1 ring-border/60">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold text-accent uppercase tracking-wider">{offer.propertyType}</p>
                  <h3 className="font-semibold text-ink text-sm mt-0.5">{offer.area}, {offer.city}</h3>
                  <p className="text-xs text-muted mt-0.5">
                    Listed by {offer.landlordName} · {offer.requestedAt}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-bold text-ink text-sm">{offer.rentLabel}</p>
                  <p className="text-xs text-muted">≈ {formatFee(offer.rentPrice)}/mo</p>
                  <p className="text-xs text-muted">Fee cap {formatFee(feeCeiling(offer.propertyType))}</p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button onClick={() => handleAcceptOffer(offer)} className="flex-1 btn-primary text-xs py-2.5 px-4">
                  Accept & Manage Inspections
                </button>
                <Link
                  to={`/agent/attach/offers/${offer.id}`}
                  className="flex-1 inline-flex items-center justify-center rounded-xl ring-1 ring-border text-ink text-xs font-semibold py-2.5 px-4 hover:bg-background transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AttachProperty;