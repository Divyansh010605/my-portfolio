import { profile } from '../data/portfolio';

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Contact
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal tracking-[-0.02em] text-ink md:text-4xl">
            Get in touch
          </h2>
          <p className="mt-4 max-w-measure text-base leading-relaxed text-muted">
            Open to AI/ML engineering roles, research collaborations in medical imaging or
            agentic systems, and backend engineering opportunities.
          </p>
        </div>

        <div className="border-t border-rule pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <dl className="divide-y divide-rule border-b border-rule">
            <div className="py-3.5 first:pt-0">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Email
              </dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${profile.email}`}
                  className="border-b border-ink pb-0.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  {profile.email}
                </a>
              </dd>
            </div>

            <div className="py-3.5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                GitHub
              </dt>
              <dd className="mt-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="border-b border-ink pb-0.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  github.com/Divyansh010605 ↗
                </a>
              </dd>
            </div>

            <div className="py-3.5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                LinkedIn
              </dt>
              <dd className="mt-1">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="border-b border-ink pb-0.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  divyansh-khandelwal-b208a82a1 ↗
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
