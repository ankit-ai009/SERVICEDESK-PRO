import { useState } from "react";
import cfg from "../config.js";
import { api } from "../api.js";
import logo from "../assets/favicon.svg";

export default function Auth({ onAuth }) {
  const [reg, setReg] = useState(false);
  const [f, setF] = useState({});
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const go = async (e) => {
    e.preventDefault(); setErr("");
    try {
      const d = reg ? await api("/auth/register", "POST", f)
                    : await api("/auth/login", "POST", null, { username: f.email, password: f.password });
      localStorage.setItem("t", d.access_token);
      localStorage.setItem("u", JSON.stringify(d.user));
      onAuth(d.user);
    } catch (x) { setErr(x.message); }
  };
  return (
    <main className="grid min-h-screen md:grid-cols-2">
      <div className="hidden flex-col justify-between bg-accent p-10 text-white md:flex">
        <div className="flex items-center gap-2 text-lg font-bold"><img src={logo} alt="" width="30" height="30" />{cfg.name}</div>
        <div>
          <h1 className="text-4xl font-bold leading-tight">Every issue tracked until it is fixed.</h1>
          <p className="mt-3 max-w-sm text-white/80">Raise tickets, watch SLA timers, and move work across the board.</p>
        </div>
        <p className="text-sm text-white/70">Tickets · SLA timers · Kanban board · Dark mode</p>
      </div>
      <div className="flex items-center justify-center p-6">
        <form onSubmit={go} className="w-full max-w-sm space-y-3">
          <h2 className="text-2xl font-bold">{reg ? "Create your account" : "Welcome back"}</h2>
          {reg && <input placeholder="Full name" required onChange={set("name")} />}
          <input type="email" placeholder="Email" required onChange={set("email")} />
          <input type="password" placeholder="Password (6+ characters)" required minLength={6} onChange={set("password")} />
          {err && <p className="rounded-md bg-red-100 px-3 py-2 text-sm text-red-800">{err}</p>}
          <button className="w-full rounded-md bg-accent py-2.5 font-semibold text-white hover:brightness-110">{reg ? "Create account" : "Sign in"}</button>
          <button type="button" className="text-sm underline" onClick={() => setReg(!reg)}>{reg ? "I already have an account" : "Create an account"}</button>
        </form>
      </div>
    </main>
  );
}
