import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  actions?: ReactNode;
  className?: string;
}

/**
 * The standard banner used at the top of every interior Citizen
 * Portal page (About, Services, Requirements, Training,
 * Announcements, Contact, Track, Book Appointment). Keeps every page
 * feeling like part of the same site without re-deriving hero layout
 * each time. The full-bleed photographic hero is reserved for Home
 * only (see `home-hero.tsx`).
 */
export function PageHero({ eyebrow, title, description, image, imageAlt, actions, className }: PageHeroProps) {
  return (
    <section className={cn("relative overflow-hidden bg-sidebar", className)}>
      {image && (
        <>
          <img
            src={image}
            alt={imageAlt ?? ""}
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(115deg, rgba(15,23,42,0.94) 0%, rgba(15,23,42,0.85) 45%, rgba(37,99,235,0.55) 100%)",
            }}
          />
        </>
      )}
      <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-20">
        {eyebrow && (
          <div className="mb-3 text-xs font-bold tracking-wider text-blue-300 uppercase">{eyebrow}</div>
        )}
        <h1 className="max-w-2xl text-3xl font-extrabold tracking-tight text-white md:text-4xl">{title}</h1>
        {description && (
          <p className="mt-4 max-w-xl text-base leading-relaxed text-blue-100/90">{description}</p>
        )}
        {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </section>
  );
}
