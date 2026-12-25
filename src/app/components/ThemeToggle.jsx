"use client";

import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

const LIGHT_THEME = "mentorlagbe-light";
const DARK_THEME = "mentorlagbe-dark";

export default function ThemeToggle({ className = "" }) {
  const [theme, setTheme] = useState(LIGHT_THEME);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current =
      document.documentElement.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? DARK_THEME
        : LIGHT_THEME);
    setTheme(current);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const next = theme === DARK_THEME ? LIGHT_THEME : DARK_THEME;
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("mentorlagbe-theme", next);
    } catch {
      // Ignore storage access errors in restricted browsers
    }
    setTheme(next);
  };

  const isDark = theme === DARK_THEME;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`btn btn-ghost btn-square btn-sm border border-base-300/80 hover:border-primary/40 ${className}`}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {mounted ? (
        isDark ? (
          <FiSun className="h-4 w-4 text-amber-400" />
        ) : (
          <FiMoon className="h-4 w-4 text-slate-700" />
        )
      ) : (
        <span className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
