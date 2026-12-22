import type { Metadata } from "next";
import Image from "next/image";
import tubes from "@/assets/about-tubes.webp";
import { VisitBand } from "@/components/sections/visit-band";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About us",
  alternates: { canonical: "/about" },
  description: "Accurex Diagnostic is the lab in Sankhamul that tests samples for polyclinics and for walk-in patients.",
};

const work = [
  { title: "Collect", text: "We pick up samples from the polyclinics that work with us." },
  { title: "Test", text: "Samples from clinics and from walk-in patients are tested in our lab in Sankhamul." },
  { title: "Return", text: "Results for clinic samples go back to the clinic that sent them." },
];

const questionsForUs = [
  "Which machine will run my test?",
  "How is my sample labelled and kept on the way to the lab?",
  "Who checks a result before it is sent out?",
  "What happens if a result looks wrong?",
  "Who gets to see my report?",
];

export default function AboutPage() {
  return (
    <>
      <section className="shell grid gap-10 py-14 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-16 md:py-20">
        <div>
          <h1 className="text-[2.5rem] leading-[1.08] tracking-[-0.02em] lg:text-display">
            The lab behind your local clinic
          </h1>
          <div className="mt-6 max-w-[34rem] space-y-5 text-lg text-ink-2">
            <p>
              Modern diagnostic machines are a big investment, and many clinics and polyclinics do not have them. Their
              patients still need the tests.
            </p>
            <p>
              Accurex Diagnostic fills that gap. We keep advanced equipment in one lab in Sankhamul, and the clinics
              around us send their samples to it. Patients who prefer to come to us directly can do that too.
            </p>
          </div>
        </div>
        <Image
          src={tubes}
          alt="Rows of sample tubes seen from above, all with indigo caps except one in copper."
          preload
          sizes="(min-width: 768px) 46vw, 100vw"
          className="aspect-[4/3] w-full rounded-2xl object-cover md:aspect-[5/6] lg:aspect-square"
        />
      </section>
      <section aria-labelledby="work-title" className="shell pb-20 md:pb-28">
        <div className="grid gap-8 border-t border-line pt-14 md:grid-cols-[1fr_1.6fr] md:gap-16 md:pt-20">
          <h2 id="work-title" className="text-[2rem] leading-[1.15] tracking-[-0.02em] md:text-title">
            What we do every day
          </h2>
          <dl>
            {work.map(({ title, text }) => (
              <div key={title} className="grid gap-1 border-b border-line py-6 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[9rem_1fr]">
                <dt className="text-xl font-medium text-indigo">{title}</dt>
                <dd className="text-lg text-ink-2">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section aria-labelledby="new-title" className="bg-page">
        <div className="shell grid gap-10 py-20 md:grid-cols-[1fr_1.6fr] md:gap-16 md:py-28">
          <div>
            <h2 id="new-title" className="text-[2rem] leading-[1.15] tracking-[-0.02em] md:text-title">
              We are new, so ask us
            </h2>
            <p className="mt-4 text-lg text-ink-2">
              Accurex Diagnostic is newly established. Before you trust any lab with a sample, these are fair questions,
              and you are welcome to ask us all of them.
            </p>
          </div>
          <ul className="border-t border-line">
            {questionsForUs.map((question) => (
              <li key={question} className="border-b border-line py-5 text-xl">
                {question}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="on-indigo bg-indigo text-white">
        <div className="shell flex flex-col gap-6 py-20 md:flex-row md:items-end md:justify-between md:gap-16 md:py-28">
          <p className="max-w-[50rem] text-[2rem] leading-[1.2] tracking-[-0.02em] text-balance md:text-5xl md:leading-[1.15]">
            {site.tagline}
          </p>
          <p className="max-w-[26rem] text-lg text-white/85">
            It is printed on our letterhead. A doctor can only treat what the test shows, so the test has to be right.
          </p>
        </div>
      </section>
      <VisitBand />
    </>
  );
}
