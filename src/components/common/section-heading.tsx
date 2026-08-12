import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * Consistent "eyebrow + title + description" header used at the top
 * of every content section across the Citizen Portal, keeping
 * spacing and type scale identical from page to page.
 */
export function SectionHeading({ eyebrow, title, description, align = "left", className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-10", align === "center" && "mx-auto max-w-2xl text-center", className)}>
      {eyebrow && (
        <div className="mb-2 text-xs font-bold tracking-wider text-primary uppercase">{eyebrow}</div>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">{title}</h2>
      {description && <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">{description}</p>}
    </div>
  );
}
