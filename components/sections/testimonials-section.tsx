import { dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

import { SectionHeading } from "./section-heading";

export function TestimonialsSection({ locale }: { locale: Locale }) {
  const t = dictionary[locale];
  const quotes = [
    t.home.testimonialOne,
    t.home.testimonialTwo,
    t.home.testimonialThree
  ];

  return (
    <section className="section-shell py-20">
      <SectionHeading eyebrow={t.common.clientExperience} title={t.sections.testimonials} />
      <div className="grid gap-6 md:grid-cols-3">
        {quotes.map((quote, index) => (
          <blockquote key={quote} className="luxury-card p-6">
            <p className="text-base leading-8 text-[#564a45]">"{quote}"</p>
            <footer className="mt-6 text-sm font-semibold uppercase tracking-[0.24em] text-terracotta">
              0{index + 1}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
