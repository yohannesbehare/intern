import type { FaqItem } from "@/features/citizen-portal/data/faqs";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FaqSectionProps {
  items: FaqItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function FaqSection({
  items,
  eyebrow = "Common questions",
  title = "Frequently asked questions",
  description = "Can't find what you're looking for? Reach out through the Contact page.",
}: FaqSectionProps) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16 md:py-20">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} align="center" />
      <Reveal>
        <Accordion type="single" collapsible className="w-full">
          {items.map((item, index) => (
            <AccordionItem key={item.question} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-sm font-semibold">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  );
}
