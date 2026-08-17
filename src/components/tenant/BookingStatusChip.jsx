const STYLES = {
  requested: { label: "Awaiting response", cls: "bg-accent/10 text-warning ring-accent/30" },
  approved: { label: "Approved", cls: "bg-success/10 text-success ring-success/30" },
  countered: { label: "New time suggested", cls: "bg-accent/10 text-warning ring-accent/30" },
  "payment-required": { label: "Payment required", cls: "bg-accent/10 text-warning ring-accent/30" },
  confirmed: { label: "Confirmed", cls: "bg-primary/10 text-primary ring-primary/20" },
  inspection: { label: "Inspection", cls: "bg-primary/10 text-primary ring-primary/20" },
  "deal-pending": { label: "Confirming deal", cls: "bg-primary/10 text-primary ring-primary/20" },
  completed: { label: "Completed", cls: "bg-background text-muted ring-border" },
  cancelled: { label: "Cancelled", cls: "bg-error/10 text-error ring-error/30" },
};

const BookingStatusChip = ({ status, className = "" }) => {
  const s = STYLES[status] || STYLES.requested;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${s.cls} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {s.label}
    </span>
  );
};

export default BookingStatusChip;
