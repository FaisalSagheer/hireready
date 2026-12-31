import Link from "next/link";

import ApiStatus from "@/components/ApiStatus";
import { NAV, TRACKS } from "@/lib/site";

const MODES: Record<string, string> = {
  "/test": "Timed multiple-choice tests with written answers, scored at the end.",
  "/learn": "Notes and practice questions by topic, with progress saved to your account.",
  "/coding": "LeetCode-style problems in JavaScript, Python and SQL, run in your browser.",
  "/scenarios": "Real workplace situations: write your answer, then compare with a model answer.",
  "/study": "Everything for one language in one place: reference, questions and exercises.",
};

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="space-y-6">
        <ApiStatus />
        <h1 className="max-w-3xl text-5xl font-bold leading-tight md:text-6xl">
          Get ready for your next <span className="text-sun">developer interview</span>
        </h1>
        <p className="max-w-2xl text-lg text-dim">
          Practise from fresher to professional level across MERN, full-stack, Python, data engineering and Power
          BI, with timed tests, notes, coding problems and real scenarios.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/test" className="rounded-lg bg-sun px-5 py-3 font-semibold text-bg hover:bg-sun/90">
            Start a timed test
          </Link>
          <Link href="/learn" className="rounded-lg border border-line px-5 py-3 font-semibold hover:bg-panel">
            Browse topics
          </Link>
        </div>
      </section>

      <section aria-labelledby="modes">
        <h2 id="modes" className="text-2xl font-bold">
          Ways to practise
        </h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {NAV.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="block h-full rounded-xl border border-line bg-panel p-5 transition-colors hover:border-teal"
              >
                <h3 className="text-xl font-bold">{label}</h3>
                <p className="mt-2 text-dim">{MODES[href]}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tracks">
        <h2 id="tracks" className="text-2xl font-bold">
          Tracks
        </h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRACKS.map((t) => (
            <li key={t.id} className="rounded-xl border border-line border-l-4 border-l-teal bg-deep p-5">
              <h3 className="text-lg font-bold">{t.name}</h3>
              <p className="mt-1 text-dim">{t.blurb}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
