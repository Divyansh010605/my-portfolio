import { skills } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="border-b border-rule">
      <div className="border-b border-rule px-5 py-8 md:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
          [03] TECHNICAL_STACK
        </p>
        <h2 className="mt-2 font-mono text-2xl font-semibold tracking-[-0.02em] text-ink md:text-3xl">
          Tools &amp; Foundations
        </h2>
      </div>

      <dl className="divide-y divide-rule">
        {skills.map((category, idx) => (
          <div
            key={category.group}
            className="grid gap-3 px-5 py-4 sm:grid-cols-[56px_220px_1fr] sm:items-baseline sm:gap-4 md:px-8"
          >
            <span className="font-mono text-xs text-muted">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <dt className="font-mono text-xs uppercase tracking-[0.1em] text-accent">
              {category.group}
            </dt>
            <dd className="flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-xs text-ink md:text-[13px]">
              {category.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
