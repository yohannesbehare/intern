import { cn } from "@/lib/utils";

interface IllustrationProps {
  className?: string;
}

/**
 * Custom flat-style illustrations, consistent across the whole
 * Citizen Portal: solid fills in the brand blue palette, a single
 * amber accent, rounded primitives, no gradients or outlines — see
 * the Visual Design Specification's "Illustration Style" section.
 *
 * Kept as React components (not raw <img>) so they inherit
 * currentColor-friendly theming and never need a network request.
 */

export function VerifyIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 160 120" className={cn("h-auto w-full", className)} role="img" aria-label="National ID verification illustration">
      <rect x="10" y="20" width="90" height="60" rx="8" fill="var(--color-accent)" stroke="#93C5FD" strokeWidth="2" />
      <circle cx="34" cy="50" r="10" fill="#BFDBFE" />
      <rect x="52" y="42" width="36" height="6" rx="3" fill="#93C5FD" />
      <rect x="52" y="54" width="26" height="6" rx="3" fill="#BFDBFE" />
      <circle cx="118" cy="70" r="28" fill="var(--color-primary)" />
      <path d="M105 70l9 9 18-18" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GrowthIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 160 120" className={cn("h-auto w-full", className)} role="img" aria-label="Business growth illustration">
      <rect x="16" y="70" width="20" height="34" rx="3" fill="#BFDBFE" />
      <rect x="46" y="52" width="20" height="52" rx="3" fill="#93C5FD" />
      <rect x="76" y="30" width="20" height="74" rx="3" fill="var(--color-primary)" />
      <path d="M20 60 L52 40 L82 22 L108 10" stroke="var(--color-warning)" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M96 10 L108 10 L108 22" stroke="var(--color-warning)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CelebrateIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 160 140" className={cn("h-auto w-full", className)} role="img" aria-label="Application submitted successfully illustration">
      <circle cx="80" cy="70" r="38" fill="var(--color-success)" opacity="0.15" />
      <path d="M64 70l11 11 22-22" stroke="var(--color-success)" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="30" r="4" fill="var(--color-warning)" />
      <circle cx="136" cy="40" r="5" fill="var(--color-primary)" />
      <circle cx="132" cy="104" r="4" fill="var(--color-warning)" />
      <circle cx="20" cy="100" r="5" fill="var(--color-primary)" />
      <rect x="30" y="18" width="8" height="8" rx="2" fill="#93C5FD" transform="rotate(20 34 22)" />
      <rect x="118" y="96" width="8" height="8" rx="2" fill="#93C5FD" transform="rotate(-15 122 100)" />
    </svg>
  );
}

export function EmptySearchIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 160 140" className={cn("h-auto w-full", className)} role="img" aria-label="No results found illustration">
      <rect x="40" y="24" width="60" height="76" rx="6" fill="var(--color-muted)" />
      <rect x="52" y="40" width="36" height="5" rx="2.5" fill="var(--color-border)" />
      <rect x="52" y="52" width="28" height="5" rx="2.5" fill="var(--color-border)" />
      <rect x="52" y="64" width="32" height="5" rx="2.5" fill="var(--color-border)" />
      <circle cx="102" cy="94" r="22" fill="none" stroke="var(--color-muted-foreground)" strokeWidth="4" />
      <line x1="118" y1="110" x2="132" y2="124" stroke="var(--color-muted-foreground)" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function AppointmentIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 160 140" className={cn("h-auto w-full", className)} role="img" aria-label="Appointment confirmed illustration">
      <rect x="30" y="24" width="100" height="88" rx="10" fill="var(--color-accent)" stroke="#93C5FD" strokeWidth="2" />
      <rect x="30" y="24" width="100" height="24" rx="10" fill="var(--color-primary)" />
      <circle cx="52" cy="36" r="4" fill="white" />
      <circle cx="108" cy="36" r="4" fill="white" />
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3, 4].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={44 + col * 16}
            y={62 + row * 14}
            width="10"
            height="8"
            rx="2"
            fill={row === 1 && col === 2 ? "var(--color-success)" : "#BFDBFE"}
          />
        )),
      )}
    </svg>
  );
}
