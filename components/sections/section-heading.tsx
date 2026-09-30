export function SectionHeading({
  eyebrow,
  title,
  text
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-terracotta">{eyebrow}</p>
      <h2 className="mt-4 font-[var(--font-display)] text-5xl leading-none text-ink md:text-6xl">
        {title}
      </h2>
      {text ? <p className="mt-4 text-base leading-8 text-[#5d4f49]">{text}</p> : null}
    </div>
  );
}
