import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--background) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "on-accent": "rgb(var(--on-accent) / <alpha-value>)",
        line: "rgb(var(--border) / <alpha-value>)",
        chip: "rgb(var(--chip) / <alpha-value>)",
        "chip-foreground": "rgb(var(--chip-foreground) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)",
        "panel-foreground": "rgb(var(--panel-foreground) / <alpha-value>)",
        "panel-muted": "rgb(var(--panel-muted) / <alpha-value>)",
        "panel-accent": "rgb(var(--panel-accent) / <alpha-value>)",
        "on-panel-accent": "rgb(var(--on-panel-accent) / <alpha-value>)",
      },
      keyframes: {
        // Small sideways nudge, e.g. the hero's "→ Growing into full-stack" arrow:
        // 0.8s out-and-back (first 21% of 3.8s), then rests for 3s before repeating
        "nudge-x": {
          "0%, 21%, 100%": { transform: "translateX(0)" },
          "10.5%": { transform: "translateX(3px)" },
        },
        // Mobile menu overlay fading in when the hamburger is tapped
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        // Mobile menu links rising into place one after another
        "menu-item": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        // The same nudge as "nudge-x", but upward: the footer's "Back to top ↑" arrow while hovered
        "nudge-y": {
          "0%, 21%, 100%": { transform: "translateY(0)" },
          "10.5%": { transform: "translateY(-3px)" },
        },
      },
      animation: {
        "nudge-x": "nudge-x 3.8s ease-in-out infinite",
        // Same nudge, held still for 2.5s first: the hero's arrow, so it doesn't move
        // the moment the page appears
        "nudge-x-late": "nudge-x 3.8s ease-in-out 2.5s infinite",
        "fade-in": "fade-in 200ms ease-out",
        "menu-item": "menu-item 350ms cubic-bezier(.2,.7,.2,1) both",
        "nudge-y": "nudge-y 3.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
