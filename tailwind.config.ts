import type { Config } from "tailwindcss";

/** Theme-aware color: resolves against the nearest `.night` / `.day` scope. */
const v = (name: string) => `rgb(var(${name}) / <alpha-value>)`;

const config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: v("--bg"),
        surface: v("--surface"),
        raised: v("--raised"),
        fg: v("--fg"),
        muted: v("--muted"),
        accent: v("--accent"),
        ok: v("--ok"),
        warn: v("--warn"),
        night: "#090A0E",
        paper: "#F3EFE7",
        ink: "#141416",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      maxWidth: {
        site: "1240px",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "out-quart": "cubic-bezier(0.25, 1, 0.5, 1)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        ping: {
          "75%, 100%": { transform: "scale(2.4)", opacity: "0" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        spin: {
          to: { transform: "rotate(360deg)" },
        },
        dash: {
          to: { strokeDashoffset: "-24" },
        },
        "flow-x": {
          "0%": { left: "0%", opacity: "0" },
          "12%, 88%": { opacity: "1" },
          "100%": { left: "calc(100% - 8px)", opacity: "0" },
        },
        "flow-y": {
          "0%": { top: "0%", opacity: "0" },
          "12%, 88%": { opacity: "1" },
          "100%": { top: "calc(100% - 8px)", opacity: "0" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration, 40s) linear infinite",
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
        ping: "ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite",
        blink: "blink 1.05s step-end infinite",
        "spin-slow": "spin 1.1s linear infinite",
        dash: "dash 1.2s linear infinite",
        "flow-x": "flow-x 2.6s cubic-bezier(0.45, 0, 0.55, 1) infinite",
        "flow-y": "flow-y 2.6s cubic-bezier(0.45, 0, 0.55, 1) infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;
