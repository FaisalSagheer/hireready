# HireReady web (Next.js)

Next.js 16 (App Router, TypeScript, Tailwind CSS 4). See the main README in the repo root.

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run lint
npm run build
```

- `src/app/` pages (one folder per route)
- `src/components/` UI pieces; files starting with "use client" run in the browser
- `src/lib/api.ts` the only place that calls the FastAPI backend
