const STATUS_META = {
  listed: { label: "Listed", cls: "text-[#2563eb] bg-[#2563eb]/10 ring-[#2563eb]/20" },
  unlisted: { label: "Unlisted", cls: "text-muted bg-background ring-border" },
  pending: { label: "Pending", cls: "text-muted bg-background ring-border" },
};

export const StatusChip = ({ status }) => {
  const meta = STATUS_META[status] || STATUS_META.pending;
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${meta.cls}`}>
      {meta.label}
    </span>
  );
};