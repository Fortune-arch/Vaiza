import { useState } from "react";
import { useAgent } from "../../contexts/AgentContext";

const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

const Availability = () => {
  const { availability, saveAvailability } = useAgent();
  const [draft, setDraft] = useState(() => ({
    ...availability,
    ...Object.fromEntries(DAYS.map((d) => [d, { ...availability[d] }])),
  }));
  const [saved, setSaved] = useState(false);

  const setDay = (day, patch) => {
    setDraft((prev) => ({ ...prev, [day]: { ...prev[day], ...patch } }));
    setSaved(false);
  };

  const handleSave = () => {
    saveAvailability(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const enabledCount = DAYS.filter((d) => draft[d].enabled).length;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink">Availability Settings</h1>
      <p className="mt-1 text-muted text-sm">
        Tenants can only request inspections during your available hours. Set hours for each day of the week.
      </p>

      <div className="mt-6 bg-white rounded-2xl p-5 ring-1 ring-border/60 flex items-center justify-between">
        <div>
          <p className="font-medium text-ink text-sm">Weekly availability</p>
          <p className="text-xs text-muted mt-0.5">
            {enabledCount} of 7 days active
          </p>
        </div>
        <div className="w-32 h-2 rounded-full bg-background ring-1 ring-border/60 overflow-hidden">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(enabledCount / 7) * 100}%` }} />
        </div>
      </div>

      <div className="mt-4 bg-white rounded-3xl p-5 sm:p-6 ring-1 ring-border/60">
        <div className="space-y-1">
          {DAYS.map((day) => {
            const d = draft[day];
            const label = day.charAt(0).toUpperCase() + day.slice(1);
            return (
              <div
                key={day}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 transition-colors ${
                  d.enabled ? "hover:bg-background" : "opacity-50"
                }`}
              >
                <button
                  onClick={() => setDay(day, { enabled: !d.enabled })}
                  className={`relative w-10 h-6 rounded-full transition-colors shrink-0 ${
                    d.enabled ? "bg-primary" : "bg-border"
                  }`}
                  aria-label={`Toggle ${label}`}
                >
                  <span
                    className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${
                      d.enabled ? "left-[18px]" : "left-0.5"
                    }`}
                  />
                </button>
                <span className={`w-24 font-medium text-sm ${d.enabled ? "text-ink" : "text-muted"}`}>{label}</span>
                {d.enabled ? (
                  <div className="flex items-center gap-2 flex-1 justify-end">
                    <input
                      type="time"
                      value={d.open}
                      onChange={(e) => setDay(day, { open: e.target.value })}
                      className="rounded-lg border border-border px-2.5 py-1.5 text-sm outline-none focus:border-primary bg-white"
                    />
                    <span className="text-xs text-muted">to</span>
                    <input
                      type="time"
                      value={d.close}
                      onChange={(e) => setDay(day, { close: e.target.value })}
                      className="rounded-lg border border-border px-2.5 py-1.5 text-sm outline-none focus:border-primary bg-white"
                    />
                  </div>
                ) : (
                  <span className="flex-1 text-right text-xs text-muted">Unavailable</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <button onClick={handleSave} className="mt-6 w-full btn-primary py-3.5 text-sm">
        {saved ? "Availability saved ✓" : "Save Availability"}
      </button>
      <p className="mt-3 text-center text-xs text-muted/70">
        Changes apply to future inspection requests immediately.
      </p>
    </div>
  );
};

export default Availability;