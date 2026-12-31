import type { Metadata } from "next";

import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Scenarios" };

export default function ScenariosPage() {
  return (
    <ComingSoon title="Scenarios" step={8}>
      Real workplace situations. Write your answer, see which key points you covered, then compare with a model answer.
    </ComingSoon>
  );
}
