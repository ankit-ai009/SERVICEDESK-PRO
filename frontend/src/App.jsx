import { useEffect, useState } from "react";
import { api } from "./api.js";
import Auth from "./components/Auth.jsx";
import Topbar from "./components/Topbar.jsx";
import NewTicket from "./components/NewTicket.jsx";
import TicketDrawer from "./components/TicketDrawer.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Tickets from "./pages/Tickets.jsx";
import Board from "./pages/Board.jsx";

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("u") || "null"));
  const [tab, setTab] = useState("dashboard");
  const [tickets, setTickets] = useState([]);
  const [users, setUsers] = useState([]);
  const [sel, setSel] = useState(null);
  const [creating, setCreating] = useState(false);
  const [err, setErr] = useState("");
  const [dark, setDark] = useState(() => localStorage.getItem("dark") === "1");

  useEffect(() => { document.documentElement.classList.toggle("dark", dark); localStorage.setItem("dark", dark ? "1" : "0"); }, [dark]);
  const out = () => { localStorage.removeItem("t"); localStorage.removeItem("u"); setUser(null); };
  const load = async () => {
    try { const [t, u] = await Promise.all([api("/tickets"), api("/users")]); setTickets(t); setUsers(u); }
    catch (e) { setErr(e.message); if (/Session|Account/.test(e.message)) out(); }
  };
  useEffect(() => { if (user) load(); }, [user]);

  const act = async (fn) => { try { setErr(""); await fn(); await load(); return true; } catch (e) { setErr(e.message); return false; } };
  const close = (ok, fn) => ok && fn();
  const save = async (id, b) => close(await act(() => api(`/tickets/${id}`, "PATCH", b)), () => setSel(null));
  const move = (id, status) => act(() => api(`/tickets/${id}`, "PATCH", { status }));
  const create = async (b) => close(await act(() => api("/tickets", "POST", b)), () => setCreating(false));
  const remove = async (id) => close(await act(() => api(`/tickets/${id}`, "DELETE")), () => setSel(null));

  if (!user) return <Auth onAuth={setUser} />;
  const canEdit = ["admin", "technician"].includes(user.role);
  const t = tickets.find((x) => x.id === sel);
  return (
    <>
      <Topbar user={user} tab={tab} setTab={setTab} count={tickets.length} onNew={() => setCreating(true)} dark={dark} toggleDark={() => setDark(!dark)} out={out} />
      <main className="mx-auto max-w-7xl px-4 py-6">
        {err && <p className="mb-4 rounded-md bg-red-100 px-3 py-2 text-sm text-red-800">{err}</p>}
        {tab === "dashboard" && <Dashboard tickets={tickets} users={users} open={setSel} />}
        {tab === "tickets" && <Tickets tickets={tickets} users={users} me={user} open={setSel} />}
        {tab === "board" && <Board tickets={tickets} users={users} canEdit={canEdit} open={setSel} move={move} />}
      </main>
      {t && <TicketDrawer key={t.id} t={t} users={users} canEdit={canEdit} admin={user.role === "admin"} close={() => setSel(null)} save={save} remove={remove} />}
      {creating && <NewTicket users={users} canAssign={canEdit} close={() => setCreating(false)} create={create} />}
    </>
  );
}
