import cfg from "../config.js";
import logo from "../assets/favicon.svg";

const TABS = [["dashboard", "Dashboard"], ["tickets", "Tickets"], ["board", "Board"]];

export default function Topbar({ user, tab, setTab, count, onNew, dark, toggleDark, out }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-panel">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-2.5">
        <div className="flex items-center gap-2 font-bold"><img src={logo} alt="" width="26" height="26" />{cfg.name}</div>
        <nav className="flex gap-1 rounded-full bg-bg p-1 text-sm">
          {TABS.map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)}
              className={`rounded-full px-3.5 py-1.5 font-medium ${tab === k ? "bg-accent text-white" : "text-mute hover:text-ink"}`}>
              {l}{k === "tickets" && <span className="ml-1.5 text-xs opacity-80">{count}</span>}
            </button>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <button onClick={onNew} className="rounded-md bg-accent px-3.5 py-2 text-sm font-semibold text-white hover:brightness-110">+ New ticket</button>
          <button onClick={toggleDark} className="rounded-md border border-line px-3 py-2 text-sm">{dark ? "Light" : "Dark"}</button>
          <div className="text-right text-xs leading-tight">
            <b>{user.name}</b><br /><span className="text-mute">{user.role} · </span>
            <button className="underline" onClick={out}>Sign out</button>
          </div>
        </div>
      </div>
    </header>
  );
}
