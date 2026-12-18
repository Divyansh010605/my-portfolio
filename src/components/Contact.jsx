import { profile } from '../data/portfolio';

export default function Contact() {
  return (
    <section id="contact">
      <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
        <div className="px-5 py-12 md:px-8 md:py-16">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
            [04] CONTACT
          </p>
          <h2 className="mt-2 font-mono text-2xl font-semibold tracking-[-0.02em] text-ink md:text-3xl">
            Get in touch
          </h2>
          <p className="mt-4 max-w-measure text-sm leading-relaxed text-muted md:text-base">
            Open to AI/ML engineering roles, research collaborations in medical imaging or
            agentic systems, and backend engineering opportunities.
          </p>
        </div>

        <div className="border-t border-rule bg-surface/25 px-5 py-12 md:px-8 md:py-16 lg:border-l lg:border-t-0">
          <dl className="divide-y divide-rule border-y border-rule">
            <div className="py-3.5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                EMAIL
              </dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono text-xs text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {profile.email}
                </a>
              </dd>
            </div>

            <div className="py-3.5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                GITHUB
              </dt>
              <dd className="mt-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  github.com/Divyansh010605 ↗
                </a>
              </dd>
            </div>

            <div className="py-3.5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                LINKEDIN
              </dt>
              <dd className="mt-1">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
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
