import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAgent } from "../../contexts/AgentContext";
import { feeCeiling, formatFee } from "../../utils/fees";
import { getAgentOffer } from "../../data/agentOffers";

const OfferDetail = () => {
  const { offerId } = useParams();
  const navigate = useNavigate();
  const { attachProperty } = useAgent();
  const offer = getAgentOffer(offerId);
  const [activePhoto, setActivePhoto] = useState(0);
  const [accepting, setAccepting] = useState(false);

  if (!offer) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center">
        <h1 className="font-display font-bold text-2xl text-ink">Offer not found</h1>
        <p className="mt-2 text-muted text-sm">This attachment offer may have expired or been withdrawn.</p>
        <Link to="/agent/attach" className="mt-6 inline-block btn-primary text-sm">Back to offers</Link>
      </div>
    );
  }

  const ceiling = feeCeiling(offer.propertyType);

  const handleAccept = () => {
    setAccepting(true);
    // eslint-disable-next-line react-hooks/purity
    const id = `al-${Date.now()}`;
    attachProperty({
      id,
      title: `${offer.propertyType}, ${offer.area}`,
      propertyType: offer.propertyType,
      price: offer.rentPrice,
      rentLabel: offer.rentLabel,
      landlordName: offer.landlordName,
      inspectionFee: ceiling,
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
    <div className="max-w-4xl mx-auto">
      <Link
        to="/agent/attach"
        state={{ tab: "offers" }}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Attachment offers
      </Link>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-6 lg:gap-8">
        {/* LEFT: property details */}
        <div>
          {/* Gallery */}
          <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-border">
            <img src={offer.photos[activePhoto]} alt={offer.propertyType} className="w-full h-full object-cover" />
            <span className="absolute top-4 left-4 bg-accent text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
              {offer.propertyType}
            </span>
          </div>
          {offer.photos.length > 1 && (
            <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
              {offer.photos.map((p, i) => (
                <button
                  key={i}
                  onClick={() => setActivePhoto(i)}
                  className={`shrink-0 w-24 h-16 rounded-xl overflow-hidden ring-2 transition-all ${
                    activePhoto === i ? "ring-primary opacity-100" : "ring-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={p} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* About */}
          <div className="mt-5 bg-white rounded-3xl p-6 ring-1 ring-border/60">
            <h2 className="font-display font-bold text-lg text-ink">About this property</h2>
            <p className="mt-3 text-muted leading-relaxed">{offer.description}</p>

            <h3 className="mt-6 font-display font-bold text-base text-ink">Features &amp; amenities</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {offer.amenities.map((a) => (
                <span
                  key={a}
                  className="inline-flex items-center gap-1.5 bg-background ring-1 ring-border text-ink text-sm px-3.5 py-1.5 rounded-full"
                >
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {a}
                </span>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="mt-5 bg-white rounded-3xl p-6 ring-1 ring-border/60">
            <h2 className="font-display font-bold text-lg text-ink">Location</h2>
            <p className="mt-3 text-muted leading-relaxed">{offer.address}</p>
            <p className="mt-1 text-muted/70 text-sm">Area: {offer.area}, {offer.city}</p>
          </div>
        </div>

        {/* RIGHT: summary + decision */}
        <div>
          <div className="lg:sticky lg:top-6 bg-white rounded-3xl p-6 ring-1 ring-border/60 shadow-sm">
            <p className="text-[11px] font-semibold text-accent uppercase tracking-wider">
              Attachment offer · {offer.requestedAt}
            </p>
            <h1 className="mt-1 font-display font-bold text-xl text-ink">
              {offer.area}, {offer.city}
            </h1>
            <p className="mt-1 text-muted text-sm">Listed by {offer.landlordName}</p>

            <div className="mt-4 flex items-baseline gap-2">
              <p className="font-display font-bold text-2xl text-primary">{formatFee(offer.rentPrice)}</p>
              <span className="text-muted/70 text-sm">/ month</span>
            </div>
            <p className="text-muted/70 text-sm">{offer.rentLabel} · {offer.size.toLocaleString()} sqft</p>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { label: "Beds", value: offer.beds || "—" },
                { label: "Baths", value: offer.baths || "—" },
                { label: "Type", value: offer.propertyType.replace("-", " ") },
              ].map((s) => (
                <div key={s.label} className="bg-background rounded-2xl p-3 text-center">
                  <p className="font-display font-bold text-sm text-ink">{s.value}</p>
                  <p className="text-[11px] text-muted">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 bg-accent/10 ring-1 ring-accent/30 rounded-xl px-4 py-3">
              <svg className="w-5 h-5 text-warning shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m-3-3v3m0 11v-5M9 12h6M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <div>
                <p className="text-xs text-muted">Inspection fee cap</p>
                <p className="font-semibold text-ink text-sm">{formatFee(ceiling)}</p>
              </div>
            </div>
            <p className="mt-2 text-[11px] text-muted/70">
              Once you accept, you manage this property's inspections and set the fee at or below this cap.
            </p>

            <button onClick={handleAccept} disabled={accepting} className="mt-5 w-full btn-primary py-3.5 text-sm">
              {accepting ? "Attaching…" : "Accept & Manage Inspections"}
            </button>
            <Link
              to="/agent/attach"
              state={{ tab: "offers" }}
              className="mt-3 block w-full rounded-xl bg-white ring-1 ring-border py-3 text-sm font-semibold text-ink text-center hover:bg-background transition-colors"
            >
              Decline offer
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferDetail;