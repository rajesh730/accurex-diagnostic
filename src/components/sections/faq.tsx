import { Plus } from "lucide-react";
import type { Question } from "@/content/faq";
import { site } from "@/content/site";

export function Faq({ title, questions }: { title: string; questions: Question[] }) {
  return (
    <section aria-labelledby="faq-title" className="shell grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
      <div>
        <h2 id="faq-title" className="text-[2rem] leading-[1.15] tracking-[-0.02em] md:text-title">
          {title}
        </h2>
        <p className="mt-4 text-lg text-ink-2">
          Something else? Call{" "}
          <a href={site.phone.href} className="font-medium whitespace-nowrap text-indigo tabular-nums underline decoration-indigo/30 underline-offset-4 transition-colors duration-150 hover:decoration-indigo">
            {site.phone.label}
          </a>
        </p>
      </div>
      <div className="border-t border-line">
        {questions.map(({ question, answer }) => (
          <details key={question} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium transition-colors duration-150 hover:text-indigo [&::-webkit-details-marker]:hidden">
              {question}
              <Plus
                aria-hidden="true"
                size={18}
                strokeWidth={1.5}
                className="shrink-0 text-ink-3 transition-transform duration-150 ease-out group-open:rotate-45"
              />
            </summary>
            <p className="max-w-[40rem] pb-6 text-ink-2">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
