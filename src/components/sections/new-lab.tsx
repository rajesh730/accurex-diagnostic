import { ButtonLink } from "@/components/ui/button-link";

export function NewLab() {
  return (
    <section aria-labelledby="new-title" className="bg-page">
      <div className="shell grid gap-8 py-20 md:py-28 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <h2 id="new-title" className="text-[2rem] leading-[1.15] tracking-[-0.02em] md:text-5xl md:leading-[1.1]">
          We are a new lab, and we would like to be your clinic’s lab
        </h2>
        <div className="space-y-5 text-lg text-ink-2">
          <p>
            Accurex Diagnostic is newly established in Sankhamul. We started it because good machines are out of reach
            for many clinics, and their patients should not go without a test for that reason.
          </p>
          <p>We have no long history to show you yet. So ask us anything, and judge us by the work.</p>
          <div className="pt-3">
            <ButtonLink href="/about" variant="secondary">
              Read about the lab
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
