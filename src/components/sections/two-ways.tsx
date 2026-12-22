import { ButtonLink } from "@/components/ui/button-link";

export function TwoWays() {
  return (
    <section aria-label="Who we test for" className="shell">
      <div className="grid overflow-hidden rounded-2xl md:grid-cols-[1.45fr_1fr]">
        <div className="on-indigo flex flex-col items-start bg-indigo p-7 text-white md:p-8 lg:p-12">
          <h2 className="text-[2rem] leading-[1.15] tracking-[-0.02em] md:text-title">For clinics and polyclinics</h2>
          <p className="mt-4 mb-10 max-w-[32rem] text-lg text-white/85">
            Offer your patients more tests without buying the machines. You take the sample, we collect it, test it and
            return the result to you.
          </p>
          <div className="mt-auto">
            <ButtonLink href="/clinics" variant="inverse">
              See how it works
            </ButtonLink>
          </div>
        </div>
        <div className="flex flex-col items-start bg-page p-7 md:p-8 lg:p-12">
          <h2 className="text-[1.75rem] leading-[1.2] tracking-[-0.01em]">For <span className="whitespace-nowrap">walk-in</span> patients</h2>
          <p className="mt-4 text-lg text-ink-2">Come to the lab in Sankhamul. Before you leave home, call and ask:</p>
          <ul className="mt-4 mb-10 space-y-2 text-ink-2">
            {["Do you do the test I need?", "Should I come fasting?", "What does it cost, and when are you open?"].map((q) => (
              <li key={q} className="border-l-2 border-copper pl-4">
                {q}
              </li>
            ))}
          </ul>
          <div className="mt-auto">
            <ButtonLink href="/patients" variant="secondary">
              Prepare for your test
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
