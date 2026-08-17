import { useEffect, useMemo, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import ListingCard from "../components/shared/ListingCard";
import { getListing, listings, formatPrice } from "../data/listings";
import { useAuth } from "../contexts/AuthContext";
import { useTenant } from "../contexts/TenantContext";

const ListingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isSaved, toggleSave } = useTenant();

  const listing = getListing(id);
  const [activePhoto, setActivePhoto] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const saved = isSaved(id);

  const photos = listing?.gallery?.length ? listing.gallery : listing ? [listing.image] : [];

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowLeft") setActivePhoto((i) => (i - 1 + photos.length) % photos.length);
      if (e.key === "ArrowRight") setActivePhoto((i) => (i + 1) % photos.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, photos.length]);

  const similar = useMemo(() => {
    if (!listing) return [];
    return listings
      .filter(
        (l) =>
          l.id !== listing.id &&
          (l.city === listing.city || l.propertyType === listing.propertyType)
      )
      .slice(0, 3);
  }, [listing]);

  if (!listing) {
    return (
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-32 text-center">
        <h1 className="font-display font-bold text-2xl text-ink">Listing not found</h1>
        <p className="mt-2 text-muted">This property may have been removed.</p>
        <Link to="/" className="mt-6 inline-block btn-primary text-sm">Back to browse</Link>
      </div>
    );
  }

  const startRequest = () => {
    if (!user) {
      navigate(`/login?next=${encodeURIComponent(`/tenant/request-inspection/${listing.id}`)}`);
    } else if (!user.nin_verified) {
      navigate(`/tenant/verify-nin?next=${encodeURIComponent(`/tenant/request-inspection/${listing.id}`)}`);
    } else {
      navigate(`/tenant/request-inspection/${listing.id}`);
    }
  };

  return (
    <div className="pt-24 sm:pt-28 pb-28 sm:pb-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to search
        </Link>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-8 lg:gap-10">
          {/* LEFT column */}
          <div>
            {/* Gallery */}
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-border">
              <button
                onClick={() => setLightbox(true)}
                aria-label="View full size"
                className="block w-full h-full cursor-zoom-in group"
              >
                <img src={photos[activePhoto]} alt={listing.title} className="w-full h-full object-cover" />
              </button>
              {listing.featured && (
                <span className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                  Featured
                </span>
              )}
              <button
                onClick={() => toggleSave(listing.id)}
                aria-label="Save property"
                className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-md ${
                  saved ? "bg-primary text-white" : "bg-white/95 text-ink hover:scale-105"
                }`}
              >
                <svg className="w-5 h-5" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>

            {photos.length > 1 && (
              <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
                {photos.map((p, i) => (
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
            <div className="mt-8 bg-white rounded-3xl p-6 sm:p-8 ring-1 ring-border/60">
              <h2 className="font-display font-bold text-xl text-ink">About this home</h2>
              <p className="mt-3 text-muted leading-relaxed">{listing.description}</p>

              <h3 className="mt-8 font-display font-bold text-lg text-ink">Features &amp; amenities</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {listing.amenities.map((a) => (
                  <span key={a} className="inline-flex items-center gap-1.5 bg-background ring-1 ring-border text-ink text-sm px-3.5 py-1.5 rounded-full">
                    <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {a}
                  </span>
                ))}
              </div>
            </div>

            {/* Walkthrough video */}
            <div className="mt-6 bg-white rounded-3xl p-6 sm:p-8 ring-1 ring-border/60">
              <h2 className="font-display font-bold text-xl text-ink">Walkthrough video</h2>
              {listing.videoUrl ? (
                <video
                  className="mt-4 w-full aspect-video rounded-2xl bg-ink object-cover"
                  controls
                  poster={listing.image}
                  src={listing.videoUrl}
                >
                  Your browser does not support video playback.
                </video>
              ) : (
                <div className="mt-4 relative aspect-video rounded-2xl overflow-hidden bg-background">
                  <img src={listing.image} alt={listing.title} className="w-full h-full object-cover opacity-80" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="bg-white/90 backdrop-blur text-ink text-sm font-medium px-4 py-2 rounded-full">
                      Video walkthrough coming soon
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Location & area (text only — no map) */}
            <div className="mt-6 bg-white rounded-3xl p-6 sm:p-8 ring-1 ring-border/60">
              <h2 className="font-display font-bold text-xl text-ink">Location</h2>
              <p className="mt-3 text-muted leading-relaxed">
                {listing.address}
              </p>
              <p className="mt-1 text-muted/70 text-sm">Area: {listing.area}</p>

              {listing.nearby?.length > 0 && (
                <div className="mt-5">
                  <h3 className="font-semibold text-ink text-sm">Nearby</h3>
                  <ul className="mt-2 space-y-2">
                    {listing.nearby.map((n) => (
                      <li key={n} className="flex items-start gap-2.5 text-sm text-muted">
                        <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Verification / trust */}
            <div className="mt-6 bg-primary/5 rounded-3xl p-6 sm:p-8 ring-1 ring-primary/10">
              <h2 className="font-display font-bold text-xl text-primary">Rent with confidence</h2>
              <ul className="mt-4 space-y-3">
                {[
                  "This listing is verified by the Vaiza team.",
                  `${listing.agentName} is a verified agent with a NIN-verified profile.`,
                  "Inspection fee is refunded if you don't proceed with the property.",
                  "Rent is paid directly to the landlord — Vaiza never holds your rent.",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-sm text-ink">
                    <svg className="w-5 h-5 text-success shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Similar homes */}
            {similar.length > 0 && (
              <div className="mt-12">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-accent font-semibold text-sm uppercase tracking-wider">Keep exploring</p>
                    <h2 className="mt-1 font-display font-bold text-2xl text-ink">Similar homes</h2>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {similar.map((l) => (
                    <ListingCard key={l.id} listing={l} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: sticky inspection summary (desktop) */}
          <div className="lg:sticky lg:top-24 self-start hidden lg:block">
            <div className="bg-white rounded-3xl p-6 sm:p-7 ring-1 ring-border/60 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-accent text-xs font-semibold uppercase tracking-wider">{listing.propertyType}</p>
                  <h1 className="mt-1 font-display font-bold text-2xl text-ink">{listing.title}</h1>
                  <p className="mt-1.5 text-muted text-sm">{listing.location}</p>
                </div>
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <p className="font-display font-bold text-2xl text-primary">{formatPrice(listing.price)}</p>
                <span className="text-muted/70 text-sm">/ month</span>
              </div>
              <p className="text-muted/70 text-sm">{listing.rentLabel} · {listing.size.toLocaleString()} sqft</p>

              <div className="mt-4 flex items-center gap-2 bg-accent/10 ring-1 ring-accent/30 rounded-xl px-4 py-3">
                <svg className="w-5 h-5 text-warning shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m-3-3v3m0 11v-5M9 12h6M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <div>
                  <p className="text-xs text-muted">Inspection fee</p>
                  <p className="font-semibold text-ink text-sm">{formatPrice(listing.inspectionFee)}</p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { label: "Beds", value: listing.beds || "—" },
                  { label: "Baths", value: listing.baths || "—" },
                  { label: "Type", value: listing.propertyType.replace("-", " ") },
                ].map((s) => (
                  <div key={s.label} className="bg-background rounded-2xl p-3 text-center">
                    <p className="font-display font-bold text-sm text-ink">{s.value}</p>
                    <p className="text-[11px] text-muted">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Agent */}
              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-xs font-semibold text-muted/70 uppercase tracking-wider mb-3">Agent</p>
                <div className="flex items-center gap-3">
                  <img src={listing.agentPhoto} alt={listing.agentName} className="w-11 h-11 rounded-full object-cover" />
                  <div className="min-w-0">
                    <p className="font-semibold text-ink text-sm flex items-center gap-1.5">
                      {listing.agentName}
                      {listing.agentVerified && (
                        <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-success bg-success/10 px-1.5 py-0.5 rounded-full">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Verified
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-muted flex items-center gap-1">
                      <svg className="w-3.5 h-3.5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {listing.agentRating} · {listing.reviews} reviews
                    </p>
                  </div>
                </div>
              </div>

              <button onClick={startRequest} className="mt-6 w-full btn-primary py-3.5">
                Request Inspection
              </button>
              <button
                onClick={() => toggleSave(listing.id)}
                className={`mt-3 w-full rounded-xl py-3 text-sm font-semibold transition-colors ring-1 ${
                  saved ? "bg-primary/5 text-primary ring-primary/20" : "bg-white text-ink ring-border hover:bg-background"
                }`}
              >
                {saved ? "Saved" : "Save property"}
              </button>
              <p className="mt-3 text-center text-xs text-muted/70">
                Free to book · Agent confirms within 24 hours
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky CTA */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-border px-5 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-display font-bold text-ink text-sm truncate">{formatPrice(listing.price)}<span className="text-muted/70 font-normal">/mo</span></p>
            <p className="text-[11px] text-muted truncate">Inspection fee {formatPrice(listing.inspectionFee)}</p>
          </div>
          <button onClick={startRequest} className="btn-primary py-3 px-6 text-sm shrink-0">
            Request Inspection
          </button>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-ink/90 backdrop-blur-sm flex items-center justify-center"
          onClick={() => setLightbox(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
        >
          <button
            onClick={() => setLightbox(false)}
            aria-label="Close viewer"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {photos.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePhoto((i) => (i - 1 + photos.length) % photos.length);
                }}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePhoto((i) => (i + 1) % photos.length);
                }}
                aria-label="Next photo"
                className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          <img
            src={photos[activePhoto]}
            alt={listing.title}
            onClick={(e) => e.stopPropagation()}
            className="max-w-[92vw] max-h-[85vh] w-auto h-auto object-contain rounded-2xl shadow-2xl"
          />

          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/80 text-sm font-medium">
            {activePhoto + 1} / {photos.length}
          </p>
        </div>
      )}
    </div>
  );
};

export default ListingDetail;
