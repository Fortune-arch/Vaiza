import { useState } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const ROLES = [
  { value: "tenant", label: "Tenant", hint: "I'm hunting for a home" },
  { value: "agent", label: "Agent", hint: "I'm a real estate agent" },
  { value: "landlord", label: "Landlord", hint: "I'm a landlord" },
];

const SignupLogin = () => {
  const [searchParams] = useSearchParams();
  const next = searchParams.get("next");
  const roleParam = searchParams.get("role");
  const [mode, setMode] = useState(roleParam ? "signup" : "login");
  const [method, setMethod] = useState("phone");
  const [role, setRole] = useState(roleParam || "tenant");
  const [form, setForm] = useState({ name: "", contact: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const isSignup = mode === "signup";
  const isRequestFlow = !!next && next.startsWith("/tenant/request-inspection");

  const chooseRole = (value) => {
    setRole(value);
  };

  const heading = isSignup
    ? "Create your account"
    : isRequestFlow
    ? "Sign in to request an inspection"
    : "Welcome back";

  const finish = (u) => {
    if (u.role === "landlord") {
      navigate(u.landlordVerified ? "/landlord/dashboard" : "/landlord/verify");
      return;
    }
    const target = next || (u.role === "agent" ? "/agent" : "/");
    if (u.role === "tenant" && !u.nin_verified) {
      navigate(`/tenant/verify-nin?next=${encodeURIComponent(target)}`);
    } else if (u.role === "agent" && !u.nin_verified) {
      navigate(`/agent/verify?next=${encodeURIComponent(target)}`);
    } else {
      navigate(target);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const contact = form.contact.trim();
    if (!contact) {
      setError(`Please enter your ${method === "phone" ? "phone number" : "email address"}.`);
      return;
    }
    if (isSignup && !form.password) {
      setError("Please choose a password.");
      return;
    }
    if (isSignup && !form.name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    setError("");
    const u = login({
      role,
      name: form.name.trim(),
      phone: method === "phone" ? contact : "",
      email: method === "email" ? contact : "",
      method,
    });
    finish(u);
  };

  const chooseMethod = (m) => {
    setMethod(m);
    setForm((f) => ({ ...f, contact: "" }));
    setError("");
  };

  const DEMO_ACCOUNTS = [
    {
      role: "tenant",
      label: "Demo Tenant",
      name: "Demo Tenant",
      phone: "08000000001",
      nin_verified: true,
      target: "/",
    },
    {
      role: "agent",
      label: "Demo Agent",
      name: "Demo Agent",
      phone: "08000000002",
      nin_verified: true,
      target: "/agent",
    },
    {
      role: "landlord",
      label: "Demo Landlord",
      name: "Demo Landlord",
      phone: "08000000003",
      landlordVerified: true,
      target: "/landlord/dashboard",
    },
  ];

  const demoLogin = (demo) => {
    login({
      role: demo.role,
      name: demo.name,
      phone: demo.phone,
      method: "phone",
      nin_verified: demo.nin_verified,
      landlordVerified: demo.landlordVerified,
    });
    navigate(demo.target);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-5 py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink to-ink" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1560518341226-4cc34cd9e235?auto=format&fit=crop&w=1600&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />

      <div className="relative z-10 w-full max-w-md">
        <Link to="/" className="font-display font-bold text-2xl text-white text-center block">
          Vaiza<span className="text-accent">.</span>
        </Link>

        <div className="mt-6 bg-white rounded-3xl p-7 sm:p-9 shadow-2xl">
          <div className="flex bg-background rounded-full p-1 mb-6">
            {["login", "signup"].map((m) => (
              <button
                key={m}
                onClick={() => {
                  setMode(m);
                  setError("");
                }}
                className={`flex-1 rounded-full py-2.5 text-sm font-semibold transition-colors ${
                  mode === m ? "bg-white text-ink shadow" : "text-muted"
                }`}
              >
                {m === "login" ? "Sign in" : "Sign up"}
              </button>
            ))}
          </div>

          <h1 className="font-display font-bold text-2xl text-ink">{heading}</h1>
          {isRequestFlow && !isSignup && (
            <p className="mt-1.5 text-muted text-sm">
              We'll bring you back to your inspection request.
            </p>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                I am a…
              </label>
              <div className="grid grid-cols-3 gap-2">
                {ROLES.map((r) => (
<button
                        key={r.value}
                        type="button"
                        onClick={() => chooseRole(r.value)}
                    className={`rounded-xl border px-2 py-2.5 text-center transition-colors ${
                      role === r.value
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-border text-muted hover:border-border"
                    }`}
                  >
                    <span className="block text-sm font-semibold">{r.label}</span>
                    <span className="block text-[10px] text-muted/70 leading-tight mt-0.5">{r.hint}</span>
                  </button>
                ))}
              </div>
            </div>

            {isSignup && (
              <>
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">Full name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Chika Nwosu"
                    className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-shadow"
                  />
                </div>
              </>
            )}

            {/* Method chooser */}
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Continue with
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => chooseMethod("phone")}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition-colors ${
                    method === "phone"
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border text-muted hover:border-border"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Phone
                </button>
                <button
                  type="button"
                  onClick={() => chooseMethod("email")}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition-colors ${
                    method === "email"
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border text-muted hover:border-border"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Email
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                {method === "phone" ? "Phone number" : "Email address"}
              </label>
              <input
                type={method === "phone" ? "tel" : "email"}
                value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })}
                placeholder={method === "phone" ? "e.g. 08012345678" : "e.g. you@example.com"}
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-shadow"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-shadow"
              />
            </div>

            {error && (
              <p className="text-sm text-error bg-error/10 border border-error/20 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button type="submit" className="w-full btn-primary py-3.5 text-sm">
              {isSignup ? "Create account" : "Continue"}
            </button>
          </form>

<p className="mt-5 text-center text-sm text-muted">
          {isSignup ? "Already have an account? " : "Don't have an account? "}
          <button
            onClick={() => {
              setMode(isSignup ? "login" : "signup");
              setError("");
            }}
            className="font-semibold text-primary hover:underline"
          >
            {isSignup ? "Sign in" : "Sign up"}
          </button>
        </p>

        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-xs text-muted/70 text-center">Or explore instantly with a demo account</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {DEMO_ACCOUNTS.map((d) => (
              <button
                key={d.role}
                onClick={() => demoLogin(d)}
                className="rounded-xl ring-1 ring-border px-2 py-2.5 text-center text-xs font-semibold text-ink hover:bg-background hover:ring-primary/40 transition-colors"
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>
      </div>

        <p className="mt-5 text-center text-xs text-muted/70">
          This is a prototype — no real authentication is used.
        </p>
      </div>
    </div>
  );
};

export default SignupLogin;
