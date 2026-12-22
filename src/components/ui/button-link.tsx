import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  primary: "bg-indigo text-white hover:bg-indigo-deep",
  secondary: "border border-ink/20 bg-card text-ink hover:border-ink/40",
  inverse: "bg-white text-indigo hover:bg-raised",
} as const;

export const buttonBase =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-base font-medium transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.98]";

type Props = { href: string; variant?: keyof typeof variants; children: ReactNode };

export function ButtonLink({ href, variant = "primary", children }: Props) {
  const className = `${buttonBase} ${variants[variant]}`;
  // tel: and mailto: links leave the app, so they use a plain anchor
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
