import type { Metadata } from "next";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { NewLab } from "@/components/sections/new-lab";
import { ReadReport } from "@/components/sections/read-report";
import { SampleRoute } from "@/components/sections/sample-route";
import { TestsPreview } from "@/components/sections/tests-preview";
import { TwoWays } from "@/components/sections/two-ways";
import { VisitBand } from "@/components/sections/visit-band";
import { generalQuestions } from "@/content/faq";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const structuredData = {
  "@context": "https://schema.org",
  "@type": "DiagnosticLab",
  name: site.name,
  description: site.description,
  url: siteUrl,
  telephone: "+977-1-5903293",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line,
    addressLocality: site.address.city,
    addressCountry: "NP",
  },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Hero />
      <SampleRoute />
      <TwoWays />
      <TestsPreview />
      <ReadReport />
      <NewLab />
      <Faq title="Common questions" questions={generalQuestions} />
      <VisitBand />
    </>
  );
}
