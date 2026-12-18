import { about } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="border-b border-rule">
      <div className="grid lg:grid-cols-[1fr_1fr]">
        <div className="px-5 py-12 md:px-8 md:py-16">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
            [02] ABOUT
          </p>
          <h2 className="mt-2 font-mono text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink md:text-3xl">
            {about.heading}
          </h2>

          <div className="mt-6 space-y-4">
            {about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="max-w-measure text-sm leading-relaxed text-muted md:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="border-t border-rule bg-surface/25 px-5 py-12 md:px-8 md:py-16 lg:border-l lg:border-t-0">
          <h3 className="border-b border-rule pb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            // EDUCATION
          </h3>
          <ul className="divide-y divide-rule border-b border-rule">
            {about.education.map((edu) => (
              <li key={edu.title} className="py-5">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <p className="font-mono text-sm font-semibold text-ink">{edu.title}</p>
                  <span className="font-mono text-xs text-accent">[{edu.period}]</span>
                </div>
                <p className="mt-1 font-mono text-xs text-ink">{edu.org}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{edu.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
