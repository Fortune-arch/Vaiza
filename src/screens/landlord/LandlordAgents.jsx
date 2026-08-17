import { useState } from "react";
import { useLandlord } from "../../contexts/LandlordContext";

const LandlordAgents = () => {
  const { agents, inviteAgent } = useLandlord();
  const [inviting, setInviting] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [errors, setErrors] = useState({});
  const [lastCode, setLastCode] = useState(null);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onInvite = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Agent name is required";
    if (!form.phone.trim()) errs.phone = "Phone number is required";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const code = `VZ-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    inviteAgent(form.name.trim(), form.phone.trim(), form.email.trim());
    setLastCode(code);
    setForm({ name: "", phone: "", email: "" });
    setInviting(false);
    setTimeout(() => setLastCode(null), 6000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink">Agents</h1>
          <p className="mt-1 text-muted text-sm">
            {agents.length === 0
              ? "No agents yet."
              : `${agents.length} agent${agents.length === 1 ? "" : "s"} working with you.`}
          </p>
        </div>
        <button onClick={() => setInviting((v) => !v)} className="btn-primary py-3 px-6 text-sm shrink-0 w-fit">
          + Invite Agent
        </button>
      </div>

      {/* Invite form */}
      {inviting && (
        <form onSubmit={onInvite} className="bg-white rounded-2xl p-6 ring-1 ring-border/60 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-ink">Invite an agent</h2>
            <button
              type="button"
              onClick={() => setInviting(false)}
              className="p-1.5 text-muted hover:text-ink transition-colors"
              aria-label="Close invite form"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-semibold text-ink mb-1.5 block">Full name *</label>
              <input
                type="text"
                value={form.name}
                onChange={set("name")}
                placeholder="e.g. Ada Obi"
                className={`w-full rounded-xl bg-white ring-1 ring-border px-4 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-primary/30 transition-shadow placeholder:text-muted/60 ${
                  errors.name ? "ring-error/60" : ""
                }`}
              />
              {errors.name && <p className="text-xs text-error mt-1.5">{errors.name}</p>}
            </div>
            <div>
              <label className="text-xs font-semibold text-ink mb-1.5 block">Phone *</label>
              <input
                type="tel"
                value={form.phone}
                onChange={set("phone")}
                placeholder="e.g. 0805 123 4567"
                className={`w-full rounded-xl bg-white ring-1 ring-border px-4 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-primary/30 transition-shadow placeholder:text-muted/60 ${
                  errors.phone ? "ring-error/60" : ""
                }`}
              />
              {errors.phone && <p className="text-xs text-error mt-1.5">{errors.phone}</p>}
            </div>
            <div>
              <label className="text-xs font-semibold text-ink mb-1.5 block">Email (optional)</label>
              <input
                type="email"
                value={form.email}
                onChange={set("email")}
                placeholder="e.g. ada@example.com"
                className="w-full rounded-xl bg-white ring-1 ring-border px-4 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-primary/30 transition-shadow placeholder:text-muted/60"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="btn-primary py-3 px-6 text-sm">
              Send Invite
            </button>
            <button
              type="button"
              onClick={() => setInviting(false)}
              className="text-sm font-semibold text-muted hover:text-ink transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Invite code banner */}
      {lastCode && (
        <div className="rounded-2xl bg-primary/10 ring-1 ring-primary/20 px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <svg className="w-6 h-6 text-primary shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink">Invite sent</p>
            <p className="text-xs text-muted mt-0.5">
              Share this code with your agent — they can use it to attach your properties.
            </p>
          </div>
          <span className="font-display font-bold text-primary tracking-widest sm:ml-auto">{lastCode}</span>
        </div>
      )}

      {/* Agent cards */}
      {agents.length === 0 ? (
        <div className="bg-white rounded-2xl ring-1 ring-border/60 px-6 py-16 text-center">
          <div className="w-14 h-14 mx-auto rounded-3xl bg-background flex items-center justify-center">
            <svg className="w-7 h-7 text-muted" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h2 className="mt-4 font-display font-bold text-lg text-ink">No agents yet</h2>
          <p className="mt-1 text-sm text-muted">Invite your first agent to help manage inspections and listings.</p>
          <button onClick={() => setInviting(true)} className="mt-5 inline-block btn-primary text-sm py-3 px-6">
            Invite Agent
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {agents.map((a) => (
            <div key={a.id} className="bg-white rounded-2xl p-5 ring-1 ring-border/60">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img src={a.photo} alt={a.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-border shrink-0" />
                  <div className="min-w-0">
                    <p className="font-semibold text-ink truncate">{a.name}</p>
                    <p className="text-xs text-muted mt-0.5 truncate">{a.phone || a.email || "—"}</p>
                  </div>
                </div>
                {a.verified ? (
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 text-success bg-success/10 ring-success/20 shrink-0">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 text-warning bg-warning/10 ring-warning/20 shrink-0">
                    Pending
                  </span>
                )}
              </div>

              {!a.verified && a.inviteCode && (
                <div className="mt-4 rounded-xl bg-background px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] text-muted/70 font-medium">Invite code</p>
                    <p className="font-display font-bold text-primary tracking-widest">{a.inviteCode}</p>
                  </div>
                  <span className="text-[11px] text-muted/70">Awaiting sign-up</span>
                </div>
              )}

              <div className="mt-4 flex items-center gap-6 rounded-xl bg-background px-4 py-3">
                <div>
                  <p className="text-[11px] text-muted/70 font-medium">Properties</p>
                  <p className="text-sm font-bold text-ink">{a.properties}</p>
                </div>
                <div>
                  <p className="text-[11px] text-muted/70 font-medium">Rating</p>
                  <p className="text-sm font-bold text-ink">
                    {a.rating > 0 ? (
                      <span className="flex items-center gap-1">
                        {a.rating}
                        <svg className="w-3.5 h-3.5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 00-.363 1.118l1.286 3.958c.3.922-.755 1.688-1.539 1.118l-3.367-2.446a1 1 0 00-1.175 0l-3.367 2.446c-.784.57-1.838-.196-1.539-1.118l1.286-3.958a1 1 0 00-.363-1.118L2.18 9.385c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.958z" />
                        </svg>
                      </span>
                    ) : (
                      "—"
                    )}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LandlordAgents;