import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useLandlord } from "../../contexts/LandlordContext";
import StopManagingDialog from "../../components/landlord/StopManagingDialog";

const LandlordSelfAgent = () => {
  const { profile, properties, selfAgent, becomeSelfAgent, stopSelfAgent } = useLandlord();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const attachParam = searchParams.get("attach");
  const nextParam = searchParams.get("next");
  const [form, setForm] = useState({
    name: profile?.name || "",
    phone: profile?.phone || "",
    email: profile?.email || "",
  });
  const [errors, setErrors] = useState({});
  const [phase, setPhase] = useState("form"); // form | confirm | attach | detach | saving | done
  const [selected, setSelected] = useState(() => {
    const preset = attachParam && properties.some((p) => p.id === attachParam) ? new Set([attachParam]) : new Set();
    return preset;
  });
  const [conflicts, setConflicts] = useState({}); // propertyId -> "detach" | "keep"
  const [stopping, setStopping] = useState(false);
  const [showStopDialog, setShowStopDialog] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Agent name is required";
    if (!form.phone.trim()) errs.phone = "Phone number is required";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setPhase("confirm");
  };

  const toggle = (id) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    setSelected((prev) =>
      prev.size === properties.length ? new Set() : new Set(properties.map((p) => p.id))
    );
  };

  const startAttach = () => {
    const withAgent = [...selected].filter((id) => {
      const p = properties.find((x) => x.id === id);
      return p && p.agent;
    });
    if (withAgent.length > 0) {
      const initial = {};
      withAgent.forEach((id) => (initial[id] = "keep"));
      setConflicts(initial);
      setPhase("detach");
    } else {
      finalize([...selected]);
    }
  };

  const finalize = (ids) => {
    setPhase("saving");
    setTimeout(() => {
      becomeSelfAgent({ name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim() }, ids);
      setPhase("done");
    }, 800);
  };

  const confirmDetach = () => {
    const finalIds = [...selected].filter((id) => !conflicts[id] || conflicts[id] === "detach");
    finalize(finalIds);
  };

  const handleStop = (mode) => {
    setStopping(true);
    setTimeout(() => {
      stopSelfAgent(mode);
      navigate("/landlord/agents");
    }, 600);
  };

  const inputCls = (err) =>
    `w-full rounded-xl bg-white ring-1 ring-border px-4 py-3 text-sm text-ink outline-none focus:ring-2 focus:ring-primary/30 transition-shadow placeholder:text-muted/60 ${
      err ? "ring-error/60" : ""
    }`;

  const backLink = (toPhase, label) => (
    <button
      onClick={() => setPhase(toPhase)}
      className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
      </svg>
      {label}
    </button>
  );

  if (selfAgent) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-3xl p-7 sm:p-9 ring-1 ring-border/60 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-success/10 flex items-center justify-center">
            <svg className="w-7 h-7 text-success" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h1 className="mt-5 font-display font-bold text-2xl text-ink">You&apos;re your own agent</h1>
          <p className="mt-2 text-muted text-sm">
            You&apos;re managing your properties as your own agent. Invites to other agents are
            disabled while this is active.
          </p>
          <div className="mt-6 flex items-center gap-4 rounded-2xl ring-1 ring-border/60 p-4">
            <img src={selfAgent.photo} alt={selfAgent.name} className="w-14 h-14 rounded-full object-cover" />
            <div className="min-w-0">
              <p className="font-semibold text-ink">{selfAgent.name}</p>
              <p className="text-xs text-muted mt-0.5 truncate">{selfAgent.phone || selfAgent.email || "—"}</p>
              <span className="inline-flex items-center gap-1 mt-1.5 text-[11px] font-semibold text-success bg-success/10 px-2 py-0.5 rounded-full">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Verified Agent
              </span>
            </div>
          </div>
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <Link to="/landlord/agents" className="btn-primary py-3 px-6 text-sm text-center">
              Go to Agents
            </Link>
            <button
              onClick={() => setShowStopDialog(true)}
              disabled={stopping}
              className="rounded-xl ring-1 ring-border text-error font-semibold text-sm py-3 px-6 hover:bg-error/5 transition-colors disabled:opacity-70"
            >
              {stopping ? "Stopping…" : "Stop being your own agent"}
            </button>
          </div>
        </div>

        {showStopDialog && (
          <StopManagingDialog
            title="Stop being your own agent?"
            message="What should happen to the properties you're currently managing?"
            managed={properties.filter((p) => p.agent === selfAgent.name)}
            onConfirm={handleStop}
            onCancel={() => setShowStopDialog(false)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-3xl p-7 sm:p-9 ring-1 ring-border/60 shadow-sm">
        {phase === "done" && (
          <div className="text-center py-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-success/10 flex items-center justify-center">
              <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="mt-5 font-display font-bold text-2xl text-ink">You&apos;re now your own agent</h1>
            <p className="mt-2 text-muted text-sm">
              You can manage your listings, inspections and appointments yourself — no extra
              verification needed. Agent invites are now disabled.
            </p>
            <button
              onClick={() => navigate(nextParam ? decodeURIComponent(nextParam) : "/landlord/agents")}
              className="mt-7 btn-primary w-full py-3.5 text-sm"
            >
              {nextParam ? "Back to property" : "Go to Agents"}
            </button>
          </div>
        )}

        {phase === "form" && (
          <>
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
              <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h1 className="mt-5 font-display font-bold text-2xl text-ink">Become your own agent</h1>
            <p className="mt-2 text-muted text-sm">
              You&apos;re already a verified landlord — no extra authentication needed. Set up your
              agent profile and manage your properties yourself.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Agent name *</label>
                <input type="text" value={form.name} onChange={set("name")} placeholder="e.g. Chinedu Okafor" className={inputCls(errors.name)} />
                {errors.name && <p className="text-xs text-error mt-1.5">{errors.name}</p>}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">Phone *</label>
                  <input type="tel" value={form.phone} onChange={set("phone")} placeholder="e.g. 0803 456 7890" className={inputCls(errors.phone)} />
                  {errors.phone && <p className="text-xs text-error mt-1.5">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">Email (optional)</label>
                  <input type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" className={inputCls()} />
                </div>
              </div>

              <button type="submit" className="w-full btn-primary py-3.5 text-sm">
                Continue
              </button>
            </form>

            <p className="mt-5 text-sm text-muted">
              While you act as your own agent, you won&apos;t be able to invite other agents. You
              can stop anytime to re-enable invites.
            </p>
          </>
        )}

        {phase === "confirm" && (
          <>
            <div className="w-14 h-14 rounded-2xl bg-warning/10 flex items-center justify-center">
              <svg className="w-7 h-7 text-warning" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h1 className="mt-5 font-display font-bold text-2xl text-ink">Are you sure?</h1>
            <p className="mt-2 text-muted text-sm">
              You&apos;re about to become your own agent as <span className="font-semibold text-ink">{form.name}</span>.
              While this is active, you won&apos;t be able to invite other agents, and you&apos;ll
              manage inspections for the properties you attach yourself to.
            </p>
            <div className="mt-6 rounded-2xl ring-1 ring-border/60 p-4 flex items-center gap-3">
              <img
                src={profile?.photo}
                alt={form.name}
                className="w-11 h-11 rounded-full object-cover ring-2 ring-border"
              />
              <div className="min-w-0">
                <p className="font-semibold text-ink text-sm truncate">{form.name}</p>
                <p className="text-xs text-muted mt-0.5 truncate">{form.phone || form.email || "—"}</p>
              </div>
            </div>
            <div className="mt-7 grid grid-cols-2 gap-3">
              <button
                onClick={() => setPhase("form")}
                className="rounded-xl ring-1 ring-border text-ink font-semibold text-sm py-3.5 hover:bg-background transition-colors"
              >
                No
              </button>
              <button onClick={() => setPhase("attach")} className="btn-primary py-3.5 text-sm">
                Yes, continue
              </button>
            </div>
          </>
        )}

        {phase === "attach" && (
          <>
            {backLink("confirm", "Back")}
            <h1 className="mt-4 font-display font-bold text-2xl text-ink">Attach to your properties</h1>
            <p className="mt-1 text-muted text-sm">
              Choose which properties you want to manage as your own agent.
            </p>

            <div className="mt-6 flex items-center justify-between rounded-2xl ring-1 ring-border/60 px-4 py-3">
              <label className="flex items-center gap-2.5 text-sm font-semibold text-ink cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={selected.size === properties.length && properties.length > 0}
                  onChange={toggleAll}
                  className="w-4 h-4 accent-primary"
                />
                Select all
              </label>
              <span className="text-xs text-muted">
                {selected.size} of {properties.length} selected
              </span>
            </div>

            <div className="mt-3 space-y-3">
              {properties.map((p) => (
                <label
                  key={p.id}
                  className={`flex items-center gap-4 rounded-2xl ring-1 p-4 cursor-pointer transition-colors ${
                    selected.has(p.id) ? "ring-primary/40 bg-primary/5" : "ring-border/60 hover:ring-border"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selected.has(p.id)}
                    onChange={() => toggle(p.id)}
                    className="w-4 h-4 accent-primary shrink-0"
                  />
                  <img src={p.image} alt={p.title} className="w-16 h-12 rounded-xl object-cover ring-1 ring-border shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-ink text-sm truncate">{p.title}</p>
                    <p className="text-xs text-muted mt-0.5 truncate">{p.location}</p>
                    <p className="text-[11px] text-muted/70 mt-0.5">
                      {p.agent ? `Managed by ${p.agent}` : "No agent assigned"}
                    </p>
                  </div>
                </label>
              ))}
            </div>

            <button
              onClick={startAttach}
              disabled={selected.size === 0}
              className="mt-6 w-full btn-primary py-3.5 text-sm disabled:opacity-50"
            >
              {selected.size === 0 ? "Select at least one property" : "Become my own agent"}
            </button>
          </>
        )}

        {phase === "detach" && (
          <>
            {backLink("attach", "Back to properties")}
            <h1 className="mt-4 font-display font-bold text-2xl text-ink">These properties already have agents</h1>
            <p className="mt-1 text-muted text-sm">
              {Object.keys(conflicts).length} selected propert{Object.keys(conflicts).length === 1 ? "y is" : "ies are"} currently
              managed by other agents. Detach them to manage these properties yourself, or keep
              them with their current agent.
            </p>

            <div className="mt-5 flex gap-3">
              <button
                onClick={() => setConflicts((prev) => Object.fromEntries(Object.keys(prev).map((id) => [id, "detach"])))}
                className="flex-1 rounded-xl ring-1 ring-primary/30 text-primary font-semibold text-sm py-2.5 hover:bg-primary/5 transition-colors"
              >
                Detach all
              </button>
              <button
                onClick={() => setConflicts((prev) => Object.fromEntries(Object.keys(prev).map((id) => [id, "keep"])))}
                className="flex-1 rounded-xl ring-1 ring-border text-ink font-semibold text-sm py-2.5 hover:bg-background transition-colors"
              >
                Keep all
              </button>
            </div>

            <div className="mt-3 space-y-3">
              {properties
                .filter((p) => conflicts[p.id])
                .map((p) => (
                  <div key={p.id} className="rounded-2xl ring-1 ring-border/60 p-4">
                    <div className="flex items-center gap-4">
                      <img src={p.image} alt={p.title} className="w-16 h-12 rounded-xl object-cover ring-1 ring-border shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-ink text-sm truncate">{p.title}</p>
                        <p className="text-xs text-muted mt-0.5 truncate">{p.location}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-3 rounded-xl bg-background px-4 py-3">
                      <img src={p.agentPhoto} alt={p.agent} className="w-9 h-9 rounded-full object-cover ring-2 ring-border shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-muted/70 font-medium">Current agent</p>
                        <p className="text-sm font-semibold text-ink truncate">{p.agent}</p>
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setConflicts((prev) => ({ ...prev, [p.id]: "detach" }))}
                        className={`rounded-xl text-xs font-semibold py-2.5 px-4 transition-colors ${
                          conflicts[p.id] === "detach"
                            ? "bg-primary text-white"
                            : "ring-1 ring-primary/30 text-primary hover:bg-primary/5"
                        }`}
                      >
                        Detach & manage myself
                      </button>
                      <button
                        onClick={() => setConflicts((prev) => ({ ...prev, [p.id]: "keep" }))}
                        className={`rounded-xl text-xs font-semibold py-2.5 px-4 transition-colors ${
                          conflicts[p.id] === "keep"
                            ? "bg-ink text-white"
                            : "ring-1 ring-border text-ink hover:bg-background"
                        }`}
                      >
                        Keep agent
                      </button>
                    </div>
                  </div>
                ))}
            </div>

            <button
              onClick={confirmDetach}
              disabled={phase === "saving"}
              className="mt-6 w-full btn-primary py-3.5 text-sm disabled:opacity-70"
            >
              {phase === "saving" ? "Setting up…" : "Confirm & become my own agent"}
            </button>
            <p className="mt-3 text-xs text-muted text-center">
              Properties set to Keep stay with their current agent and won&apos;t be attached to you.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default LandlordSelfAgent;