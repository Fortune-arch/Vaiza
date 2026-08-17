const STEPS = ["Request", "Approval", "Payment", "Confirmed", "Inspection", "Decision"];

const STATUS_STEP = {
  requested: 0,
  countered: 0,
  approved: 1,
  "payment-required": 2,
  confirmed: 3,
  inspection: 4,
  "deal-pending": 5,
  completed: 6,
};

const BookingProgress = ({ status }) => {
  const active = STATUS_STEP[status] ?? 0;
  const done = status === "completed" ? STEPS.length : active;

  return (
    <div className="w-full overflow-x-auto pb-1 -mx-1 px-1">
      <div className="flex items-center min-w-[560px]">
        {STEPS.map((label, i) => {
          const isDone = i < done;
          const isActive = i === active && status !== "completed";
          return (
            <div key={label} className="flex-1 flex items-center last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`flex items-center justify-center rounded-full transition-colors ${
                    isDone
                      ? "bg-primary text-white"
                      : isActive
                      ? "bg-primary text-white ring-4 ring-primary/20"
                      : "bg-border text-muted"
                  }`}
                  style={{ width: 34, height: 34 }}
                >
                  {isDone ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className="text-xs font-bold">{i + 1}</span>
                  )}
                </div>
                <span
                  className={`text-[11px] font-medium whitespace-nowrap ${
                    isDone || isActive ? "text-ink" : "text-muted/70"
                  }`}
                >
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-1 mb-5 rounded ${i < done ? "bg-primary" : "bg-border"}`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BookingProgress;
