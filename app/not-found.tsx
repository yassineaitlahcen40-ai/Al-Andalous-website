export default function NotFound() {
  return (
    <div className="section-shell flex min-h-[60vh] items-center justify-center py-16">
      <div className="luxury-card max-w-xl p-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-terracotta">
          Al Andalous
        </p>
        <h1 className="mt-4 font-[var(--font-display)] text-6xl leading-none text-ink">
          Page not found
        </h1>
        <p className="mt-5 text-base leading-8 text-[#5d4f49]">
          The page you requested could not be found.
        </p>
      </div>
    </div>
  );
}
