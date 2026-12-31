import type { Metadata } from "next";

import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Timed test" };

export default function TestPage() {
  return (
    <ComingSoon title="Timed test" step={5}>
      Pick a track and level, answer questions against the clock, and get a score with explanations. Each attempt is saved to MySQL so you can track your scores over time.
    </ComingSoon>
  );
}
