"use client";

export default function Theme({thai=false}: {thai?:boolean}) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#1e1e1e" : "#fcfcfc");
    try { localStorage.setItem("theme", next); } catch {}
  }

  return <button className="theme" aria-label="Switch theme" onClick={toggle}>
    <span>{thai ? "โหมดมืด" : "dark"}</span><span>{thai ? "โหมดสว่าง" : "light"}</span>
  </button>;
}
