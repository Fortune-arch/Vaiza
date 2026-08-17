import { useAgent } from "../../contexts/AgentContext";

const Stars = ({ rating, className = "w-4 h-4" }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((i) => (
      <svg
        key={i}
        className={`${className} ${i <= Math.round(rating) ? "text-accent" : "text-border"}`}
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
      </svg>
    ))}
  </div>
);

const MyReviews = () => {
  const { reviews, flagReview, rating } = useAgent();
  const flagged = reviews.filter((r) => r.flagged).length;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink">My Reviews</h1>
      <p className="mt-1 text-muted text-sm">
        Tenants rate you after completed inspections. Flag reviews you believe are unfair — they'll be reviewed.
      </p>

      {/* Overall rating */}
      <div className="mt-6 bg-white rounded-2xl p-6 ring-1 ring-border/60 flex items-center gap-5">
        <div className="text-center shrink-0">
          <p className="font-display font-bold text-4xl text-ink">{rating}</p>
          <Stars rating={rating} className="w-4 h-4 mt-1" />
          <p className="text-xs text-muted mt-1">based on {reviews.length + 21} reviews</p>
        </div>
        <div className="flex-1">
          <div className="space-y-1.5">
            {[5, 4, 3, 2, 1].map((star) => {
              const pct =
                star === 5 ? 78 : star === 4 ? 16 : star === 3 ? 4 : star === 2 ? 1 : 1;
              return (
                <div key={star} className="flex items-center gap-2 text-xs text-muted">
                  <span className="w-8 shrink-0">{star} ★</span>
                  <div className="flex-1 h-1.5 rounded-full bg-background ring-1 ring-border/60 overflow-hidden">
                    <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="w-6 text-right">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reviews list */}
      {reviews.length === 0 ? (
        <div className="mt-8 text-center py-16 bg-white rounded-3xl ring-1 ring-border/60">
          <p className="text-muted text-sm">No reviews yet — they'll appear after completed inspections.</p>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {reviews.map((r) => (
            <div key={r.id} className="bg-white rounded-2xl p-5 ring-1 ring-border/60">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-primary text-sm shrink-0">
                    {r.tenantName.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-ink text-sm">{r.tenantName}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Stars rating={r.rating} className="w-3.5 h-3.5" />
                      <span className="text-xs text-muted">{r.date}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => flagReview(r.id)}
                  className={`shrink-0 text-xs font-semibold transition-colors ${
                    r.flagged ? "text-warning" : "text-muted hover:text-warning"
                  }`}
                >
                  {r.flagged ? "Flagged for review" : "Flag as unfair"}
                </button>
              </div>
              <p className="mt-3 text-sm text-muted leading-relaxed">{r.text}</p>
              {r.flagged && (
                <p className="mt-3 text-xs text-warning bg-warning/10 rounded-lg px-3 py-2">
                  This review was flagged and is being reviewed. It may be hidden from your public profile.
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {flagged > 0 && (
        <p className="mt-6 text-center text-xs text-muted/70">
          {flagged} flagged review{flagged === 1 ? "" : "s"} under review.
        </p>
      )}
    </div>
  );
};

export default MyReviews;