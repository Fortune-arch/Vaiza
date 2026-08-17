import { useEffect, useState } from "react";
import { Navigate, NavLink, Outlet, useLocation, Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const NAV = [
  { to: "/", label: "Home", icon: "home", end: true },
  { to: "/", label: "Explore", icon: "search", scroll: true },
  { to: "/tenant/bookings", label: "Bookings", icon: "calendar" },
  { to: "/tenant/saved", label: "Saved", icon: "heart" },
  { to: "/tenant/profile", label: "Profile", icon: "user" },
];

const icons = {
  home: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  ),
  search: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
  ),
  calendar: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  ),
  heart: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  ),
  user: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  ),
};

const TenantLayout = () => {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  if (!user) {
    return <Navigate to={`/login?next=${encodeURIComponent(pathname)}`} replace />;
  }

  const isTenant = user.role === "tenant";

  const scrollToCatalog = () => {
    setTimeout(() => {
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top header (desktop) */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 h-16">
          <Link to="/" className="font-display font-bold text-xl text-ink">
            Vaiza<span className="text-accent">.</span>
          </Link>
          <nav className="hidden sm:flex items-center gap-1">
            {NAV.map((n) =>
              n.scroll ? (
                <Link
                  key={n.label}
                  to="/"
                  onClick={scrollToCatalog}
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-colors text-muted hover:bg-background"
                >
                  {n.label}
                </Link>
              ) : (
                <NavLink
                  key={n.label}
                  to={n.to}
                  end={n.end}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive ? "bg-primary/10 text-primary" : "text-muted hover:bg-background"
                    }`
                  }
                >
                  {n.label}
                </NavLink>
              )
            )}
          </nav>
          <div className="flex items-center gap-3">
            {isTenant && (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-success bg-success/10 px-3 py-1.5 rounded-full">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Identity verified
              </span>
            )}
            <button
              onClick={logout}
              className="hidden sm:block text-sm font-medium text-muted hover:text-ink transition-colors"
            >
              Sign out
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="sm:hidden p-2 -mr-2 text-ink hover:text-primary transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-6 sm:py-10">
        <Outlet />
      </main>

      {/* Mobile drawer (slides in from the right) */}
      <div className={`fixed inset-0 z-50 sm:hidden ${menuOpen ? "" : "pointer-events-none"}`} aria-hidden={!menuOpen}>
        <div
          className={`absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute inset-y-0 right-0 w-72 max-w-[85vw] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-between px-5 h-16 border-b border-border">
            <Link to="/" onClick={() => setMenuOpen(false)} className="font-display font-bold text-xl text-ink">
              Vaiza<span className="text-accent">.</span>
            </Link>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="p-2 -mr-2 text-muted hover:text-ink transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
            {NAV.map((n) =>
              n.scroll ? (
                <Link
                  key={n.label}
                  to="/"
                  onClick={() => {
                    setMenuOpen(false);
                    scrollToCatalog();
                  }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-ink hover:bg-background transition-colors"
                >
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    {icons[n.icon]}
                  </svg>
                  {n.label}
                </Link>
              ) : (
                <NavLink
                  key={n.label}
                  to={n.to}
                  end={n.end}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive ? "bg-primary/10 text-primary" : "text-ink hover:bg-background"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <svg
                        className="w-5 h-5 shrink-0"
                        fill={n.label === "Saved" && isActive ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        {icons[n.icon]}
                      </svg>
                      {n.label}
                    </>
                  )}
                </NavLink>
              )
            )}
          </nav>

          <div className="px-3 py-4 border-t border-border space-y-2">
            {isTenant && (
              <div className="flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-success">
                <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Identity verified
              </div>
            )}
            <button
              onClick={() => {
                setMenuOpen(false);
                logout();
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-error hover:bg-error/5 transition-colors"
            >
              <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Sign out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TenantLayout;