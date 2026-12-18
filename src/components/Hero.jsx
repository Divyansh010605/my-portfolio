import { profile } from '../data/portfolio';

export default function Hero() {
  return (
    <section id="top" className="border-b border-rule py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:px-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            {profile.role} · {profile.location}
          </p>

          <h1 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.025em] text-ink sm:text-5xl md:text-6xl">
            {profile.name}
          </h1>

          <p className="mt-6 max-w-measure text-lg leading-relaxed text-muted md:text-xl">
            {profile.positioning}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="border-b border-ink pb-0.5 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="border-b border-ink pb-0.5 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              LinkedIn ↗
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="border-b border-ink pb-0.5 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {profile.email}
            </a>
            {profile.resumeUrl ? (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="border border-ink bg-ink px-3.5 py-1.5 font-mono text-xs text-paper transition-colors hover:border-accent hover:bg-accent"
              >
                Resume (PDF) ↗
              </a>
            ) : (
              <span
                className="border border-rule bg-surface px-3 py-1 font-mono text-xs text-muted"
                title="TODO: Add public/resume.pdf and set profile.resumeUrl in src/data/portfolio.js"
              >
                Resume (TODO: PDF)
              </span>
            )}
          </div>
        </div>

        <aside aria-label="Profile index" className="border-t border-rule pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <dl className="divide-y divide-rule border-b border-rule">
            {profile.indexMeta.map((item) => (
              <div key={item.label} className="py-3 first:pt-0">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
