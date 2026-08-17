import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const VerifyNIN = () => {
  const [nin, setNin] = useState("");
  const [phase, setPhase] = useState("form"); // form | verifying | done
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();
  const next = searchParams.get("next");
  const navigate = useNavigate();
  const { verifyNIN } = useAuth();

  const handleVerify = (e) => {
    e.preventDefault();
    const digits = nin.replace(/\s/g, "");
    if (!/^\d{11}$/.test(digits)) {
      setError("Enter a valid 11-digit NIN.");
      return;
    }
    setError("");
    setPhase("verifying");
    setTimeout(() => {
      verifyNIN();
      setPhase("done");
    }, 1400);
  };

  const continueFlow = () => {
    navigate(next || "/tenant/bookings");
  };

  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-white rounded-3xl p-7 sm:p-9 ring-1 ring-border/60 shadow-sm">
        {phase === "done" ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-success/10 flex items-center justify-center animate-fade-in">
              <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="mt-5 font-display font-bold text-2xl text-ink">Identity verified</h1>
            <p className="mt-2 text-muted text-sm">
              Your identity has been verified successfully.
            </p>
            <button onClick={continueFlow} className="mt-7 btn-primary w-full py-3.5 text-sm">
              Continue
            </button>
          </div>
        ) : (
          <>
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
              <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
              </svg>
            </div>
            <h1 className="mt-5 font-display font-bold text-2xl text-ink">Verify your identity</h1>
            <p className="mt-2 text-muted text-sm">
              Verify your identity before requesting a property inspection.
            </p>

            <form onSubmit={handleVerify} className="mt-7 space-y-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">
                  National Identification Number (NIN)
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={nin}
                  maxLength={11}
                  onChange={(e) => {
                    setNin(e.target.value.replace(/[^\d]/g, ""));
                    setError("");
                  }}
                  placeholder="11-digit NIN"
                  className="w-full rounded-xl border border-border px-4 py-3 text-sm tracking-widest outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-shadow"
                />
                <p className="mt-1.5 text-xs text-muted/70">
                  Demo only — any valid 11-digit number will work.
                </p>
              </div>

              {error && (
                <p className="text-sm text-error bg-error/10 border border-error/20 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={phase === "verifying"}
                className="w-full btn-primary py-3.5 text-sm disabled:opacity-70"
              >
                {phase === "verifying" ? "Verifying your identity…" : "Verify & Continue"}
              </button>
            </form>

            <div className="mt-6 flex items-center gap-3 text-xs text-muted/70">
              <svg className="w-4 h-4 shrink-0 text-success" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Your data is used only to verify your identity on this prototype.
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyNIN;
