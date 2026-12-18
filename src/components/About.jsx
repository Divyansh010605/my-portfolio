import { about } from '../data/portfolio';

export default function About() {
  return (
    <section
      id="about"
      className="w-full border-b border-rule px-6 py-20 md:px-10 md:py-28 lg:px-14 xl:px-20"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-accent">About</p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-ink md:text-4xl lg:text-5xl">
            {about.heading}
          </h2>
        </div>

        <div className="space-y-10 lg:col-span-6 lg:col-start-7">
          <div className="space-y-5">
            {about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="max-w-measure text-[17px] leading-[1.6] text-muted md:text-[18px]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="border-t border-rule pt-8">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Education
            </h3>
            <div className="mt-4 space-y-6">
              {about.education.map((edu) => (
                <div key={edu.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-lg font-medium text-ink">
                      {edu.title}
                    </p>
                    <span className="font-mono text-xs text-muted">{edu.period}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-accent">{edu.org}</p>
                  <p className="mt-2 max-w-measure text-base leading-[1.6] text-muted">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
