import { about } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="border-b border-rule py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            About
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal leading-tight tracking-[-0.02em] text-ink md:text-4xl">
            {about.heading}
          </h2>

          <div className="mt-6 space-y-4">
            {about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="max-w-measure text-base leading-relaxed text-muted"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {/* Education */}
          <div>
            <h3 className="border-b border-rule pb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Education
            </h3>
            <ul className="divide-y divide-rule border-b border-rule">
              {about.education.map((edu) => (
                <li key={edu.title} className="py-4">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <p className="font-medium text-ink">{edu.title}</p>
                    <span className="font-mono text-xs text-muted">{edu.period}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-accent">{edu.org}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{edu.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Research */}
          <div>
            <h3 className="border-b border-rule pb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Research
            </h3>
            <ul className="divide-y divide-rule border-b border-rule">
              {about.research.map((item) => (
                <li key={item.title} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-medium text-ink">{item.title}</p>
                    <span className="border border-rule bg-surface px-2 py-0.5 font-mono text-[11px] text-ink">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-muted">{item.org} · {item.period}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Internship Experience */}
          <div>
            <h3 className="border-b border-rule pb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Experience
            </h3>
            <ul className="divide-y divide-rule border-b border-rule">
              {about.experience.map((exp) => (
                <li key={exp.title} className="py-4">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <p className="font-medium text-ink">{exp.title}</p>
                    <span className="font-mono text-xs text-muted">{exp.period}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-muted">{exp.org}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{exp.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
