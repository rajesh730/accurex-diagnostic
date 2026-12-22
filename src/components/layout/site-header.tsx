import { Phone } from "lucide-react";
import { site } from "@/content/site";
import { Brand } from "./brand";
import { DesktopNav, MobileNav } from "./navigation";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-card">
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Brand />
        <div className="flex items-center gap-8">
          <DesktopNav />
          <a
            href={site.phone.href}
            className="hidden h-10 items-center gap-2 rounded-lg border border-ink/20 px-4 text-[15px] font-medium tabular-nums transition-colors duration-150 hover:border-ink/40 md:inline-flex"
          >
            <Phone aria-hidden="true" size={16} strokeWidth={1.5} />
            {site.phone.label}
          </a>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
