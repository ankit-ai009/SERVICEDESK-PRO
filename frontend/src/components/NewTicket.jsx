import { useState } from "react";
import { PRIORITIES } from "../utils.js";

export default function NewTicket({ users, canAssign, close, create }) {
  const [f, setF] = useState({ priority: "medium" });
  const set = (k) => (e) => setF({ ...f, [k]: k === "assignee_id" ? (e.target.value ? Number(e.target.value) : null) : e.target.value });
  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 p-4" onClick={close}>
      <form onSubmit={(e) => { e.preventDefault(); create(f); }} onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg space-y-3 rounded-xl bg-panel p-5 shadow-xl">
        <h2 className="text-lg font-bold">New ticket</h2>
        <input placeholder="What's the problem?" required autoFocus onChange={set("title")} />
        <textarea rows={4} placeholder="Describe what happened, and any error messages" onChange={set("description")} />
        <div className="grid grid-cols-2 gap-3">
          <label className="text-xs font-semibold">Priority
            <select value={f.priority} onChange={set("priority")} className="mt-1">{PRIORITIES.map((p) => <option key={p}>{p}</option>)}</select>
          </label>
          {canAssign && (
            <label className="text-xs font-semibold">Assign to
              <select onChange={set("assignee_id")} className="mt-1"><option value="">Unassigned</option>{users.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}</select>
            </label>
          )}
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={close} className="rounded-md border border-line px-4 py-2 text-sm">Cancel</button>
          <button className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white">Create ticket</button>
        </div>
      </form>
    </div>
  );
}
