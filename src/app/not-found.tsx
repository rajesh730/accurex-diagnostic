import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="shell py-24 md:py-32">
      <h1 className="text-[2.5rem] leading-[1.08] tracking-[-0.02em] lg:text-display">This page does not exist</h1>
      <p className="mt-6 max-w-[34rem] text-lg text-ink-2">
        The link may be old or mistyped. If you are looking for a result or a test, call the lab.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <ButtonLink href={site.phone.href} variant="secondary">
          Call {site.phone.label}
        </ButtonLink>
      </div>
    </section>
  );
}
