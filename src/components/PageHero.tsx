export default function PageHero({
  title,
  subtitle,
  badge,
}: {
  title: string;
  subtitle: string;
  badge?: string;
}) {
  return (
    <section className="bg-gradient-to-br from-primary via-primary-light to-primary pt-32 pb-16 lg:pt-40 lg:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {badge && (
          <span className="inline-block text-sm font-semibold text-accent-light tracking-wider uppercase mb-3">
            {badge}
          </span>
        )}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
          {title}
        </h1>
        <p className="text-lg text-white/70 max-w-2xl">{subtitle}</p>
      </div>
    </section>
  );
}
