import type { Metadata } from "next";
import Image from "next/image";
import rack from "@/assets/clinics-rack.webp";
import { Faq } from "@/components/sections/faq";
import { SampleRoute } from "@/components/sections/sample-route";
import { VisitBand } from "@/components/sections/visit-band";
import { ButtonLink } from "@/components/ui/button-link";
import { firstCall, sampleChecklist } from "@/content/clinics";
import { clinicQuestions } from "@/content/faq";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "For clinics",
  alternates: { canonical: "/clinics" },
  description: "Accurex Diagnostic collects samples from clinics and polyclinics, tests them in Sankhamul and returns the results.",
};

export default function ClinicsPage() {
  return (
    <>
      <section className="shell pt-14 md:pt-20">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
          <h1 className="text-[2.5rem] leading-[1.08] tracking-[-0.02em] lg:text-display">
            Offer lab tests at your clinic without buying the machines
          </h1>
          <div>
            <p className="text-lg text-ink-2">
              You take the sample. We collect it, test it on our equipment in Sankhamul and return the result to you.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={site.phone.href}>Call {site.phone.label}</ButtonLink>
              <ButtonLink href="/contact?topic=clinic" variant="secondary">
                Write to us
              </ButtonLink>
            </div>
          </div>
        </div>
        <Image
          src={rack}
          alt="Three rows of labelled sample tubes with indigo caps and one copper cap."
          preload
          sizes="(min-width: 1280px) 76rem, 100vw"
          className="mt-12 aspect-[4/3] w-full rounded-2xl object-cover object-top md:aspect-[21/9]"
        />
      </section>
      <SampleRoute />
      <section aria-labelledby="call-title" className="bg-page">
        <div className="shell grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 id="call-title" className="text-[2rem] leading-[1.15] tracking-[-0.02em] md:text-title">
              What to settle in the first call
            </h2>
            <p className="mt-4 text-lg text-ink-2">Have these four things ready and we can get to a clear answer.</p>
          </div>
          <dl>
            {firstCall.map(({ title, text }) => (
              <div key={title} className="grid gap-1 border-b border-line py-6 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[12rem_1fr]">
                <dt className="text-xl font-medium text-indigo">{title}</dt>
                <dd className="text-lg text-ink-2">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section aria-labelledby="checklist-title" className="shell grid gap-10 pt-20 md:pt-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <h2 id="checklist-title" className="text-[2rem] leading-[1.15] tracking-[-0.02em] md:text-title">
            A good result starts at your clinic
          </h2>
          <p className="mt-4 text-lg text-ink-2">
            No machine can fix a mislabelled or half-filled tube. Keep this list where samples are taken.
          </p>
        </div>
        <ol className="rounded-sm border border-line bg-card px-6 shadow-[0_8px_24px_rgb(0_0_0/0.06)] md:px-9">
          {sampleChecklist.map((item, i) => (
            <li key={item} className="flex gap-5 border-b border-line py-4 text-lg last:border-0">
              <span aria-hidden="true" className="w-4 shrink-0 text-copper-ink tabular-nums">
                {i + 1}
              </span>
              {item}
            </li>
          ))}
        </ol>
      </section>
      <Faq title="What clinics ask" questions={clinicQuestions} />
      <VisitBand />
    </>
  );
}
