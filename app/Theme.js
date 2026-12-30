"use client";
import { FiMoon, FiSun } from "react-icons/fi";

export default function Theme() {
  function toggle() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  }
  return <button className="theme" onClick={toggle} aria-label="Toggle light and dark mode">
    <FiMoon className="moon"/><FiSun className="sun"/>
  </button>;
}
