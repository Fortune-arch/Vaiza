import { useRef, useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const LandlordVerify = () => {
  const navigate = useNavigate();
  const { user, verifyLandlord } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "", nin: "" });
  const [document, setDocument] = useState(null); // { name, url }
  const [error, setError] = useState("");
  const [phase, setPhase] = useState("form"); // form | submitting | submitted
  const fileRef = useRef(null);

  if (!user || user.role !== "landlord") {
    return <Navigate to="/signup?role=landlord" replace />;
  }

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setDocument({ name: file.name, url: reader.result });
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError("Please enter your full name.");
    if (!form.phone.trim()) return setError("Please enter your phone number.");
    if (!/^\d{11}$/.test(form.nin.replace(/\s/g, ""))) return setError("Enter a valid 11-digit NIN.");
    if (!document) return setError("Please upload an ID document.");
    setError("");
    setPhase("submitting");
    setTimeout(() => setPhase("submitted"), 1600);
  };

  const handleApprove = () => {
    verifyLandlord();
    navigate("/landlord/dashboard");
  };

  const inputCls =
    "w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-shadow placeholder:text-muted/60";

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-5 sm:px-8 py-8 sm:py-12">
        <Link to="/" className="font-display font-bold text-xl sm:text-2xl text-ink">
          Vaiza<span className="text-accent">.</span>
        </Link>

        <div className="mt-8 bg-white rounded-3xl ring-1 ring-border/60 shadow-sm p-7 sm:p-9">
          {phase === "form" && (
            <>
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h1 className="mt-5 font-display font-bold text-2xl text-ink">Verify your identity</h1>
              <p className="mt-1.5 text-muted text-sm">
                Complete verification before adding and managing properties.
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
                    <label className="block text-sm font-medium text-ink mb-1.5">NIN</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={11}
                      value={form.nin}
                      onChange={set("nin")}
                      placeholder="11-digit NIN"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">ID Document</label>
                  <input ref={fileRef} type="file" accept="image/*,.pdf" onChange={handleFile} className="hidden" />
                  {document ? (
                    <div className="flex items-center gap-4 rounded-xl ring-1 ring-border p-3">
                      {document.url.startsWith("data:image") ? (
                        <img src={document.url} alt="ID preview" className="w-20 h-14 rounded-lg object-cover ring-1 ring-border" />
                      ) : (
                        <div className="w-20 h-14 rounded-lg bg-background flex items-center justify-center">
                          <svg className="w-6 h-6 text-muted" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-ink truncate">{document.name}</p>
                        <p className="text-xs text-muted">Ready to submit</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setDocument(null);
                          if (fileRef.current) fileRef.current.value = "";
                        }}
                        className="text-xs font-semibold text-error hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="w-full rounded-xl border-2 border-dashed border-border px-4 py-8 text-center hover:border-primary hover:bg-primary/5 transition-colors"
                    >
                      <svg className="w-7 h-7 mx-auto text-muted" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                      </svg>
                      <p className="mt-2 text-sm font-medium text-ink">Upload ID</p>
                      <p className="text-xs text-muted mt-0.5">NIN slip, passport, or driver's license (demo only)</p>
                    </button>
                  )}
                </div>

                {error && (
                  <p className="text-sm text-error bg-error/10 border border-error/20 rounded-lg px-3 py-2">{error}</p>
                )}

                <button type="submit" className="w-full btn-primary py-3.5 text-sm">
                  Submit for Verification
                </button>
              </form>
            </>
          )}

          {phase === "submitting" && (
            <div className="py-16 text-center">
              <div className="w-10 h-10 mx-auto rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
              <p className="mt-5 font-medium text-ink">Submitting your information...</p>
              <p className="mt-1 text-sm text-muted">Please wait, this may take a few seconds.</p>
            </div>
          )}

          {phase === "submitted" && (
            <div className="text-center py-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-success/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="mt-5 font-display font-bold text-2xl text-ink">Your verification is under review</h1>
              <p className="mt-2 text-muted text-sm">
                We&apos;ll let you know when your landlord account is ready.
              </p>

              {/* Progress indicator */}
              <div className="mt-8 max-w-sm mx-auto text-left space-y-3">
                {[
                  { label: "Account created", state: "done" },
                  { label: "Information submitted", state: "done" },
                  { label: "Verification under review", state: "active" },
                  { label: "Account activated", state: "todo" },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-3">
                    {s.state === "done" ? (
                      <span className="w-6 h-6 rounded-full bg-success/10 flex items-center justify-center shrink-0">
                        <svg className="w-3.5 h-3.5 text-success" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : s.state === "active" ? (
                      <span className="w-6 h-6 rounded-full bg-warning/10 ring-2 ring-warning/40 flex items-center justify-center shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-warning animate-pulse" />
                      </span>
                    ) : (
                      <span className="w-6 h-6 rounded-full bg-background ring-1 ring-border flex items-center justify-center shrink-0">
                        <span className="w-2 h-2 rounded-full bg-muted/40" />
                      </span>
                    )}
                    <span
                      className={`text-sm ${
                        s.state === "done" ? "text-ink" : s.state === "active" ? "font-semibold text-ink" : "text-muted"
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Prototype control */}
              <div className="mt-9 rounded-2xl bg-background ring-1 ring-border/60 p-5 text-left">
                <p className="text-[11px] font-semibold text-muted/70 uppercase tracking-widest">Prototype Control</p>
                <p className="mt-1.5 text-sm text-muted">
                  This is a frontend demo — approval is simulated. Click below to activate your landlord account.
                </p>
                <button onClick={handleApprove} className="mt-4 w-full btn-primary py-3.5 text-sm">
                  Simulate Verification Approval
                </button>
              </div>

              <Link to="/" className="mt-5 block text-center text-sm font-medium text-muted hover:text-ink transition-colors">
                Return to browsing
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LandlordVerify;