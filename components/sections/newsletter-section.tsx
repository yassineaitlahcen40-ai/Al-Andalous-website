import { dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

import { SectionHeading } from "./section-heading";

export function NewsletterSection({ locale }: { locale: Locale }) {
  const t = dictionary[locale];

  return (
    <section className="section-shell py-20">
      <div className="luxury-card pattern-panel overflow-hidden p-8 md:p-12">
        <SectionHeading
          eyebrow={t.common.newsletterLabel}
          title={t.sections.newsletter}
          text={t.home.newsletterText}
        />
        <form className="mx-auto flex max-w-xl flex-col gap-3 sm:flex-row">
          <input className="input-base flex-1" placeholder={t.common.newsletterPlaceholder} />
          <button type="submit" className="btn-primary">
            {t.common.newsletterButton}
          </button>
        </form>
      </div>
    </section>
  );
}
