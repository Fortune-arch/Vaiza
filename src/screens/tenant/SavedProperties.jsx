import { Link } from "react-router-dom";
import { useTenant } from "../../contexts/TenantContext";
import { getListing } from "../../data/listings";
import ListingCard from "../../components/shared/ListingCard";

const SavedProperties = () => {
  const { savedIds, toggleSave } = useTenant();
  const listings = savedIds.map(getListing).filter(Boolean);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display font-bold text-2xl text-ink">Saved Properties</h1>
        {listings.length > 0 && (
          <button
            onClick={() => savedIds.slice().forEach((id) => toggleSave(id))}
            className="text-sm font-semibold text-muted hover:text-error transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      {listings.length === 0 ? (
        <div className="mt-10 bg-white rounded-3xl ring-1 ring-border/60 p-10 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-background flex items-center justify-center">
            <svg className="w-8 h-8 text-muted/70" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h2 className="mt-4 font-display font-bold text-xl text-ink">No saved properties yet</h2>
          <p className="mt-2 text-sm text-muted">
            Tap the heart on any property to save it here for later.
          </p>
          <Link to="/" className="mt-6 inline-block btn-primary text-sm">
            Explore Properties
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {listings.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedProperties;
