import { profile } from '../data/portfolio';

export default function Hero() {
  return (
    <section id="top" className="border-b border-rule">
      <div className="grid lg:grid-cols-[1.4fr_0.6fr]">
        {/* Left primary column */}
        <div className="px-5 py-14 md:px-8 md:py-20">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
            <span className="border border-accent px-1.5 py-0.5 text-accent">
              [AI/ML]
            </span>
            <span>{profile.role.toUpperCase()}</span>
            <span className="text-rule">/</span>
            <span>{profile.location.toUpperCase()}</span>
          </div>

          <h1 className="mt-6 font-mono text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-5xl md:text-[3.25rem]">
            {profile.name}
          </h1>

          <p className="mt-5 max-w-measure text-base leading-relaxed text-muted md:text-lg">
            {profile.positioning}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="border border-rule bg-surface px-3.5 py-2 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              GITHUB ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="border border-rule bg-surface px-3.5 py-2 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              LINKEDIN ↗
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="border border-rule bg-surface px-3.5 py-2 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {profile.email}
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="border border-accent bg-accent px-3.5 py-2 font-semibold text-accent-ink transition-colors hover:bg-transparent hover:text-accent"
              >
                RESUME.PDF ↗
              </a>
            )}
          </div>
        </div>

        {/* Right telemetry / spec column */}
        <aside
          aria-label="System specification"
          className="border-t border-rule bg-surface/50 px-5 py-8 md:px-8 lg:border-l lg:border-t-0 lg:py-20"
        >
          <p className="border-b border-rule pb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            [SYS.SPEC]
          </p>
          <dl className="divide-y divide-rule border-b border-rule">
            {profile.indexMeta.map((item) => (
              <div key={item.label} className="py-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  {item.label}
                </dt>
                <dd className="mt-1 font-mono text-xs text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
