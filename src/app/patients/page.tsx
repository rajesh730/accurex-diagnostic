import type { Metadata } from "next";
import Image from "next/image";
import tube from "@/assets/sample-tube.webp";
import { Faq } from "@/components/sections/faq";
import { VisitBand } from "@/components/sections/visit-band";
import { ButtonLink } from "@/components/ui/button-link";
import { commonTests } from "@/content/common-tests";
import { generalQuestions } from "@/content/faq";
import { beforeYouCome, tubeParts } from "@/content/preparation";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "For patients",
  alternates: { canonical: "/patients" },
  description: "How to prepare for a lab test, what common tests look at and what happens to your sample at Accurex Diagnostic.",
};

export default function PatientsPage() {
  return (
    <>
      <section className="shell grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <h1 className="text-[2.5rem] leading-[1.08] tracking-[-0.02em] lg:text-display">Before you come for a test</h1>
          <p className="mt-6 max-w-[32rem] text-lg text-ink-2">
            You can walk in to our lab in Sankhamul. One short call first saves you a second trip, because we can tell
            you if we do your test and how to prepare.
          </p>
          <div className="mt-8">
            <ButtonLink href={site.phone.href}>Call {site.phone.label}</ButtonLink>
          </div>
        </div>
        <dl className="border-t border-line">
          {beforeYouCome.map(({ title, text }) => (
            <div key={title} className="border-b border-line py-5">
              <dt className="text-xl font-medium">{title}</dt>
              <dd className="mt-1 text-ink-2">{text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section aria-labelledby="tube-title" className="overflow-hidden bg-page">
        <div className="shell grid gap-10 py-20 md:grid-cols-[1fr_1.2fr] md:items-center md:gap-16 md:py-28">
          <div className="relative mx-auto w-56 md:w-72">
            <Image src={tube} alt="A sample tube with an indigo cap, showing serum, gel and blood cells in layers." sizes="288px" className="w-full" />
            {tubeParts.map(({ top, title }, i) => (
              <span
                key={title}
                aria-hidden="true"
                style={{ top }}
                className="absolute right-0 flex w-[34%] -translate-y-1/2 items-center"
              >
                <span className="h-px flex-1 bg-ink/35" />
                <span className="grid size-7 place-items-center rounded-full border border-ink/35 bg-card text-sm tabular-nums">
                  {i + 1}
                </span>
              </span>
            ))}
          </div>
          <div>
            <h2 id="tube-title" className="text-[2rem] leading-[1.15] tracking-[-0.02em] md:text-title">
              What happens inside the tube
            </h2>
            <p className="mt-4 text-lg text-ink-2">
              For many blood tests the tube is spun very fast first. The blood separates into layers you can see.
            </p>
            <ol className="mt-8 space-y-5">
              {tubeParts.map(({ title, text }, i) => (
                <li key={title} className="flex gap-5">
                  <span aria-hidden="true" className="w-4 shrink-0 text-copper-ink tabular-nums">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-medium">{title}</h3>
                    <p className="mt-1 text-ink-2">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section id="tests" aria-labelledby="tests-title" className="shell pt-20 md:pt-28">
        <div className="max-w-[40rem]">
          <h2 id="tests-title" className="text-[2rem] leading-[1.15] tracking-[-0.02em] md:text-title">
            Common tests in plain words
          </h2>
          <p className="mt-4 text-lg text-ink-2">
            This is a general guide, not a list of what we offer. Call to ask if we do your test, and follow what your
            doctor or the lab tells you about fasting.
          </p>
        </div>
        <table className="mt-10 w-full text-left">
          <thead className="hidden text-sm text-ink-3 md:table-header-group">
            <tr className="border-b border-line">
              <th scope="col" className="w-[28%] py-3 font-normal">Test</th>
              <th scope="col" className="py-3 pr-6 font-normal">What it looks at</th>
              <th scope="col" className="w-[24%] py-3 font-normal">Fasting</th>
            </tr>
          </thead>
          <tbody className="border-t border-line md:border-t-0">
            {commonTests.map(({ name, looksAt, fasting }) => (
              <tr key={name} className="block border-b border-line py-4 md:table-row md:py-0">
                <th scope="row" className="block text-lg font-medium md:table-cell md:py-5 md:pr-6">{name}</th>
                <td className="mt-1 block text-ink-2 md:table-cell md:py-5 md:pr-6">{looksAt}</td>
                <td className="mt-1 block text-ink-2 md:table-cell md:py-5">
                  <span className="text-ink-3 md:hidden">Fasting: </span>
                  {fasting}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <Faq title="What patients ask" questions={generalQuestions} />
      <VisitBand />
    </>
  );
}
