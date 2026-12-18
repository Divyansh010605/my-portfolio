import { skills } from '../data/portfolio';

export default function Skills() {
  return (
    <section
      id="skills"
      className="w-full border-b border-rule bg-surface/40 px-6 py-20 md:px-10 md:py-28 lg:px-14 xl:px-20"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-sm font-medium text-accent">Technical Stack</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink md:text-4xl">
            Tools &amp; Foundations
          </h2>
          <p className="mt-4 max-w-measure text-[17px] leading-[1.6] text-muted">
            Languages, model architectures, retrieval stores, and backend systems used
            across recent projects.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
          {skills.map((category) => (
            <div key={category.group} className="border-t border-rule pt-4">
              <h3 className="font-display text-base font-semibold text-ink">
                {category.group}
              </h3>
              <ul className="mt-3 space-y-1.5 font-mono text-xs leading-relaxed text-muted">
                {category.items.map((item) => (
                  <li key={item} className="text-ink/90">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
