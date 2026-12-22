import Link from "next/link";
import { EmailText } from "@/components/ui/email-text";
import { builder, navigation, site } from "@/content/site";
import { Brand } from "./brand";

const link = "transition-colors duration-150 hover:text-indigo";

/** Closes the page like the lab's letterhead: thick indigo rule, thin copper rule. */
export function SiteFooter() {
  return (
    <footer className="bg-card">
      <div className="shell">
        <div className="h-1 bg-indigo" />
        <div className="mt-1 h-px bg-copper" />
        <div className="grid gap-10 py-12 md:grid-cols-[1.6fr_1fr_1.4fr] md:py-16">
          <div>
            <Brand />
            <p className="mt-4 text-ink-2">{site.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="space-y-3 text-ink-2">
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={link}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <address className="space-y-3 text-ink-2 not-italic">
            <p>
              {site.address.line}, {site.address.country}
            </p>
            <p>
              <a href={site.phone.href} className={`${link} tabular-nums`}>
                {site.phone.label}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className={link}>
                <EmailText />
              </a>
            </p>
          </address>
        </div>
        <p className="border-t border-line py-6 text-sm text-ink-3">
          Website by{" "}
          <a
            href={builder.url}
            target="_blank"
            rel="noopener"
            className={`${link} font-medium text-ink-2 underline decoration-ink/25 underline-offset-4`}
          >
            {builder.name}
          </a>
        </p>
      </div>
    </footer>
  );
}
