/** Surface colors are CSS variables so the dark-mode toggle can swap them (see styles.css). */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: { colors: {
    bg: "var(--sd-bg)", panel: "var(--sd-panel)", ink: "var(--sd-ink)", mute: "var(--sd-mute)",
    line: "var(--sd-line)", accent: "var(--accent)", accent2: "var(--accent2)",
  } } },
};
