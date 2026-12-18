import { skills } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="border-b border-rule py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Technical Stack
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal tracking-[-0.02em] text-ink md:text-4xl">
            Tools &amp; Foundations
          </h2>
        </div>

        <dl className="divide-y divide-rule border-y border-rule">
          {skills.map((category) => (
            <div
              key={category.group}
              className="grid gap-3 py-5 sm:grid-cols-[240px_1fr] sm:items-baseline sm:gap-8"
            >
              <dt className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                {category.group}
              </dt>
              <dd className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink md:text-[15px]">
                {category.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
