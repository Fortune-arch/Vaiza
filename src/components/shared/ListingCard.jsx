import { useNavigate } from "react-router-dom";
import { formatPrice } from "../../data/listings";
import { useTenant } from "../../contexts/TenantContext";

const ListingCard = ({ listing }) => {
  const navigate = useNavigate();
  const { isSaved, toggleSave } = useTenant();
  const {
    id,
    title,
    beds,
    baths,
    size,
    price,
    rentLabel,
    location,
    city,
    agentName,
    agentRating,
    agentVerified,
    image,
    featured,
  } = listing;

  return (
    <article
      onClick={() => navigate(`/listing/${id}`)}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm ring-1 ring-border/60 cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-ink/10"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-border">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-70" />

        {featured && (
          <span className="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
            Featured
          </span>
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleSave(id);
          }}
          aria-label={isSaved(id) ? "Remove from saved" : "Save property"}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow transition-all ${
            isSaved(id)
              ? "bg-error text-white"
              : "bg-white/90 backdrop-blur text-muted hover:text-error hover:scale-110"
          }`}
        >
          <svg className="w-4.5 h-4.5" style={{ width: 18, height: 18 }} fill={isSaved(id) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
          </svg>
        </button>

        <div className="absolute bottom-3 left-3 flex items-center gap-3 text-white text-xs font-medium">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            {city}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-ink truncate">{title}</h3>
            <p className="text-muted text-sm mt-0.5 flex items-center gap-1">
              <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" />
              </svg>
              <span className="truncate">{location}</span>
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-display font-bold text-primary leading-tight">{rentLabel}</p>
            <p className="text-[11px] text-muted mt-0.5">{formatPrice(price)}/mo</p>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-3 text-muted text-xs">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4a4 4 0 014 4c0 1.5-.8 2.7-2 3.4V14a2 2 0 01-2 2 2 2 0 01-2-2v-2.6c-1.2-.7-2-1.9-2-3.4a4 4 0 014-4z" />
            </svg>
            {beds} bed{beds !== 1 ? "s" : ""}
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            {baths} bath{baths !== 1 ? "s" : ""}
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V6a2 2 0 012-2h2M16 4h2a2 2 0 012 2v2m0 8v2a2 2 0 01-2 2h-2m-8 0H6a2 2 0 01-2-2v-2" />
            </svg>
            {size.toLocaleString()} sqft
          </span>
        </div>

        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm text-muted">
            <span className="w-7 h-7 rounded-full bg-border text-muted flex items-center justify-center text-xs font-bold">
              {agentName.charAt(0)}
            </span>
            <span className="font-medium">{agentName}</span>
            {agentVerified && (
              <span className="text-success" title="Verified agent">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </span>
            )}
          </span>
          <span className="flex items-center gap-1 text-sm font-semibold text-ink">
            <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            {agentRating}
          </span>
        </div>
      </div>
    </article>
  );
};

export default ListingCard;
