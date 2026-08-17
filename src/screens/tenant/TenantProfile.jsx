import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useTenant } from "../../contexts/TenantContext";

const TenantProfile = () => {
  const { user, logout } = useAuth();
  const { bookings, savedIds } = useTenant();
  const navigate = useNavigate();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleDelete = () => {
    localStorage.removeItem("vaiza-user");
    navigate("/", { replace: true });
    window.location.reload();
  };

  const contact = user?.phone || user?.email || "—";

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="font-display font-bold text-2xl text-ink">Profile</h1>

      <div className="mt-6 bg-white rounded-3xl p-6 ring-1 ring-border/60 text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-primary text-white flex items-center justify-center font-display font-bold text-3xl">
          {(user?.name || "T").charAt(0).toUpperCase()}
        </div>
        <h2 className="mt-3 font-display font-bold text-xl text-ink">{user?.name || "Tenant"}</h2>
        <p className="text-sm text-muted">{contact}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold bg-success/10 text-success px-3 py-1.5 rounded-full">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          NIN Verified
        </span>
      </div>

      <div className="mt-4 bg-white rounded-3xl p-2 ring-1 ring-border/60">
        <Link to="/tenant/bookings" className="flex items-center gap-3 rounded-2xl p-4 hover:bg-background transition-colors">
          <span className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </span>
          <div className="flex-1">
            <p className="font-semibold text-ink text-sm">My Bookings</p>
            <p className="text-xs text-muted/70">{bookings.length} inspection{bookings.length === 1 ? "" : "s"}</p>
          </div>
          <svg className="w-4 h-4 text-muted/40" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </Link>

        <Link to="/tenant/saved" className="flex items-center gap-3 rounded-2xl p-4 hover:bg-background transition-colors">
          <span className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </span>
          <div className="flex-1">
            <p className="font-semibold text-ink text-sm">Saved Properties</p>
            <p className="text-xs text-muted/70">{savedIds.length} saved</p>
          </div>
          <svg className="w-4 h-4 text-muted/40" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      <button
        onClick={logout}
        className="mt-4 w-full bg-white ring-1 ring-border text-ink font-semibold rounded-2xl py-3.5 text-sm hover:bg-background transition-colors"
      >
        Sign Out
      </button>

      <button
        onClick={() => setConfirmDelete(true)}
        className="mt-3 w-full text-sm font-semibold text-error hover:underline"
      >
        Delete Account
      </button>

      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(false)}>
          <div className="modal-content text-center" onClick={(e) => e.stopPropagation()}>
            <div className="w-14 h-14 mx-auto rounded-full bg-error/10 flex items-center justify-center">
              <svg className="w-7 h-7 text-error" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <h3 className="mt-4 font-display font-bold text-xl text-ink">Delete account?</h3>
            <p className="mt-2 text-sm text-muted">
              This removes your saved properties and booking history from this device.
            </p>
            <button onClick={handleDelete} className="mt-6 w-full btn-destructive py-3 text-sm">
              Delete My Account
            </button>
            <button onClick={() => setConfirmDelete(false)} className="mt-2 w-full btn-secondary py-3 text-sm">
              Keep My Account
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TenantProfile;
