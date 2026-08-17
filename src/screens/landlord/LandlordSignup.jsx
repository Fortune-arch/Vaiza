import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const BRAND_IMG =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80";

const LandlordSignup = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirm: "",
    businessName: "",
  });
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const phone = form.phone.trim();
    const email = form.email.trim();
    const password = form.password;
    const confirm = form.confirm;

    if (!name) return setError("Please enter your full name.");
    if (!phone) return setError("Please enter your phone number.");
    if (!email) return setError("Please enter your email address.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Please enter a valid email address.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    setError("");

    setCreating(true);
    setTimeout(() => {
      login({
        role: "landlord",
        name,
        phone,
        email,
        method: "phone",
        businessName: form.businessName.trim(),
      });
      navigate("/landlord/verify");
    }, 800);
  };

  const inputCls =
    "w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-shadow placeholder:text-muted/60";

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 sm:py-12">
        <Link to="/" className="font-display font-bold text-xl sm:text-2xl text-ink">
          Vaiza<span className="text-accent">.</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-14 items-start">
          {/* LEFT: brand + headline */}
          <div className="hidden lg:block sticky top-12">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
              <img src={BRAND_IMG} alt="Okafor Properties" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-8">
                <p className="text-accent text-xs font-semibold uppercase tracking-widest">For Landlords</p>
                <h1 className="mt-2 font-display font-bold text-3xl text-white leading-tight">
                  Manage your properties with confidence.
                </h1>
                <p className="mt-3 text-white/80 text-sm leading-relaxed max-w-md">
                  Keep track of your properties, listings and agents from one place.
                </p>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { label: "Ownership", icon: "key" },
                { label: "Occupancy", icon: "building" },
                { label: "Income", icon: "chart" },
              ].map((t) => (
                <div key={t.label} className="bg-white rounded-2xl p-4 ring-1 ring-border/60 text-center">
                  <p className="text-xs font-semibold text-ink">{t.label}</p>
                  <p className="mt-1 text-[11px] text-muted">Tracked for you</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: form */}
          <div className="bg-white rounded-3xl ring-1 ring-border/60 shadow-sm p-7 sm:p-9">
            <h1 className="font-display font-bold text-2xl text-ink">Create your Landlord account</h1>
            <p className="mt-1.5 text-muted text-sm">
              Set up your account to manage your properties on Vaiza.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Full Name</label>
                <input type="text" value={form.name} onChange={set("name")} placeholder="e.g. Chinedu Okafor" className={inputCls} />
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">Password</label>
                  <input type="password" value={form.password} onChange={set("password")} placeholder="••••••••" className={inputCls} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">Confirm Password</label>
                  <input type="password" value={form.confirm} onChange={set("confirm")} placeholder="••••••••" className={inputCls} />
                </div>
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

              {error && (
                <p className="text-sm text-error bg-error/10 border border-error/20 rounded-lg px-3 py-2">{error}</p>
              )}

              <button type="submit" disabled={creating} className="w-full btn-primary py-3.5 text-sm disabled:opacity-70">
                {creating ? "Creating your account…" : "Create Landlord Account"}
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-muted">
              Already have an account?{" "}
              <Link to="/login" className="font-semibold text-primary hover:underline">
                Sign in
              </Link>
            </p>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-xs text-muted/70">Are you a tenant or agent?</p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <Link to="/signup" className="rounded-xl ring-1 ring-border px-4 py-3 text-sm font-semibold text-ink text-center hover:bg-background transition-colors">
                  Tenant signup
                </Link>
                <Link to="/signup?role=agent" className="rounded-xl ring-1 ring-border px-4 py-3 text-sm font-semibold text-ink text-center hover:bg-background transition-colors">
                  Agent signup
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile brand strip (below form on small screens) */}
        <div className="lg:hidden mt-10">
          <div className="relative aspect-[16/7] rounded-3xl overflow-hidden">
            <img src={BRAND_IMG} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6">
              <h2 className="font-display font-bold text-xl text-white">Manage your properties with confidence.</h2>
              <p className="mt-1.5 text-white/80 text-xs">
                Properties, listings and agents — all in one place.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandlordSignup;