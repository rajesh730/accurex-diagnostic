import { Phone } from "lucide-react";
import Image from "next/image";
import heroSamples from "@/assets/hero-samples.webp";
import { ButtonLink } from "@/components/ui/button-link";
import { Sweep } from "@/components/ui/sweep";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-page">
      <div className="shell relative z-10 pt-14 md:flex md:min-h-[min(44rem,calc(100dvh-4.5rem))] md:items-center md:pt-0 md:pb-28">
        <div className="md:w-[46%]">
          <h1 className="text-[2.5rem] leading-[1.08] tracking-[-0.02em] lg:text-display">
            Lab testing for Kathmandu’s clinics and <span className="whitespace-nowrap">walk-in</span> patients
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg text-ink-2 lg:text-xl lg:leading-[1.5]">
            We collect samples from polyclinics, test them on advanced equipment in Sankhamul and send the results back.
            You can also come in for a test yourself.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={site.phone.href}>
              <Phone aria-hidden="true" size={18} strokeWidth={1.5} />
              Call {site.phone.label}
            </ButtonLink>
            <ButtonLink href="/contact?topic=clinic" variant="secondary">
              Send samples from a clinic
            </ButtonLink>
          </div>
        </div>
      </div>
      <Image
        src={heroSamples}
        alt="A rack of blood sample tubes with indigo caps. One tube with a copper cap is lifted out."
        preload
        fetchPriority="high"
        sizes="(min-width: 768px) 56vw, 100vw"
        className="mt-6 w-full md:absolute md:right-0 md:bottom-14 md:mt-0 md:h-[calc(100%-5.5rem)] md:w-1/2 md:object-contain md:object-right-bottom"
      />
      <Sweep className="relative z-10 -mt-10 md:absolute md:inset-x-0 md:bottom-0 md:mt-0" />
    </section>
  );
}
