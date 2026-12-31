import type { Metadata } from "next";

import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Coding" };

export default function CodingPage() {
  return (
    <ComingSoon title="Coding" step={8}>
      LeetCode-style problems in JavaScript, Python and SQL. Code runs in your browser; your solved problems are saved through the API.
    </ComingSoon>
  );
}
