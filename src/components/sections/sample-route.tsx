"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { sampleRoute } from "@/content/sample-route";

/*
 * Large screens: the picture stays in place and changes with the step being read.
 * Small screens: every step carries its own picture.
 */
export function SampleRoute() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const steps = Array.from(list.current?.children ?? []);
    // A step becomes active when it crosses the middle of the window
    const observer = new IntersectionObserver(
      (entries) => {
        const entered = entries.find((entry) => entry.isIntersecting);
        if (entered) setActive(steps.indexOf(entered.target));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby="route-title" className="shell py-20 md:py-28">
      <div className="max-w-[42rem]">
        <h2 id="route-title" className="text-[2rem] leading-[1.15] tracking-[-0.02em] md:text-title">
          How a sample travels from a clinic to our lab and back
        </h2>
        <p className="mt-4 text-lg text-ink-2">Follow the tube with the copper cap.</p>
      </div>

      <div className="mt-10 lg:mt-14 lg:grid lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div className="hidden lg:block">
          <div className="sticky top-[max(6.5rem,calc(50vh-17rem))] aspect-[13/12] max-h-[calc(100vh-11rem)] w-full overflow-hidden rounded-2xl bg-page">
            {sampleRoute.map(({ title, image, alt }, i) => (
              <Image
                key={title}
                src={image}
                alt={alt}
                aria-hidden={i !== active}
                fill
                sizes="(min-width: 1280px) 620px, 50vw"
                className={`object-cover transition-opacity duration-500 ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
        </div>
        <ol ref={list} className="space-y-14 lg:space-y-0">
          {sampleRoute.map(({ title, text, image, alt }, i) => (
            <li
              key={title}
              className="group lg:flex lg:min-h-[30rem] lg:flex-col lg:justify-center"
              data-active={i === active}
            >
              <Image
                src={image}
                alt={alt}
                sizes="(min-width: 1024px) 1px, 100vw"
                className="mb-6 w-full rounded-2xl md:max-w-[36rem] lg:hidden"
              />
              <div className="transition-colors duration-300 lg:border-l-2 lg:border-line lg:py-2 lg:pl-8 lg:group-data-[active=true]:border-copper">
                <h3 className="text-[1.75rem] leading-[1.2] tracking-[-0.01em] transition-colors duration-300 lg:text-[2rem] lg:text-ink-3 lg:group-data-[active=true]:text-ink">
                  <span className="mr-3 text-copper-ink tabular-nums">{i + 1}</span>
                  {title}
                </h3>
                <p className="mt-3 max-w-[28rem] text-lg text-ink-2">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
