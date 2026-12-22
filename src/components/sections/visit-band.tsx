import { ButtonLink } from "@/components/ui/button-link";
import { site } from "@/content/site";

export function VisitBand() {
  return (
    <section aria-labelledby="visit-title" className="bg-page">
      <div className="shell flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-20">
        <div>
          <h2 id="visit-title" className="text-[2rem] leading-[1.15] tracking-[-0.02em] md:text-title">
            Find us in Sankhamul
          </h2>
          <p className="mt-3 text-lg text-ink-2">
            {site.address.line}, {site.address.country}
          </p>
          {site.hours && <p className="mt-1 text-lg text-ink-2">{site.hours}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={site.phone.href}>Call {site.phone.label}</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact and directions
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
