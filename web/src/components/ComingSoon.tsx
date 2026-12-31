import Link from "next/link";

type Props = { title: string; step?: number; children: React.ReactNode };

export default function ComingSoon({ title, step, children }: Props) {
  return (
    <section className="max-w-2xl">
      {step && <p className="font-mono text-sm text-teal">Step {step} in the roadmap</p>}
      <h1 className="mt-1 text-4xl font-bold">{title}</h1>
      <p className="mt-4 text-dim">{children}</p>
      <Link href="/" className="mt-8 inline-block rounded-lg border border-line px-4 py-2 hover:bg-panel">
        Back to home
      </Link>
    </section>
  );
}
