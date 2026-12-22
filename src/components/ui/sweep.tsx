/** The curve from the logo and letterhead, closing a section above a white one. */
export function Sweep({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`pointer-events-none block h-16 w-full md:h-28 ${className}`}
    >
      <path d="M0 104C520 108 1010 78 1440 20V120H0Z" fill="var(--color-card)" />
      <path d="M0 102C520 104 1010 66 1440 0V26C1010 84 520 112 0 106Z" fill="var(--color-indigo)" />
      <path d="M0 108C520 116 1010 90 1440 34V38C1010 94 520 119 0 110Z" fill="var(--color-copper)" />
    </svg>
  );
}
