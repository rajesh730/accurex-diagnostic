import Link from "next/link";
import { commonTests } from "@/content/common-tests";

/** Short teaser on Home. The full table is on /patients. */
export function TestsPreview() {
  return (
    <section aria-labelledby="tests-title" className="shell grid gap-10 pt-20 md:pt-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
      <div>
        <h2 id="tests-title" className="text-[2rem] leading-[1.15] tracking-[-0.02em] md:text-title">
          What is that test for?
        </h2>
        <p className="mt-4 max-w-[30rem] text-lg text-ink-2">
          Test names are hard to read off a doctor’s note. Here are four that come up often, in plain words.
        </p>
        <Link
          href="/patients#tests"
          className="mt-6 inline-block font-medium text-indigo underline decoration-indigo/30 underline-offset-4 transition-colors duration-150 hover:decoration-indigo"
        >
          See more tests and who should fast
        </Link>
      </div>
      <dl className="border-t border-line">
        {commonTests.slice(0, 4).map(({ name, looksAt }) => (
          <div key={name} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[1fr_1.4fr] sm:gap-6">
            <dt className="text-lg font-medium">{name}</dt>
            <dd className="text-lg text-ink-2">{looksAt}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
