import { useState } from "react";
import { Link } from "react-router-dom";
import { useAgent } from "../../contexts/AgentContext";
import { formatFee } from "../../utils/fees";

const Billing = () => {
  const { transactions } = useAgent();
  const [methods, setMethods] = useState([
    { id: "pm-1", label: "GTBank •••• 8842", primary: true },
  ]);
  const [showAdd, setShowAdd] = useState(false);

  const handleAddMethod = () => {
    const id = `pm-${Date.now()}`;
    setMethods((m) => [...m, { id, label: "New card •••• 0000", primary: false }]);
    setShowAdd(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink">Billing & Payouts</h1>
      <p className="mt-1 text-muted text-sm">
        Inspection fee payouts from completed inspections, and your payout methods. Listing fees are paid by landlords,
        not agents.
      </p>

      {/* Payment history */}
      <div className="mt-6 bg-white rounded-3xl p-5 sm:p-6 ring-1 ring-border/60">
        <h2 className="font-display font-semibold text-lg text-ink">Payment history</h2>
        <div className="mt-4 space-y-3">
          {transactions.length === 0 && <p className="text-sm text-muted">No transactions yet.</p>}
          {transactions.map((t) => (
            <div key={t.id} className="flex items-center justify-between gap-3 rounded-xl bg-background px-4 py-3">
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink truncate">{t.label}</p>
                <p className="text-xs text-muted">{t.date}</p>
              </div>
              <p className="font-semibold text-ink text-sm shrink-0">{formatFee(t.amount)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Payment methods */}
      <div className="mt-6 bg-white rounded-3xl p-5 sm:p-6 ring-1 ring-border/60">
        <h2 className="font-display font-semibold text-lg text-ink">Payment methods</h2>
        <div className="mt-4 space-y-3">
          {methods.map((m) => (
            <div key={m.id} className="flex items-center justify-between gap-3 rounded-xl border border-border px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                  <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h3m-6 4h16a2 2 0 002-2V7a2 2 0 00-2-2H3a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-ink">{m.label}</p>
                  {m.primary && <p className="text-[11px] text-primary font-semibold">Default payout method</p>}
                </div>
              </div>
              <button className="text-xs font-semibold text-muted hover:text-ink transition-colors">Remove</button>
            </div>
          ))}
        </div>
        {showAdd ? (
          <div className="mt-4 rounded-xl border border-border p-4">
            <p className="text-sm text-muted">
              Demo only — in production this would open a secure card/bank setup flow.
            </p>
            <div className="mt-3 flex gap-2">
              <button onClick={handleAddMethod} className="btn-primary text-xs py-2.5 px-4">Confirm Add</button>
              <button onClick={() => setShowAdd(false)} className="btn-ghost text-xs py-2.5 px-3">Cancel</button>
            </div>
          </div>
        ) : (
          <button onClick={() => setShowAdd(true)} className="mt-4 w-full btn-secondary py-3 text-sm">
            Add Payment Method
          </button>
        )}
      </div>

      <p className="mt-6 text-center text-xs text-muted/70">
        Inspection fee payouts are settled to your default method within 48 hours of a completed inspection.
      </p>
      <Link to="/agent/availability" className="mt-3 block text-center text-sm font-semibold text-primary hover:underline">
        Manage availability hours
      </Link>
    </div>
  );
};

export default Billing;