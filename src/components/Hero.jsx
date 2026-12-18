import { profile, projects } from '../data/portfolio';

export default function Hero() {
  const heroStats =
    projects.find((project) => project.slug === 'advance-ris')?.highlights ?? [];

  return (
    <section
      id="top"
      className="w-full overflow-x-clip border-b border-rule px-6 pb-16 pt-12 md:px-10 md:pb-24 md:pt-16 lg:px-14 xl:px-20"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
        {/* Left: oversized display name bleeding to the grid edge */}
        <div className="lg:col-span-8">
          <p className="text-sm font-medium tracking-wide text-accent">
            {profile.role} · {profile.location}
          </p>

          <h1 className="mt-4 font-display text-[clamp(4rem,11vw,11rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-ink">
            Divyansh
            <br />
            Khandelwal
          </h1>

          <p className="mt-8 max-w-measure text-[17px] leading-[1.6] text-muted md:text-[18px]">
            {profile.positioning}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="border-b border-rule pb-1 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="border-b border-rule pb-1 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              LinkedIn ↗
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="border-b border-rule pb-1 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {profile.email}
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="border border-accent bg-accent px-4 py-1.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-transparent hover:text-accent"
              >
                Resume (PDF) ↗
              </a>
            )}
          </div>
        </div>

        {/* Right: minimal data-driven stats column aligned to bottom */}
        <dl className="grid grid-cols-3 divide-x divide-rule lg:col-span-4 lg:grid-cols-1 lg:divide-x-0 lg:divide-y lg:divide-rule">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="px-3 first:pl-0 last:pr-0 lg:px-0 lg:py-5 lg:first:pt-0 lg:last:pb-0"
            >
              <dd className="font-display text-2xl font-semibold tracking-tight text-accent sm:text-4xl lg:text-5xl">
                {stat.numeral}
              </dd>
              <dt className="mt-1 text-xs leading-snug text-muted sm:text-sm">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
