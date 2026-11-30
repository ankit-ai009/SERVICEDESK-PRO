import { useState } from "react";
import Badge from "../components/Badge.jsx";
import { PRIORITIES, STATUSES, SORTS, label, sla, downloadCsv } from "../utils.js";

export default function Tickets({ tickets, users, me, open }) {
  const [q, setQ] = useState(""), [st, setSt] = useState(""), [pr, setPr] = useState(""), [mine, setMine] = useState(false), [sort, setSort] = useState("newest");
  const nameOf = (id) => users.find((u) => u.id === id)?.name || "Unassigned";
  const rows = tickets
    .filter((t) => (!q || (t.title + t.description).toLowerCase().includes(q.toLowerCase())) && (!st || t.status === st) && (!pr || t.priority === pr) && (!mine || t.assignee_id === me.id))
    .sort(SORTS[sort]);
  return (
    <div className="space-y-3">
      <div className="grid gap-2 md:grid-cols-[2fr_1fr_1fr_1fr_auto_auto]">
        <input placeholder="Search tickets…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={st} onChange={(e) => setSt(e.target.value)}><option value="">All statuses</option>{STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}</select>
        <select value={pr} onChange={(e) => setPr(e.target.value)}><option value="">All priorities</option>{PRIORITIES.map((p) => <option key={p}>{p}</option>)}</select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}><option value="newest">Newest</option><option value="oldest">Oldest</option><option value="priority">Highest priority</option><option value="sla">Most urgent (SLA)</option></select>
        <label className="flex items-center gap-2 whitespace-nowrap text-sm"><input type="checkbox" className="!w-auto" checked={mine} onChange={(e) => setMine(e.target.checked)} />Assigned to me</label>
        <button onClick={() => downloadCsv(rows, nameOf, "tickets.csv")} className="rounded-md border border-line px-3 py-2 text-sm">Export CSV</button>
      </div>
      {rows.length === 0 ? <p className="rounded-xl border border-dashed border-line p-8 text-center text-mute">No tickets match these filters.</p> : (
        <div className="overflow-x-auto rounded-xl border border-line bg-panel">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-mute"><tr>{["#", "Ticket", "Priority", "Status", "Assignee", "SLA", "Opened"].map((h) => <th key={h} className="px-3 py-2.5 font-semibold">{h}</th>)}</tr></thead>
            <tbody>
              {rows.map((t) => (
                <tr key={t.id} onClick={() => open(t.id)} className="cursor-pointer border-t border-line hover:bg-bg">
                  <td className="px-3 py-2.5 text-mute">{t.id}</td>
                  <td className="max-w-xs truncate px-3 py-2.5 font-medium">{t.title}</td>
                  <td className="px-3 py-2.5"><Badge k={t.priority} /></td>
                  <td className="px-3 py-2.5"><Badge k={t.status} /></td>
                  <td className="px-3 py-2.5">{nameOf(t.assignee_id)}</td>
                  <td className="px-3 py-2.5"><Badge k={sla(t).tone}>{sla(t).text}</Badge></td>
                  <td className="px-3 py-2.5 text-mute">{t.created_at.slice(0, 10)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
