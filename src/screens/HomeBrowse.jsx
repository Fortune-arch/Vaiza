import { useEffect, useMemo, useState } from "react";
import ListingCard from "../components/shared/ListingCard";
import {
  listings,
  cities,
  propertyTypes,
  priceRanges,
  loadListings,
} from "../data/listings";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2200&q=80";

const STATS = [
  { value: "1,200+", label: "Verified listings" },
  { value: "300+", label: "Trusted agents" },
  { value: "15k+", label: "Happy renters" },
];

const SORTS = [
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

const HomeBrowse = () => {
  const [items, setItems] = useState(listings);
  const [query, setQuery] = useState("");
  const [heroQuery, setHeroQuery] = useState("");
  const [type, setType] = useState("All");
  const [range, setRange] = useState("Any price");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    loadListings().then(() => setItems([...listings]));
  }, []);

  const filtered = useMemo(() => {
    const rangeCfg = priceRanges.find((r) => r.label === range) || priceRanges[0];

    let result = items.filter((l) => {
      const q = heroQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        l.title.toLowerCase().includes(q) ||
        l.location.toLowerCase().includes(q) ||
        l.city.toLowerCase().includes(q);
      const matchesType = type === "All" || l.propertyType === type;
      const matchesPrice = l.price * 12 >= rangeCfg.min && l.price * 12 <= rangeCfg.max;
      return matchesQuery && matchesType && matchesPrice;
    });

    switch (sort) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result = [...result].sort((a, b) => b.agentRating - a.agentRating);
        break;
      default:
        result = [...result];
    }
    return result;
  }, [items, heroQuery, type, range, sort]);

  const handleSearch = (e) => {
    e.preventDefault();
    setHeroQuery(query);
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToCatalog = () => {
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* ============ CINEMATIC HERO ============ */}
      <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-ink">
        <div
          className="absolute inset-0 bg-cover bg-center animate-hero-zoom"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/40 to-ink/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-28 pb-24">
          <div className="max-w-3xl">
            <h1
              className="mt-6 font-display font-extrabold text-white text-4xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight animate-fade-up"
              style={{ animationDelay: "0.25s" }}
            >
              House Hunting Sucks.
              <br />
              We Made It <span className="text-accent">Not Suck.</span>
            </h1>

            <p
              className="mt-6 text-white/85 text-base sm:text-lg max-w-xl leading-relaxed animate-fade-up"
              style={{ animationDelay: "0.4s" }}
            >
              Search thousands of verified houses and apartments for rent.
              Compare prices, read reviews, and book a property inspection
              all from one place.
            </p>

            {/* Stats */}
            <div
              className="mt-12 flex flex-wrap gap-x-10 gap-y-4 animate-fade-up"
              style={{ animationDelay: "0.7s" }}
            >
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="font-display font-bold text-white text-2xl sm:text-3xl">
                    {s.value}
                  </p>
                  <p className="text-white/75 text-xs sm:text-sm mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToCatalog}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/80 hover:text-white flex flex-col items-center gap-2 text-xs tracking-widest uppercase animate-float"
        >
          <span>Scroll</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </section>

      {/* ============ HOUSE CATALOG ============ */}
      <section id="catalog" className="scroll-mt-20 max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="text-warning font-semibold text-sm uppercase tracking-wider">
              Browse homes
            </p>
            <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-ink">
              Houses for rent
            </h2>
            <p className="mt-3 text-muted max-w-xl">
              {filtered.length} {filtered.length === 1 ? "home" : "homes"} found
              {heroQuery && (
                <>
                  {" "}for &ldquo;<span className="text-ink font-medium">{heroQuery}</span>&rdquo;
                </>
              )}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-muted text-sm">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-white border border-border rounded-lg px-3 py-2 text-sm text-ink outline-none cursor-pointer"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Search bar — replaces the filter pills */}
        <form
          onSubmit={handleSearch}
          className="mt-8 bg-white rounded-2xl shadow-lg shadow-ink/5 ring-1 ring-border/60 p-2.5 sm:p-3"
        >
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto_auto] gap-2.5">
            <div className="flex items-center gap-3 bg-background rounded-xl px-4 py-3 ring-1 ring-border focus-within:ring-primary/60">
              <svg className="w-5 h-5 text-muted/70 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="City, area or house name…"
                className="w-full bg-transparent outline-none text-ink placeholder:text-muted/70 text-sm"
              />
            </div>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="bg-background rounded-xl px-4 py-3 text-sm text-ink ring-1 ring-border outline-none cursor-pointer"
            >
              {propertyTypes.map((t) => (
                <option key={t} value={t}>{t === "All" ? "All types" : t}</option>
              ))}
            </select>
            <select
              value={range}
              onChange={(e) => setRange(e.target.value)}
              className="bg-background rounded-xl px-4 py-3 text-sm text-ink ring-1 ring-border outline-none cursor-pointer"
            >
              {priceRanges.map((r) => (
                <option key={r.label} value={r.label}>{r.label}</option>
              ))}
            </select>
            <button
              type="submit"
              className="bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl px-6 py-3 text-sm transition-all hover:-translate-y-0.5 shadow-lg shadow-primary/30"
            >
              Search
            </button>
          </div>
        </form>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filtered.map((listing, i) => (
              <div
                key={listing.id}
                className="reveal-card"
                style={{ animationDelay: `${Math.min(i, 8) * 0.06}s` }}
              >
                <ListingCard listing={listing} />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-16 text-center py-16 bg-white rounded-2xl ring-1 ring-border">
            <div className="w-16 h-16 mx-auto rounded-full bg-background flex items-center justify-center">
              <svg className="w-8 h-8 text-muted/70" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="mt-4 font-display font-semibold text-ink text-lg">
              No homes match your search
            </h3>
            <p className="mt-1 text-muted text-sm">
              Try widening your filters or clearing your search.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setHeroQuery("");
                setType("All");
                setRange("Any price");
              }}
              className="mt-6 btn-primary text-sm"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>

      {/* ============ CTA BAND ============ */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 sm:px-16 text-center">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-ink/80" />
          <div className="relative z-10">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Have a property to rent out?
            </h2>
            <p className="mt-3 text-muted/40 max-w-xl mx-auto">
              List it on Vaiza and reach thousands of serious house hunters.
              Get verified, get seen, get it rented.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button className="bg-primary hover:bg-primary-dark text-white font-semibold px-7 py-3.5 rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-primary/25">
                List your property
              </button>
              <button className="bg-white/10 border border-white/25 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/20 transition-colors">
                Become an agent
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-border bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <p className="font-display font-bold text-xl text-ink">
              Vaiza<span className="text-accent">.</span>
            </p>
            <p className="mt-3 text-sm text-muted max-w-xs">
              The trusted marketplace for verified rentals. Search, compare, and
              book inspections — all in one place.
            </p>
          </div>
          <div>
            <p className="font-semibold text-ink text-sm">Explore</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li><a href="#catalog" className="hover:text-ink">Houses for rent</a></li>
              <li><a href="#catalog" className="hover:text-ink">Apartments</a></li>
              <li><a href="#catalog" className="hover:text-ink">Duplexes</a></li>
              <li><a href="#catalog" className="hover:text-ink">Commercial</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-ink text-sm">Company</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li><a href="#" className="hover:text-ink">About us</a></li>
              <li><a href="#" className="hover:text-ink">Become an agent</a></li>
              <li><a href="#" className="hover:text-ink">List your property</a></li>
              <li><a href="#" className="hover:text-ink">Contact</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-ink text-sm">Cities</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {cities.slice(1).map((c) => (
                <li key={c}>
                  <button
                    onClick={() => {
                      setQuery(c);
                      setHeroQuery(c);
                      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="hover:text-ink"
                  >
                    Rent in {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-border">
          <p className="max-w-7xl mx-auto px-5 sm:px-8 py-5 text-xs text-muted/70">
            © {new Date().getFullYear()} Vaiza. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomeBrowse;
