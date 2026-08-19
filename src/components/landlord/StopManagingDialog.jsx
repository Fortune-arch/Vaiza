import { useState } from "react";

const StopManagingDialog = ({ title, message, managed, onConfirm, onCancel }) => {
  const [step, setStep] = useState("choice"); // choice | warning
  const restorable = managed.filter((p) => p.prevAgent).length;

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content text-center" onClick={(e) => e.stopPropagation()}>
        {step === "choice" ? (
          <>
            <div className="w-14 h-14 mx-auto rounded-full bg-warning/10 flex items-center justify-center">
              <svg className="w-7 h-7 text-warning" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="mt-4 font-display font-bold text-xl text-ink">{title}</h3>
            <p className="mt-2 text-sm text-muted">{message}</p>

            <div className="mt-6 space-y-2.5">
              <button
                onClick={() => onConfirm("restore")}
                disabled={restorable === 0}
                className="w-full btn-primary py-3 text-sm disabled:opacity-50"
              >
                {restorable === 0
                  ? "No previous agents to return to"
                  : `Return ${managed.length === 1 ? "to the previous agent" : `to previous agents (${restorable})`}`}
              </button>
              <button
                onClick={() => setStep("warning")}
                className="w-full btn-secondary py-3 text-sm"
              >
                Leave empty
              </button>
            </div>
            <button onClick={onCancel} className="mt-2 w-full py-3 text-sm font-semibold text-muted hover:text-ink transition-colors">
              Cancel
            </button>
          </>
        ) : (
          <>
            <div className="w-14 h-14 mx-auto rounded-full bg-error/10 flex items-center justify-center">
              <svg className="w-7 h-7 text-error" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="mt-4 font-display font-bold text-xl text-ink">This will delist your properties</h3>
            <p className="mt-2 text-sm text-muted">
              Leaving your properties without an agent will delist them from the marketplace —
              they&apos;ll stop receiving inspection requests until you assign an agent or list
              them again.
            </p>
            <button
              onClick={() => onConfirm("leave-empty")}
              className="mt-6 w-full btn-destructive py-3 text-sm"
            >
              Continue — delist them
            </button>
            <button onClick={() => setStep("choice")} className="mt-2 w-full btn-secondary py-3 text-sm">
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default StopManagingDialog;