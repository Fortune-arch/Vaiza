import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useLandlord } from "../../contexts/LandlordContext";
import { StatusChip } from "../../components/landlord/StatusChip";
import StopManagingDialog from "../../components/landlord/StopManagingDialog";

const DetailItem = ({ label, value }) => (
  <div>
    <p className="text-[11px] text-muted/70 font-medium">{label}</p>
    <p className="text-sm font-semibold text-ink mt-0.5">{value}</p>
  </div>
);

const LandlordPropertyDetail = () => {
  const { id } = useParams();
  const { properties, selfAgent, updateProperty, removeProperty, stopManagingProperty, attachSelfToProperty } = useLandlord();
  const navigate = useNavigate();
  const [activePhoto, setActivePhoto] = useState(0);
  const [confirmingRemove, setConfirmingRemove] = useState(false);
  const [confirmingStop, setConfirmingStop] = useState(false);
  const [confirmingAttach, setConfirmingAttach] = useState(false);

  const property = properties.find((p) => p.id === id);

  if (!property) {
    return <Navigate to="/landlord/properties" replace />;
  }

  const photos = property.photos?.length ? property.photos : [property.image];
  const isListed = property.status === "listed";
  const isSelfManaged = !!selfAgent && property.agent === selfAgent.name;

  const toggleStatus = () => {
    updateProperty(property.id, { status: isListed ? "unlisted" : "listed" });
  };

  const onRemove = () => {
    if (!confirmingRemove) {
      setConfirmingRemove(true);
      return;
    }
    removeProperty(property.id);
    navigate("/landlord/properties");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link
          to="/landlord/properties"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-ink transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Properties
        </Link>
        <button
          onClick={onRemove}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold ring-1 transition-colors ${
            confirmingRemove ? "bg-error text-white ring-error" : "text-error ring-error/30 hover:bg-error/5"
          }`}
        >
          {confirmingRemove ? "Tap to confirm" : "Remove property"}
        </button>
      </div>

      {/* Gallery */}
      <div className="bg-white rounded-2xl ring-1 ring-border/60 p-4 sm:p-5">
        <div className="relative rounded-xl overflow-hidden h-60 sm:h-80">
          <img src={photos[activePhoto]} alt={property.title} className="w-full h-full object-cover" />
          <div className="absolute top-3 right-3">
            <StatusChip status={property.status} />
          </div>
        </div>
        {photos.length > 1 && (
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {photos.map((src, i) => (
              <button
                key={i}
                onClick={() => setActivePhoto(i)}
                className={`w-16 h-12 rounded-lg overflow-hidden shrink-0 ring-2 transition-all ${
                  i === activePhoto ? "ring-primary" : "ring-transparent opacity-70 hover:opacity-100"
                }`}
                aria-label={`Photo ${i + 1}`}
              >
                <img src={src} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Title + key facts */}
      <div className="bg-white rounded-2xl p-6 ring-1 ring-border/60">
        <h1 className="font-display font-bold text-2xl text-ink">{property.title}</h1>
        <p className="mt-1.5 text-sm text-muted flex items-center gap-1.5">
          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          {property.address || property.location}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3">
          <div>
            <p className="text-[11px] text-muted/70 font-medium">Rent</p>
            <p className="text-xl font-bold text-primary">{property.rent}</p>
          </div>
          <DetailItem label="Type" value={property.type || "—"} />
          <DetailItem label="Bedrooms" value={property.beds ?? "—"} />
          <DetailItem label="Bathrooms" value={property.baths ?? "—"} />
          <DetailItem label="Location" value={property.location} />
        </div>

        {property.description && (
          <div className="mt-5 pt-5 border-t border-border/60">
            <p className="text-sm text-muted leading-relaxed">{property.description}</p>
          </div>
        )}

        {property.amenities?.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {property.amenities.map((a) => (
              <span
                key={a}
                className="inline-flex items-center gap-1 rounded-full bg-primary/10 text-primary px-3 py-1.5 text-xs font-semibold"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                {a}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Listing status / agent */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-6 ring-1 ring-border/60">
          <h2 className="font-display font-bold text-lg text-ink">Listing Status</h2>
          {isListed ? (
            <p className="mt-3 text-sm text-muted">
              This property is <span className="font-semibold text-ink">listed for rent</span> and open to
              inspection requests from prospective tenants.
            </p>
          ) : (
            <p className="mt-3 text-sm text-muted">
              This property is <span className="font-semibold text-ink">not currently on the market</span>.
              It won&apos;t receive inspection requests until you list it again.
            </p>
          )}
          <button
            onClick={toggleStatus}
            className={`mt-5 w-full rounded-xl py-3 text-sm font-semibold transition-colors ${
              isListed
                ? "ring-1 ring-border text-ink hover:bg-background"
                : "btn-primary"
            }`}
          >
            {isListed ? "Unlist Property" : "List for Rent"}
          </button>
        </div>

        <div className="bg-white rounded-2xl p-6 ring-1 ring-border/60">
          <h2 className="font-display font-bold text-lg text-ink">Managing Agent</h2>
          {property.agent ? (
            <div className="mt-4 flex items-center gap-3">
              <img
                src={property.agentPhoto}
                alt={property.agent}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-border"
              />
              <div>
                <p className="font-semibold text-ink flex items-center gap-1.5">
                  {property.agent}
                  {isSelfManaged && (
                    <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold text-primary bg-primary/10 ring-1 ring-primary/20">
                      You
                    </span>
                  )}
                </p>
                <p className="text-xs text-success font-medium mt-0.5 flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Verified
                </p>
              </div>
            </div>
          ) : (
            <p className="mt-3 text-sm text-muted">
              No agent assigned yet.{" "}
              {selfAgent ? (
                <span className="font-semibold text-ink">You</span>
              ) : (
                <>
                  <Link to="/landlord/agents" className="font-semibold text-primary hover:underline">
                    Invite an agent
                  </Link>{" "}
                  to manage this property.
                </>
              )}
            </p>
          )}

          {isSelfManaged ? (
            <button
              onClick={() => setConfirmingStop(true)}
              className="mt-4 w-full rounded-xl ring-1 ring-error/30 text-error text-sm font-semibold py-2.5 hover:bg-error/5 transition-colors"
            >
              Stop managing this property
            </button>
          ) : selfAgent ? (
            <button
              onClick={() => (property.agent ? setConfirmingAttach(true) : attachSelfToProperty(property.id))}
              className="mt-4 w-full btn-primary py-2.5 text-sm"
            >
              Manage this property as your own agent
            </button>
          ) : (
            <Link
              to={`/landlord/agents/self-agent?attach=${property.id}&next=${encodeURIComponent(`/landlord/properties/${property.id}`)}`}
              className="mt-4 w-full inline-flex items-center justify-center rounded-xl ring-1 ring-primary/40 text-primary text-sm font-semibold py-2.5 hover:bg-primary/5 transition-colors"
            >
              Become your own agent for this property
            </Link>
          )}
        </div>
      </div>

      {confirmingAttach && (
        <div className="modal-overlay" onClick={() => setConfirmingAttach(false)}>
          <div className="modal-content text-center" onClick={(e) => e.stopPropagation()}>
            <div className="w-14 h-14 mx-auto rounded-full bg-warning/10 flex items-center justify-center">
              <svg className="w-7 h-7 text-warning" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="mt-4 font-display font-bold text-xl text-ink">Detach {property.agent}?</h3>
            <p className="mt-2 text-sm text-muted">
              This property is currently managed by{" "}
              <span className="font-semibold text-ink">{property.agent}</span>. Manage it yourself
              instead? They&apos;ll be detached from this property.
            </p>
            <button
              onClick={() => {
                attachSelfToProperty(property.id);
                setConfirmingAttach(false);
              }}
              className="mt-6 w-full btn-primary py-3 text-sm"
            >
              Yes, manage it myself
            </button>
            <button onClick={() => setConfirmingAttach(false)} className="mt-2 w-full btn-secondary py-3 text-sm">
              Cancel
            </button>
          </div>
        </div>
      )}

      {confirmingStop && (
        <StopManagingDialog
          title="Stop managing this property?"
          message="What should happen to this property?"
          managed={[property]}
          onConfirm={(mode) => {
            stopManagingProperty(property.id, mode);
            setConfirmingStop(false);
          }}
          onCancel={() => setConfirmingStop(false)}
        />
      )}
    </div>
  );
};

export default LandlordPropertyDetail;