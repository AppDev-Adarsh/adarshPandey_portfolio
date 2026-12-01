import { SectionHeading } from "@/components/shared/SectionHeading";
import type { FaqItem } from "@/types";

export function FaqSection({
  faqs,
  eyebrow = "FAQ",
  title = "Questions founders actually ask.",
  description = "Straight answers on hiring a React Native developer for Ghaziabad, Delhi NCR, and cities across India.",
}: {
  faqs: FaqItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section id="faq" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="panel group rounded-2xl px-5 py-4"
            >
              <summary className="cursor-pointer list-none font-display text-base font-semibold marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-4">
                  {faq.question}
                  <span className="text-accent transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
