import { Gem, Globe2, Scissors } from "lucide-react";

import { dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

const icons = [Scissors, Gem, Globe2];

export function StorySection({ locale }: { locale: Locale }) {
  const t = dictionary[locale];
  const items = [
    t.home.craftsmanshipText,
    t.home.aboutSnippet,
    t.home.globalReady
  ];

  return (
    <section className="section-shell py-20">
      <div className="luxury-card grid gap-6 p-6 md:grid-cols-3 md:p-8">
        {items.map((item, index) => {
          const Icon = icons[index];
          return (
            <div key={item} className="rounded-[24px] border border-[#eadcc5] bg-[#fff9f0] p-6">
              <Icon className="h-7 w-7 text-terracotta" />
              <p className="mt-4 text-base leading-8 text-[#5d4f49]">{item}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
