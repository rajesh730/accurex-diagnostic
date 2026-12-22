import Image from "next/image";
import logo from "@/assets/logo.png";
import { exampleReport, reportNotes } from "@/content/example-report";
import { site } from "@/content/site";

export function ReadReport() {
  return (
    <section aria-labelledby="report-title" className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-16">
      <div>
        <h2 id="report-title" className="text-[2rem] leading-[1.15] tracking-[-0.02em] md:text-title">
          How to read a lab report
        </h2>
        <dl className="mt-8 space-y-6">
          {reportNotes.map(({ term, text }) => (
            <div key={term}>
              <dt className="font-medium">{term}</dt>
              <dd className="mt-1 text-ink-2">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figure>
        <div className="rounded-sm border border-line bg-card px-5 pt-6 pb-10 shadow-[0_8px_24px_rgb(0_0_0/0.06)] sm:px-9 sm:pt-9">
          <div className="flex items-center gap-3">
            <Image src={logo} alt="" sizes="64px" className="h-9 w-auto" />
            <div>
              <p className="leading-tight font-semibold text-copper-ink">{site.name}</p>
              <p className="text-[13px] text-ink-3">{site.address.line}</p>
            </div>
          </div>
          <div className="mt-5 h-[3px] bg-indigo" />
          <div className="mt-[3px] h-px bg-copper" />
          <table className="mt-6 w-full text-left text-sm tabular-nums sm:text-[15px]">
            <caption className="pb-4 text-left font-medium">Blood count, adult man</caption>
            <thead className="text-[13px] text-ink-3">
              <tr className="border-b border-line">
                <th scope="col" className="py-2 font-normal">Test</th>
                <th scope="col" className="py-2 pl-3 text-right font-normal">Result</th>
                <th scope="col" className="py-2 pl-4 text-right font-normal">Reference range</th>
              </tr>
            </thead>
            <tbody>
              {exampleReport.map((row) => (
                <tr key={row.test} className="border-b border-line align-top">
                  <th scope="row" className="py-4 font-normal">{row.test}</th>
                  <td className="py-4 pl-3 text-right whitespace-nowrap">
                    <span className={row.flag ? "font-medium text-danger" : "font-medium"}>{row.result}</span>{" "}
                    <span className="text-ink-3">{row.unit}</span>
                    {row.flag && <span className="block text-[13px] font-medium text-danger">{row.flag}</span>}
                  </td>
                  <td className="py-4 pl-4 text-right text-ink-2">{row.range}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <figcaption className="mt-4 text-sm text-ink-3">
          Example with made-up values. Your own report may look different and list other ranges.
        </figcaption>
      </figure>
    </section>
  );
}
