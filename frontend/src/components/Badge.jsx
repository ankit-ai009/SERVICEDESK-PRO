const COLORS = { critical: "#c62828", high: "#d9822b", medium: "#2f6fb3", low: "#6b7b78",
  open: "#d9822b", in_progress: "#2f6fb3", resolved: "#2a8a5b", closed: "#6b7b78",
  late: "#c62828", warn: "#d9822b", ok: "#2a8a5b", done: "#6b7b78" };

export default function Badge({ k, children }) {
  return (
    <span className="inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold capitalize"
      style={{ color: COLORS[k], background: `color-mix(in srgb, ${COLORS[k]} 14%, transparent)` }}>
      {children ?? k.replace("_", " ")}
    </span>
  );
}
