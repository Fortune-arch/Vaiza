import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const icons = {
  home: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  ),
  search: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
  ),
  building: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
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

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const onHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  const solid = !onHome || scrolled;
  const textColor = solid ? "text-ink" : "text-white";

  const handleLogout = () => {
    closeMenu();
    logout();
    navigate("/");
  };

  const handleExplore = (e) => {
    e.preventDefault();
    closeMenu();
    if (onHome) {
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
      setTimeout(() => {
        document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  const drawerRow = "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-white/90 backdrop-blur border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 h-16 sm:h-[72px]">
        <Link
          to="/"
          className={`font-display font-bold text-xl sm:text-2xl tracking-tight ${textColor} transition-colors`}
        >
          Vaiza<span className="text-accent">.</span>
        </Link>

        <div className={`hidden md:flex items-center gap-8 ${textColor} text-sm font-medium transition-colors`}>
          {user ? (
            <>
              <Link to="/" className="hover:opacity-70 transition-opacity">Home</Link>
              <a href="#catalog" onClick={handleExplore} className="hover:opacity-70 transition-opacity">Explore</a>
              <Link to="/tenant/bookings" className="hover:opacity-70 transition-opacity">Bookings</Link>
              <Link to="/tenant/saved" className="hover:opacity-70 transition-opacity">Saved</Link>
              <Link to="/tenant/profile" className="hover:opacity-70 transition-opacity">Profile</Link>
            </>
          ) : (
            <>
              <Link to="/" className="hover:opacity-70 transition-opacity">Home</Link>
              <a href="#catalog" onClick={handleExplore} className="hover:opacity-70 transition-opacity">Explore</a>
              <Link to="/signup/landlord" className="hover:opacity-70 transition-opacity">List your property</Link>
            </>
          )}
        </div>

        <div className={`hidden md:flex items-center gap-3 ${textColor} transition-colors`}>
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">
                Hi, {user.name || user.role}
              </span>
              <button
                onClick={handleLogout}
                className={`text-sm font-semibold ${textColor} hover:opacity-70 transition-opacity`}
              >
                Sign out
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className={`text-sm font-semibold px-4 py-2 rounded-lg transition-colors ${
                  solid ? "text-ink hover:bg-background" : "hover:bg-white/15"
                }`}
              >
                Sign in
              </Link>
              <Link
                to="/signup"
                className="text-sm font-semibold bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5"
              >
                Get started
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className={`md:hidden p-2 -mr-2 ${textColor}`}
          aria-label="Open menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {/* Mobile drawer (slides in from the right) */}
      <div
        className={`fixed inset-0 z-[60] md:hidden ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeMenu}
        />
        <div
          className={`absolute inset-y-0 right-0 w-72 max-w-[85vw] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-between px-5 h-16 border-b border-border">
            <Link to="/" onClick={closeMenu} className="font-display font-bold text-xl text-ink">
              Vaiza<span className="text-accent">.</span>
            </Link>
            <button
              onClick={closeMenu}
              aria-label="Close menu"
              className="p-2 -mr-2 text-muted hover:text-ink transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
            {user ? (
              <>
                <NavLink
                  to="/"
                  end
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `${drawerRow} ${isActive ? "bg-primary/10 text-primary" : "text-ink hover:bg-background"}`
                  }
                >
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    {icons.home}
                  </svg>
                  Home
                </NavLink>
                <a href="#catalog" onClick={handleExplore} className={`${drawerRow} text-ink hover:bg-background`}>
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    {icons.search}
                  </svg>
                  Explore
                </a>
                <NavLink
                  to="/tenant/bookings"
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `${drawerRow} ${isActive ? "bg-primary/10 text-primary" : "text-ink hover:bg-background"}`
                  }
                >
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    {icons.calendar}
                  </svg>
                  Bookings
                </NavLink>
                <NavLink
                  to="/tenant/saved"
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `${drawerRow} ${isActive ? "bg-primary/10 text-primary" : "text-ink hover:bg-background"}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <svg
                        className="w-5 h-5 shrink-0"
                        fill={isActive ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        {icons.heart}
                      </svg>
                      Saved
                    </>
                  )}
                </NavLink>
                <NavLink
                  to="/tenant/profile"
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `${drawerRow} ${isActive ? "bg-primary/10 text-primary" : "text-ink hover:bg-background"}`
                  }
                >
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    {icons.user}
                  </svg>
                  Profile
                </NavLink>
              </>
            ) : (
              <>
                <Link to="/" onClick={closeMenu} className={`${drawerRow} text-ink hover:bg-background`}>
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    {icons.home}
                  </svg>
                  Home
                </Link>
                <a href="#catalog" onClick={handleExplore} className={`${drawerRow} text-ink hover:bg-background`}>
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    {icons.search}
                  </svg>
                  Explore
                </a>
                <Link
                  to="/signup/landlord"
                  onClick={closeMenu}
                  className={`${drawerRow} text-ink hover:bg-background`}
                >
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    {icons.building}
                  </svg>
                  List your property
                </Link>
              </>
            )}
          </nav>

          <div className="px-3 py-4 border-t border-border space-y-2">
            {user ? (
              <>
                <div className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-ink/70">
                  Hi, {user.name || user.role}
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-error hover:bg-error/5 transition-colors"
                >
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="w-full flex items-center justify-center px-4 py-3 rounded-xl text-sm font-semibold ring-1 ring-border text-ink hover:bg-background transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  onClick={closeMenu}
                  className="w-full flex items-center justify-center px-4 py-3 rounded-xl text-sm font-semibold bg-primary text-white hover:bg-primary-dark transition-colors"
                >
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;