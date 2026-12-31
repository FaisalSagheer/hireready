import type { Metadata } from "next";

import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Study" };

export default function StudyPage() {
  return (
    <ComingSoon title="Study" step={6}>
      One place per language: overview and history, reference pages, practice questions and exercises.
    </ComingSoon>
  );
}
