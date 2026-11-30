import { createRoot } from "react-dom/client";
import cfg from "./config.js";
import App from "./App.jsx";
import "./styles.css";

const root = document.documentElement.style;
Object.entries(cfg.theme).forEach(([k, v]) => k !== "status" && root.setProperty("--" + k, v));
cfg.theme.status.forEach((c, i) => root.setProperty("--s" + i, c));
root.setProperty("--font", cfg.font);
document.title = cfg.name;
createRoot(document.getElementById("root")).render(<App />);
