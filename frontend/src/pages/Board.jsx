import { useState } from "react";
import Badge from "../components/Badge.jsx";
import { STATUSES, label, sla } from "../utils.js";

export default function Board({ tickets, users, canEdit, open, move }) {
  const [over, setOver] = useState(null);
  const nameOf = (id) => users.find((u) => u.id === id)?.name || "Unassigned";
  return (
    <>
      {canEdit && <p className="mb-3 text-sm text-mute">Drag a card to another column to change its status.</p>}
      <div className="grid gap-3 md:grid-cols-4">
        {STATUSES.map((s) => {
          const col = tickets.filter((t) => t.status === s);
          return (
            <section key={s} onDragOver={(e) => { e.preventDefault(); setOver(s); }} onDragLeave={() => setOver(null)}
              onDrop={(e) => { setOver(null); const id = Number(e.dataTransfer.getData("id")); if (canEdit && tickets.find((t) => t.id === id)?.status !== s) move(id, s); }}
              className={`min-h-40 rounded-xl border-2 p-2.5 ${over === s ? "border-accent2" : "border-transparent bg-bg"}`}>
              <h3 className="mb-2 flex justify-between px-1 text-sm font-semibold"><span className="capitalize">{label(s)}</span><span className="text-mute">{col.length}</span></h3>
              <div className="space-y-2">
                {col.map((t) => (
                  <article key={t.id} draggable={canEdit} onDragStart={(e) => e.dataTransfer.setData("id", t.id)} onClick={() => open(t.id)}
                    className="cursor-pointer space-y-2 rounded-lg border border-line bg-panel p-3 text-sm shadow-sm hover:border-accent2">
                    <p className="font-medium">{t.title}</p>
                    <div className="flex flex-wrap gap-1.5"><Badge k={t.priority} /><Badge k={sla(t).tone}>{sla(t).text}</Badge></div>
                    <p className="text-xs text-mute">#{t.id} · {nameOf(t.assignee_id)}</p>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
