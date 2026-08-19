import { useEffect, useState } from "react";
import { Navigate, NavLink, Outlet, useLocation, Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useLandlord } from "../../contexts/LandlordContext";

const SIDEBAR_MAIN = [
  { to: "/landlord/dashboard", label: "Dashboard", icon: "grid", end: true },
  { to: "/landlord/properties", label: "Properties", icon: "building" },
  { to: "/landlord/agents", label: "Agents", icon: "badge" },
];

const SIDEBAR_BOTTOM = [
  { to: "/landlord/profile", label: "Profile", icon: "user" },
  { to: "/landlord/settings", label: "Settings", icon: "cog" },
];

const icons = {
  grid: <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />,
  building: <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />,
  badge: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />,
  user: <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />,
  cog: <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />,
  search: <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />,
  bell: <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />,
  logout: <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />,
};

const sidebarLink = ({ isActive }) =>
  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
    isActive ? "bg-primary/10 text-primary" : "text-muted hover:bg-background hover:text-ink"
  }`;

const SidebarItem = ({ item }) => (
  <NavLink to={item.to} end={item.end} className={sidebarLink}>
    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      {icons[item.icon]}
    </svg>
    {item.label}
  </NavLink>
);

const PAGES = {
  "/landlord/dashboard": "Dashboard",
  "/landlord/properties": "Properties",
  "/landlord/agents": "Agents",
  "/landlord/agents/self-agent": "Your Agent Profile",
  "/landlord/profile": "Profile",
  "/landlord/settings": "Settings",
};

const LandlordLayout = () => {
  const { user, logout } = useAuth();
  const { profile } = useLandlord();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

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

  if (user.role !== "landlord") {
    return <Navigate to="/" replace />;
  }

  if (!user.landlordVerified) {
    return <Navigate to="/landlord/verify" replace />;
  }

  const pageTitle =
    PAGES[pathname] ||
    (pathname.startsWith("/landlord/agents") ? "Agents" : pathname.startsWith("/landlord/properties/") ? "Property Details" : "Dashboard");
  const name = profile?.name || user.name || "Landlord";

  const handleSearch = (e) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col bg-white border-r border-border z-30">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <Link to="/landlord/dashboard" className="font-display font-bold text-xl text-ink">
            Vaiza<span className="text-accent">.</span>
          </Link>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-1">
          <p className="px-3.5 pb-2 text-[11px] font-semibold text-muted/60 uppercase tracking-widest">Menu</p>
          {SIDEBAR_MAIN.map((item) => (
            <SidebarItem key={item.label} item={item} />
          ))}
        </nav>
        <div className="px-3 py-4 border-t border-border space-y-1">
          <p className="px-3.5 pb-2 text-[11px] font-semibold text-muted/60 uppercase tracking-widest">Account</p>
          {SIDEBAR_BOTTOM.map((item) => (
            <SidebarItem key={item.label} item={item} />
          ))}
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-error hover:bg-error/5 transition-colors"
          >
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {icons.logout}
            </svg>
            Logout
          </button>
        </div>
      </aside>

      {/* Main column */}
      <div className="lg:pl-64">
        {/* Top header */}
        <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-border">
          <div className="h-16 flex items-center justify-between gap-4 px-5 sm:px-8">
            <Link to="/landlord/dashboard" className="lg:hidden font-display font-bold text-xl text-ink shrink-0">
              Vaiza<span className="text-accent">.</span>
            </Link>
            <h1 className="hidden lg:block font-display font-bold text-lg text-ink shrink-0">{pageTitle}</h1>

            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-auto">
              <div className="relative w-full">
                <svg
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-muted"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  {icons.search}
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search properties..."
                  className="w-full rounded-xl bg-background ring-1 ring-border pl-10 pr-4 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-primary/30 transition-shadow placeholder:text-muted/60"
                />
              </div>
            </form>

            <div className="flex items-center gap-3 shrink-0">
              <button aria-label="Notifications" className="relative p-2 text-muted hover:text-ink transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  {icons.bell}
                </svg>
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-warning" />
              </button>
              <div className="hidden md:flex items-center gap-2.5">
                <img
                  src={profile?.photo}
                  alt={name}
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-border"
                />
                <div className="hidden sm:block leading-tight">
                  <p className="text-sm font-semibold text-ink">{name}</p>
                  <p className="text-[11px] text-muted">Landlord</p>
                </div>
              </div>
              <button
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="lg:hidden p-2 -mr-2 text-ink hover:text-primary transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="px-5 sm:px-8 py-6 sm:py-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile drawer (slides in from the right) */}
      <div className={`fixed inset-0 z-50 lg:hidden ${menuOpen ? "" : "pointer-events-none"}`} aria-hidden={!menuOpen}>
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
            <Link to="/landlord/dashboard" onClick={() => setMenuOpen(false)} className="font-display font-bold text-xl text-ink">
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
            <p className="px-3.5 pb-1 text-[11px] font-semibold text-muted/60 uppercase tracking-widest">Menu</p>
            {SIDEBAR_MAIN.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive ? "bg-primary/10 text-primary" : "text-ink hover:bg-background"
                  }`
                }
              >
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  {icons[item.icon]}
                </svg>
                {item.label}
              </NavLink>
            ))}
            <p className="px-3.5 pt-4 pb-1 text-[11px] font-semibold text-muted/60 uppercase tracking-widest">Account</p>
            {SIDEBAR_BOTTOM.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive ? "bg-primary/10 text-primary" : "text-ink hover:bg-background"
                  }`
                }
              >
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  {icons[item.icon]}
                </svg>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="px-3 py-4 border-t border-border space-y-2">
            <div className="flex items-center gap-3 px-4 py-2.5">
              <img src={profile?.photo} alt={name} className="w-9 h-9 rounded-full object-cover ring-2 ring-border" />
              <div className="leading-tight min-w-0">
                <p className="text-sm font-semibold text-ink truncate">{name}</p>
                <p className="text-[11px] text-muted">Landlord</p>
              </div>
            </div>
            <button
              onClick={() => {
                setMenuOpen(false);
                logout();
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-error hover:bg-error/5 transition-colors"
            >
              <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {icons.logout}
              </svg>
              Sign out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandlordLayout;