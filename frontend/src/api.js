const API = (
  import.meta.env.VITE_API_URL ||
  "https://servicedesk-pro-9z1j.onrender.com"
).replace(/\/+$/, "");

export async function api(path, method = "GET", body, form) {
  const headers = {};
  const t = localStorage.getItem("t");
  if (t) headers.Authorization = "Bearer " + t;
  let payload;
  if (form) payload = new URLSearchParams(form);
  else if (body) { headers["Content-Type"] = "application/json"; payload = JSON.stringify(body); }
  const r = await fetch(API + path, { method, headers, body: payload });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(typeof d.detail === "string" ? d.detail : "Something went wrong. Check the fields and try again.");
  return d;
}
