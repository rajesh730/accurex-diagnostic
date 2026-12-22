import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm, EnquiryFormFromUrl } from "@/components/sections/enquiry-form";
import { EmailText } from "@/components/ui/email-text";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  description: `Call ${site.phone.label}, write to us or visit the lab at ${site.address.line}.`,
};

const icon = { "aria-hidden": true, size: 18, strokeWidth: 1.5, className: "mt-1.5 shrink-0 text-copper-ink" } as const;
const link = "underline decoration-ink/25 underline-offset-4 transition-colors duration-150 hover:decoration-ink";

export default function ContactPage() {
  return (
    <div className="bg-page">
      <div className="shell grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <h1 className="text-[2.5rem] leading-[1.08] tracking-[-0.02em] lg:text-display">Call, write or walk in</h1>
          <p className="mt-6 max-w-[30rem] text-lg text-ink-2">
            Calling is the quickest way to ask about a test, its cost, opening hours or sample collection from your
            clinic.
          </p>
          <address className="mt-10 max-w-[30rem] not-italic">
            <div className="flex gap-4 border-t border-line py-6">
              <Phone {...icon} />
              <a href={site.phone.href} className="text-3xl font-medium text-indigo tabular-nums">
                {site.phone.label}
              </a>
            </div>
            <div className="flex gap-4 border-t border-line py-6 text-lg">
              <Mail {...icon} />
              <a href={`mailto:${site.email}`} className={`${link} min-w-0`}>
                <EmailText />
              </a>
            </div>
            <div className="flex gap-4 border-t border-line py-6 text-lg">
              <MapPin {...icon} />
              <div>
                <p>
                  {site.address.line}, {site.address.country}
                </p>
                {site.hours && <p className="mt-1 text-ink-2">{site.hours}</p>}
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${link} mt-2 inline-block text-base text-ink-2`}>
                  See Sankhamul on Google Maps
                </a>
              </div>
            </div>
          </address>
        </div>
        <section aria-labelledby="form-title" className="rounded-2xl bg-card p-6 md:p-10">
          <h2 id="form-title" className="mb-6 text-2xl">
            Send a question
          </h2>
          <Suspense fallback={<EnquiryForm initialTopic="patient" />}>
            <EnquiryFormFromUrl />
          </Suspense>
        </section>
      </div>
    </div>
  );
}
