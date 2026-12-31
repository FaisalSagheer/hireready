// The chosen level, saved in the browser's localStorage.
// React reads it with useSyncExternalStore: the right hook for state that lives
// outside React. Every component that uses useLevel() updates together.
// In Step 4 (login) the level moves to the user's profile in MySQL.
import { useSyncExternalStore } from "react";

import { LEVELS, type Level } from "./site";

const KEY = "hr-level";
const DEFAULT: Level = "intermediate";
const listeners = new Set<() => void>();

function read(): Level {
  try {
    const saved = localStorage.getItem(KEY);
    return LEVELS.some((l) => l.id === saved) ? (saved as Level) : DEFAULT;
  } catch {
    return DEFAULT; // storage can be blocked (private mode)
  }
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange); // changes from other tabs
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function setLevel(level: Level) {
  try {
    localStorage.setItem(KEY, level);
  } catch {}
  listeners.forEach((fn) => fn());
}

export function useLevel(): Level {
  // third argument: the value used on the server, where there is no localStorage
  return useSyncExternalStore(subscribe, read, () => DEFAULT);
}
