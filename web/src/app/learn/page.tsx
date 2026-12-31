import type { Metadata } from "next";

import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Learn" };

export default function LearnPage() {
  return (
    <ComingSoon title="Learn" step={6}>
      Topic notes and practice questions, filtered by your level. Questions you have learned are saved to your account.
    </ComingSoon>
  );
}
