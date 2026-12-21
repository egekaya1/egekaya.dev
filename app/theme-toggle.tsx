"use client"

import { useSyncExternalStore } from "react"

type Theme = "light" | "dark"

const listeners = new Set<() => void>()
const media = () => window.matchMedia("(prefers-color-scheme: dark)")

function currentTheme(): Theme {
  const set = document.documentElement.dataset.theme
  if (set === "light" || set === "dark") return set
  return media().matches ? "dark" : "light"
}

function subscribe(callback: () => void) {
  listeners.add(callback)
  const mq = media()
  mq.addEventListener("change", callback)
  return () => {
    listeners.delete(callback)
    mq.removeEventListener("change", callback)
  }
}

export function ThemeToggle() {
  // null on the server, so the label only renders once the real theme is known
  const theme = useSyncExternalStore<Theme | null>(subscribe, currentTheme, () => null)
  if (!theme) return null

  const next: Theme = theme === "dark" ? "light" : "dark"
  const toggle = () => {
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem("theme", next)
    } catch {}
    listeners.forEach((l) => l())
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label={`Switch to ${next} mode`}>
      {next === "dark" ? "dark" : "light"}
    </button>
  )
}
