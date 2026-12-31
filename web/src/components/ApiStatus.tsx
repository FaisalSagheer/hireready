"use client";

import { useEffect, useState } from "react";

import { API_URL, apiGet } from "@/lib/api";

type Health = { status: string; database: string };
type State = { kind: "loading" } | { kind: "ok" } | { kind: "error"; message: string };

// Calls GET /api/health from the browser. If this shows an error while the API
// is running, check CORS_ORIGINS in the API settings.
export default function ApiStatus() {
  const [state, setState] = useState<State>({ kind: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    apiGet<Health>("/api/health", { signal: controller.signal })
      .then(() => setState({ kind: "ok" }))
      .catch((err: Error) => {
        if (err.name !== "AbortError") setState({ kind: "error", message: err.message });
      });
    return () => controller.abort(); // cancel if the component unmounts
  }, []);

  const styles = {
    loading: "border-line text-dim",
    ok: "border-teal/60 text-teal",
    error: "border-red/60 text-red",
  }[state.kind];

  return (
    <div role="status" className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm ${styles}`}>
      <span aria-hidden className="size-2.5 rounded-full bg-current" />
      {state.kind === "loading" && "Checking the API…"}
      {state.kind === "ok" && "API and MySQL connected"}
      {state.kind === "error" && `Can't reach the API at ${API_URL}`}
    </div>
  );
}
