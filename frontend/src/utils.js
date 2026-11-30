export const PRIORITIES = ["low", "medium", "high", "critical"];
export const STATUSES = ["open", "in_progress", "resolved", "closed"];
export const label = (s) => s.replace("_", " ");
export const isActive = (t) => !["resolved", "closed"].includes(t.status);

// Time allowed to resolve a ticket, by priority (client-side SLA policy).
const HOURS = { critical: 4, high: 8, medium: 24, low: 72 };
export const slaMs = (t) =>
  isActive(t) ? new Date(t.created_at + "Z").getTime() + HOURS[t.priority] * 36e5 - Date.now() : Infinity;

export function sla(t) {
  if (!isActive(t)) return { text: "Done", tone: "done" };
  const ms = slaMs(t), h = Math.max(1, Math.round(Math.abs(ms) / 36e5));
  return ms < 0 ? { text: `Overdue ${h}h`, tone: "late" } : { text: `${h}h left`, tone: ms < 2 * 36e5 ? "warn" : "ok" };
}

export const SORTS = {
  newest: (a, b) => b.id - a.id,
  oldest: (a, b) => a.id - b.id,
  priority: (a, b) => PRIORITIES.indexOf(b.priority) - PRIORITIES.indexOf(a.priority),
  sla: (a, b) => slaMs(a) - slaMs(b),
};

export function downloadCsv(rows, nameOf, file) {
  const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [["id", "title", "priority", "status", "assignee", "created", "sla"],
    ...rows.map((t) => [t.id, t.title, t.priority, t.status, nameOf(t.assignee_id), t.created_at, sla(t).text])];
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([lines.map((r) => r.map(q).join(",")).join("\n")], { type: "text/csv" }));
  a.download = file; a.click(); URL.revokeObjectURL(a.href);
}
