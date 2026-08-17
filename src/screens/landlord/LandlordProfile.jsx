import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useLandlord } from "../../contexts/LandlordContext";

const inputCls =
  "w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-shadow placeholder:text-muted/60";

const PHOTOS = [
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
];

const LandlordProfile = () => {
  const { user } = useAuth();
  const { profile, updateProfile, properties, agents } = useLandlord();
  const [form, setForm] = useState({
    name: profile?.name || user?.name || "",
    businessName: profile?.businessName || user?.businessName || "",
    phone: profile?.phone || user?.phone || "",
    email: profile?.email || user?.email || "",
    photo: profile?.photo || "",
  });
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();

    if (!name) return setError("Please enter your full name.");
    if (!email) return setError("Please enter your email address.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Please enter a valid email address.");
    setError("");

    setSaving(true);
    setTimeout(() => {
      updateProfile({
        name,
        businessName: form.businessName.trim(),
        phone: form.phone.trim(),
        email,
        photo: form.photo,
      });
      setSaving(false);
      setSaved(true);
    }, 500);
  };

  const listed = properties.filter((p) => p.status === "listed").length;

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Header card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 ring-1 ring-border/60 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <img
            src={form.photo}
            alt={form.name || "Landlord"}
            className="w-20 h-20 rounded-full object-cover ring-2 ring-border shrink-0"
          />
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h1 className="font-display font-bold text-xl sm:text-2xl text-ink">
                {form.name || "Landlord"}
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full bg-success/10 text-success px-2.5 py-0.5 text-[11px] font-semibold">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Verified Landlord
              </span>
            </div>
            <p className="mt-1 text-sm text-muted">
              {form.businessName || "Independent landlord"} · {form.phone || "Phone not set"}
            </p>
            <div className="mt-2 flex items-center justify-center sm:justify-start gap-4 text-sm">
              <span className="font-bold text-ink">{properties.length}</span>
              <span className="text-muted">properties</span>
              <span className="text-muted">·</span>
              <span className="font-bold text-ink">{listed}</span>
              <span className="text-muted">listed</span>
              <span className="text-muted">·</span>
              <span className="font-bold text-ink">{agents.length}</span>
              <span className="text-muted">agents</span>
            </div>
          </div>
        </div>
      </div>

      {/* Edit form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 ring-1 ring-border/60 shadow-sm">
        <h2 className="font-display font-bold text-lg text-ink">Edit profile</h2>
        <p className="mt-1 text-sm text-muted">Keep your contact details up to date.</p>

        <div className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">Full Name</label>
            <input type="text" value={form.name} onChange={set("name")} placeholder="e.g. Chinedu Okafor" className={inputCls} />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">
              Property/Business Name <span className="text-muted/70 font-normal">(optional)</span>
            </label>
            <input
              type="text"
              value={form.businessName}
              onChange={set("businessName")}
              placeholder="e.g. Okafor Properties"
              className={inputCls}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Phone Number</label>
              <input type="tel" value={form.phone} onChange={set("phone")} placeholder="e.g. 0803 456 7890" className={inputCls} />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Email Address</label>
              <input type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" className={inputCls} />
            </div>
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-ink mb-1.5">Profile Photo</label>
          <div className="flex flex-wrap gap-3">
            {PHOTOS.map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => {
                  setForm((f) => ({ ...f, photo: src }));
                  setSaved(false);
                }}
                aria-label="Choose this photo"
                className={`rounded-full p-0.5 transition-all ${
                  form.photo === src
                    ? "ring-2 ring-primary ring-offset-2 scale-105"
                    : "ring-1 ring-border hover:ring-primary/50"
                }`}
              >
                <img src={src} alt="" className="w-14 h-14 rounded-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {error && (
          <p className="mt-5 text-sm text-error bg-error/10 border border-error/20 rounded-lg px-3 py-2">{error}</p>
        )}

        <div className="mt-6 flex items-center gap-3">
          <button type="submit" disabled={saving} className="btn-primary text-sm py-3 px-6 disabled:opacity-70">
            {saving ? "Saving…" : "Save Changes"}
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-success">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Profile updated
            </span>
          )}
        </div>
      </form>

      <p className="text-center text-xs text-muted/70">
        This is a prototype — profile data is stored locally in your browser.
      </p>
    </div>
  );
};

export default LandlordProfile;