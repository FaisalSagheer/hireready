export const LEVELS = [
  { id: "fresh", label: "Fresh" },
  { id: "beginner", label: "Beginner" },
  { id: "intermediate", label: "Intermediate" },
  { id: "pro", label: "Professional" },
] as const;

export type Level = (typeof LEVELS)[number]["id"];

export const NAV = [
  { href: "/test", label: "Timed test", step: 5 },
  { href: "/learn", label: "Learn", step: 6 },
  { href: "/coding", label: "Coding", step: 8 },
  { href: "/scenarios", label: "Scenarios", step: 8 },
  { href: "/study", label: "Study", step: 6 },
] as const;

export const TRACKS = [
  { id: "mern", name: "MERN stack", blurb: "React, Next.js, Node, Express, MongoDB, TypeScript and testing." },
  { id: "fs", name: "Full-stack", blurb: "Architecture, auth, APIs, caching, deployment and system design." },
  { id: "py", name: "Python", blurb: "Based on Google's Python Class and IT Automation with Python." },
  { id: "data", name: "Data engineering", blurb: "SQL, window functions, pipelines, modelling and orchestration." },
  { id: "bi", name: "Power BI & DAX", blurb: "Data modelling, Power Query, DAX measures and report design." },
] as const;
