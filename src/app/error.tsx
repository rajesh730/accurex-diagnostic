"use client";

import { useEffect } from "react";
import { buttonBase, ButtonLink } from "@/components/ui/button-link";
import { site } from "@/content/site";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="shell py-24 md:py-32">
      <h1 className="text-[2.5rem] leading-[1.08] tracking-[-0.02em] lg:text-display">This page did not load</h1>
      <p className="mt-6 max-w-[34rem] text-lg text-ink-2">Try again. If it keeps happening, call the lab.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={() => retry()} className={`${buttonBase} bg-indigo text-white hover:bg-indigo-deep`}>
          Try again
        </button>
        <ButtonLink href={site.phone.href} variant="secondary">
          Call {site.phone.label}
        </ButtonLink>
      </div>
    </section>
  );
}
