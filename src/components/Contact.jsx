import { profile } from '../data/portfolio';

export default function Contact() {
  return (
    <section
      id="contact"
      className="w-full px-6 py-20 md:px-10 md:py-28 lg:px-14 xl:px-20"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-accent">Contact</p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-5xl lg:text-6xl">
            Let&apos;s build something solid.
          </h2>
          <p className="mt-5 max-w-measure text-[17px] leading-[1.6] text-muted md:text-[18px]">
            Open to AI/ML engineering roles, research collaborations in medical imaging or
            agentic systems, and backend engineering opportunities.
          </p>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              Email
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-1 inline-block font-display text-xl font-medium text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent md:text-2xl"
            >
              {profile.email}
            </a>
          </div>

          <div className="flex flex-wrap gap-8 pt-2 text-sm font-medium">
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
          </div>
        </div>
      </div>
    </section>
  );
}
