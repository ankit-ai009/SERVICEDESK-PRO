import Badge from "../components/Badge.jsx";
import { PRIORITIES, isActive, sla, slaMs } from "../utils.js";

const Panel = ({ title, children }) => <section className="rounded-xl border border-line bg-panel p-4"><h3 className="mb-3 font-semibold">{title}</h3>{children}</section>;
const Row = ({ name, n, max, color }) => (
  <div className="mb-2 text-sm">
    <div className="mb-1 flex justify-between"><span className="capitalize">{name}</span><span className="text-mute">{n}</span></div>
    <div className="h-2 rounded-full bg-bg"><div className="h-2 rounded-full" style={{ width: `${(n / max) * 100}%`, background: color }} /></div>
  </div>
);

export default function Dashboard({ tickets, users, open }) {
  const n = (f) => tickets.filter(f).length;
  const active = tickets.filter(isActive);
  const kpis = [["Open", n((t) => t.status === "open"), "#d9822b"], ["In progress", n((t) => t.status === "in_progress"), "#2f6fb3"],
    ["Resolved", n((t) => t.status === "resolved"), "#2a8a5b"], ["SLA breached", active.filter((t) => sla(t).tone === "late").length, "#c62828"]];
  const byP = PRIORITIES.map((p) => [p, active.filter((t) => t.priority === p).length]).reverse();
  const work = users.map((u) => [u.name, active.filter((t) => t.assignee_id === u.id).length]).filter((x) => x[1]).sort((a, b) => b[1] - a[1]);
  const un = active.filter((t) => !t.assignee_id).length;
  if (un) work.push(["Unassigned", un]);
  const urgent = [...active].sort((a, b) => slaMs(a) - slaMs(b)).slice(0, 5);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {kpis.map(([l, v, c]) => (
          <div key={l} className="rounded-xl border border-line bg-panel p-4" style={{ borderTop: `4px solid ${c}` }}>
            <p className="text-3xl font-bold">{v}</p><p className="text-sm text-mute">{l}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Panel title="Active tickets by priority">{byP.map(([p, v]) => <Row key={p} name={p} n={v} max={Math.max(1, ...byP.map((x) => x[1]))} color="var(--accent)" />)}</Panel>
        <Panel title="Technician workload">
          {work.length ? work.map(([nm, v]) => <Row key={nm} name={nm} n={v} max={work[0][1]} color="var(--accent2)" />) : <p className="text-sm text-mute">No active tickets.</p>}
        </Panel>
      </div>
      <Panel title="Needs attention first">
        {urgent.length ? urgent.map((t) => (
          <button key={t.id} onClick={() => open(t.id)} className="flex w-full items-center gap-3 border-t border-line py-2 text-left text-sm first:border-0 hover:text-accent2">
            <span className="text-mute">#{t.id}</span><span className="flex-1 truncate">{t.title}</span><Badge k={t.priority} /><Badge k={sla(t).tone}>{sla(t).text}</Badge>
          </button>
        )) : <p className="text-sm text-mute">Nothing waiting. Nice.</p>}
      </Panel>
    </div>
  );
}
