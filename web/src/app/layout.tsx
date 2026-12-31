import type { Metadata } from "next";
import { Red_Hat_Display, Red_Hat_Mono, Red_Hat_Text } from "next/font/google";

import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

// next/font downloads the fonts at build time and serves them from your own
// site: no request to Google from the visitor's browser, and no layout shift.
const display = Red_Hat_Display({ variable: "--font-red-hat-display", subsets: ["latin"] });
const text = Red_Hat_Text({ variable: "--font-red-hat-text", subsets: ["latin"] });
const mono = Red_Hat_Mono({ variable: "--font-red-hat-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "HireReady", template: "%s · HireReady" },
  description:
    "Interview prep from fresher to professional: timed tests, learning notes, coding problems and scenarios.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans text-[17px] leading-relaxed">
        <SiteHeader />
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10">{children}</main>
        {/* STEP 1B EXERCISE: add your <Footer /> here (see README) */}
      </body>
    </html>
  );
}
