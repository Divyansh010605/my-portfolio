import { profile } from '../data/portfolio';

export default function Hero() {
  return (
    <section
      id="top"
      className="flex min-h-[calc(100svh-4.25rem)] w-full flex-col justify-between border-b border-rule px-6 pb-10 pt-10 md:px-10 md:pb-12 md:pt-14 lg:px-14 xl:px-20"
    >
      <div>
        <p className="text-sm font-medium tracking-wide text-accent">
          {profile.role} · {profile.location}
        </p>

        <h1 className="mt-5 font-display text-[clamp(3rem,12vw,13rem)] font-semibold leading-[0.88] tracking-[-0.04em] text-ink">
          Divyansh
          <br />
          Khandelwal
        </h1>
      </div>

      <div className="mt-16 flex flex-col justify-between gap-8 pt-10 md:flex-row md:items-end">
        <div>
          <p className="max-w-measure text-[17px] leading-[1.6] text-muted md:text-[18px]">
            {profile.positioning}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium">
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

        <a
          href="#work"
          className="w-fit font-mono text-xs text-muted transition-colors hover:text-accent"
        >
          Scroll ↓
        </a>
      </div>
    </section>
  );
}
