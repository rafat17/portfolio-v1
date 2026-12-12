"use client";

import { useEffect, useRef, useState } from "react";
import classNames from "classnames";

type Theme = "light" | "dark";

const getActiveTheme = (): Theme => {
  const chosen = document.documentElement.dataset.theme;
  
  if (chosen === "light" || chosen === "dark") {
    return chosen
  }

  if(window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark"
  }

  return "light"

};

const SunIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="4" strokeWidth="2" />
    <path
      strokeLinecap="round"
      strokeWidth="2"
      d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
    />
  </svg>
);

const MoonIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"
    />
  </svg>
);

const ThemeToggle = ({ className = "" }: { className?: string }) => {
  // Unknown until mounted: the server can't see the visitor's saved or system theme
  const [theme, setTheme] = useState<Theme | null>(null);
  const transitionTimer = useRef<number | undefined>(undefined);

  useEffect(() => {

    const currentActiveTheme = getActiveTheme();

    setTheme(currentActiveTheme);

    // Follow system changes while the visitor hasn't picked a theme themselves
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    // Re-read on each change: a saved choice still wins, otherwise follow the system
    const onChange = () => setTheme(getActiveTheme());
    
    media.addEventListener("change", onChange);

    return () => {
      media.removeEventListener("change", onChange);
    }
     
  }, []);

  const handleToggle = () => {
    const next: Theme = getActiveTheme() === "dark" ? "light" : "dark";
    const root = document.documentElement;

    // Fade colours for this switch only (see .theme-transition in globals.css)
    root.classList.add("theme-transition");
    window.clearTimeout(transitionTimer.current);
    transitionTimer.current = window.setTimeout(
      () => root.classList.remove("theme-transition"),
      350
    );

    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage blocked: the choice still applies for this visit
    }
    setTheme(next);
  };

  const label =
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className={classNames(
        "w-8 h-8 flex items-center justify-center rounded-full border border-line text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent",
        className
      )}
    >
      {theme === "dark" && <SunIcon />}
      {theme === "light" && <MoonIcon />}
    </button>
  );
};

export default ThemeToggle;
