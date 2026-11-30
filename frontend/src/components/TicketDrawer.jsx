import { useState } from "react";
import Badge from "./Badge.jsx";
import { PRIORITIES, STATUSES, label, sla } from "../utils.js";

export default function TicketDrawer({ t, users, canEdit, admin, close, save, remove }) {
  const [f, setF] = useState({ title: t.title, description: t.description, priority: t.priority,
    status: t.status, assignee_id: t.assignee_id ?? "", resolution: t.resolution });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const s = sla(t);
  const submit = (e) => { e.preventDefault(); save(t.id, { ...f, assignee_id: f.assignee_id === "" ? null : Number(f.assignee_id) }); };
  const Field = ({ name, children }) => <label className="block text-xs font-semibold">{name}<div className="mt-1 font-normal">{children}</div></label>;
  return (
    <div className="fixed inset-0 z-30 flex justify-end bg-black/40" onClick={close}>
      <form onSubmit={submit} onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-md space-y-3 overflow-y-auto bg-panel p-5 shadow-xl">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-mute">Ticket #{t.id} · opened {t.created_at.slice(0, 10)}</p>
            <div className="mt-1 flex gap-1.5"><Badge k={t.priority} /><Badge k={s.tone}>{s.text}</Badge></div>
          </div>
          <button type="button" onClick={close} aria-label="Close" className="px-2 text-lg">✕</button>
        </div>
        <fieldset disabled={!canEdit} className="space-y-3">
          <Field name="Summary"><input value={f.title} required onChange={set("title")} /></Field>
          <Field name="Details"><textarea rows={4} value={f.description} onChange={set("description")} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field name="Status"><select value={f.status} onChange={set("status")}>{STATUSES.map((x) => <option key={x} value={x}>{label(x)}</option>)}</select></Field>
            <Field name="Priority"><select value={f.priority} onChange={set("priority")}>{PRIORITIES.map((x) => <option key={x}>{x}</option>)}</select></Field>
          </div>
          <Field name="Assigned technician">
            <select value={f.assignee_id} onChange={set("assignee_id")}><option value="">Unassigned</option>{users.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}</select>
          </Field>
          <Field name="Resolution notes"><textarea rows={3} value={f.resolution} placeholder="What fixed it?" onChange={set("resolution")} /></Field>
        </fieldset>
        {canEdit ? (
          <div className="flex items-center gap-2 pt-1">
            <button className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white">Save changes</button>
            {admin && <button type="button" onClick={() => confirm("Delete this ticket?") && remove(t.id)} className="ml-auto text-sm text-red-600 underline">Delete</button>}
          </div>
        ) : <p className="text-sm text-mute">Only technicians and admins can edit tickets.</p>}
      </form>
    </div>
  );
}
