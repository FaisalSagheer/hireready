import Link from "next/link";
import { Suspense } from "react";

import LevelSwitch from "./LevelSwitch";
import NavLinks from "./NavLinks";

// A Server Component: it renders on the server and sends plain HTML.
// Only the interactive pieces (NavLinks, LevelSwitch) are Client Components.
export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-deep/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3">
        <Link href="/" className="font-display text-2xl font-bold">
          Hire<span className="text-sun">Ready</span>
        </Link>
        {/* NavLinks reads the URL; Suspense keeps the header prerendered (Cache Components) */}
        <Suspense fallback={<div className="order-last h-10 w-full md:order-none md:w-auto md:flex-1" />}>
          <NavLinks />
        </Suspense>
        <LevelSwitch />
      </div>
    </header>
  );
}
