"use client";

import { setLevel, useLevel } from "@/lib/level-store";
import { LEVELS } from "@/lib/site";

export default function LevelSwitch() {
  const level = useLevel();

  return (
    <div role="radiogroup" aria-label="Level" className="flex overflow-x-auto rounded-lg border border-line bg-panel p-1">
      {LEVELS.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          role="radio"
          aria-checked={level === id}
          onClick={() => setLevel(id)}
          className={`shrink-0 rounded-md px-2.5 py-1.5 sm:px-3 text-sm font-semibold transition-colors ${
            level === id ? "bg-teal text-bg" : "text-dim hover:text-ink"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
