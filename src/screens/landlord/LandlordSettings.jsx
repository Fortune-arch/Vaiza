import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const SETTINGS_KEY = "vaiza-landlord-settings";

const DEFAULT_SETTINGS = {
  notifications: {
    inspectionRequests: true,
    agentActivity: false,
    marketing: false,
  },
};

const loadSettings = () => {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw);
    return parsed?.notifications
      ? parsed
      : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
};

const Toggle = ({ checked, onChange }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={onChange}
    className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
      checked ? "bg-primary" : "bg-border"
    }`}
  >
    <span
      className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
        checked ? "translate-x-5" : ""
      }`}
    />
  </button>
);

const SettingRow = ({ label, description, checked, onChange }) => (
  <div className="flex items-center justify-between gap-4 py-4">
    <div className="min-w-0">
      <p className="text-sm font-semibold text-ink">{label}</p>
      {description && <p className="text-xs text-muted mt-0.5">{description}</p>}
    </div>
    <Toggle checked={checked} onChange={onChange} />
  </div>
);

const SectionCard = ({ title, description, children }) => (
  <div className="bg-white rounded-3xl p-6 sm:p-8 ring-1 ring-border/60 shadow-sm">
    <h2 className="font-display font-bold text-lg text-ink">{title}</h2>
    {description && <p className="mt-1 text-sm text-muted">{description}</p>}
    {children}
  </div>
);

const LandlordSettings = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [settings, setSettings] = useState(loadSettings);
  const [confirmReset, setConfirmReset] = useState(false);
  const [password, setPassword] = useState({ current: "", next: "", confirm: "" });
  const [pwError, setPwError] = useState("");
  const [pwSaved, setPwSaved] = useState(false);
  const [pwSaving, setPwSaving] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      /* ignore quota errors */
    }
  }, [settings]);

  const toggle = (key) => {
    setSettings((s) => ({
      ...s,
      notifications: { ...s.notifications, [key]: !s.notifications[key] },
    }));
  };

  const setPw = (key) => (e) => {
    setPassword((p) => ({ ...p, [key]: e.target.value }));
    setPwSaved(false);
  };

  const handlePassword = (e) => {
    e.preventDefault();
    if (password.next.length < 6)
      return setPwError("New password must be at least 6 characters.");
    if (password.next !== password.confirm)
      return setPwError("New passwords do not match.");
    setPwError("");

    setPwSaving(true);
    setTimeout(() => {
      setPassword({ current: "", next: "", confirm: "" });
      setPwSaving(false);
      setPwSaved(true);
    }, 600);
  };

  const handleReset = () => {
    localStorage.removeItem("vaiza-landlord-data");
    navigate("/landlord/dashboard", { replace: true });
    window.location.reload();
  };

  const inputCls =
    "w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-shadow placeholder:text-muted/60";

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Notifications */}
      <SectionCard title="Notifications" description="Choose what you want to hear about.">
        <div className="mt-2 divide-y divide-border/60">
          <SettingRow
            label="Inspection requests"
            description="When a tenant requests an inspection on your property"
            checked={settings.notifications.inspectionRequests}
            onChange={() => toggle("inspectionRequests")}
          />
          <SettingRow
            label="Agent activity"
            description="Updates from agents managing your properties"
            checked={settings.notifications.agentActivity}
            onChange={() => toggle("agentActivity")}
          />
          <SettingRow
            label="Product updates"
            description="News about new features and offers from Vaiza"
            checked={settings.notifications.marketing}
            onChange={() => toggle("marketing")}
          />
        </div>
      </SectionCard>

      {/* Security */}
      <SectionCard title="Security" description="Update your password and review your account.">
        <form onSubmit={handlePassword} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">Current Password</label>
            <input
              type="password"
              value={password.current}
              onChange={setPw("current")}
              placeholder="••••••••"
              className={inputCls}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">New Password</label>
              <input
                type="password"
                value={password.next}
                onChange={setPw("next")}
                placeholder="At least 6 characters"
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Confirm New Password</label>
              <input
                type="password"
                value={password.confirm}
                onChange={setPw("confirm")}
                placeholder="Repeat new password"
                className={inputCls}
              />
            </div>
          </div>

          {pwError && (
            <p className="text-sm text-error bg-error/10 border border-error/20 rounded-lg px-3 py-2">{pwError}</p>
          )}

          <div className="flex items-center gap-3">
            <button type="submit" disabled={pwSaving} className="btn-primary text-sm py-3 px-6 disabled:opacity-70">
              {pwSaving ? "Updating…" : "Update Password"}
            </button>
            {pwSaved && (
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-success">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Password updated
              </span>
            )}
          </div>
        </form>
      </SectionCard>

      {/* Danger zone */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 ring-1 ring-border/60 shadow-sm border border-error/20">
        <h2 className="font-display font-bold text-lg text-error">Danger Zone</h2>
        <p className="mt-1 text-sm text-muted">
          Reset this device's demo data back to the original sample portfolio.
        </p>
        <div className="mt-5 flex flex-col sm:flex-row gap-3">
          <button onClick={() => setConfirmReset(true)} className="btn-destructive text-sm py-3 px-6 w-fit">
            Reset Demo Data
          </button>
          <button onClick={logout} className="btn-secondary text-sm py-3 px-6 w-fit">
            Sign Out
          </button>
        </div>
      </div>

      {confirmReset && (
        <div className="modal-overlay" onClick={() => setConfirmReset(false)}>
          <div className="modal-content text-center" onClick={(e) => e.stopPropagation()}>
            <div className="w-14 h-14 mx-auto rounded-full bg-error/10 flex items-center justify-center">
              <svg className="w-7 h-7 text-error" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <h3 className="mt-4 font-display font-bold text-xl text-ink">Reset demo data?</h3>
            <p className="mt-2 text-sm text-muted">
              This restores your original sample properties, agents and activity, and removes anything you&apos;ve added or changed.
            </p>
            <button onClick={handleReset} className="mt-6 w-full btn-destructive py-3 text-sm">
              Yes, Reset Everything
            </button>
            <button onClick={() => setConfirmReset(false)} className="mt-2 w-full btn-secondary py-3 text-sm">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandlordSettings;