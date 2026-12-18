import { projects, profile } from '../data/portfolio';

const categoryTags = {
  'Medical Imaging · Computer Vision': '[CV]',
  'LLM Systems · Agentic RAG': '[LLM]',
  'NLP · Explainable AI': '[NLP]',
  'Backend · Distributed Systems': '[SYS]',
};

export default function Projects() {
  return (
    <section id="work" className="border-b border-rule">
      {/* Section header bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-rule px-5 py-8 md:flex-row md:items-end md:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
            [01] SELECTED_WORK
          </p>
          <h2 className="mt-2 font-mono text-2xl font-semibold tracking-[-0.02em] text-ink md:text-3xl">
            Engineering &amp; Research Index
          </h2>
        </div>

        <a
          href={`${profile.github}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className="w-fit border-b border-rule pb-0.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent"
        >
          ALL_REPOSITORIES ↗
        </a>
      </div>

      {/* Dense ruled index table */}
      <div className="hidden border-b border-rule bg-surface px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted md:grid md:grid-cols-[56px_1.2fr_1.3fr_90px_90px] md:items-center md:gap-4 md:px-8">
        <span>IDX</span>
        <span>PROJECT</span>
        <span>STACK</span>
        <span>YEAR</span>
        <span className="text-right">SOURCE</span>
      </div>

      <div className="divide-y divide-rule">
        {projects.map((project) => {
          const tag = categoryTags[project.category] || '[ENG]';

          return (
            <article key={project.slug} id={project.slug} className="group">
              {/* Ruled summary row */}
              <div className="grid gap-3 bg-surface/30 px-5 py-4 transition-colors group-hover:bg-surface md:grid-cols-[56px_1.2fr_1.3fr_90px_90px] md:items-center md:gap-4 md:px-8">
                <span className="font-mono text-xs text-accent">{project.index}</span>

                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-mono text-base font-semibold text-ink md:text-lg">
                    {project.title}
                  </h3>
                  <span className="border border-rule bg-bg px-1.5 py-0.5 font-mono text-[11px] text-accent">
                    {tag}
                  </span>
                </div>

                <p className="font-mono text-xs text-muted">
                  {project.stack.join(' · ')}
                </p>

                <span className="font-mono text-xs text-muted">[{project.year}]</span>

                <div className="flex gap-4 font-mono text-xs md:justify-end">
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    REPO ↗
                  </a>
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      DEMO ↗
                    </a>
                  )}
                </div>
              </div>

              {/* Technical breakdown grid */}
              <div className="grid border-t border-rule lg:grid-cols-[1.35fr_0.65fr]">
                <div className="space-y-5 px-5 py-6 md:px-8">
                  <p className="max-w-measure text-sm leading-relaxed text-ink md:text-base">
                    {project.summary}
                  </p>

                  <div className="grid gap-5 border-t border-rule pt-5 sm:grid-cols-2">
                    <div>
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                        // PROBLEM
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {project.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                        // APPROACH
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {project.approach}
                      </p>
                    </div>
                  </div>

                  {project.note && (
                    <p className="border-l-2 border-accent pl-3 font-mono text-xs text-muted">
                      {project.note}
                    </p>
                  )}
                </div>

                {/* Right column: metrics & optional screenshot */}
                <div className="border-t border-rule bg-surface/20 px-5 py-6 md:px-8 lg:border-l lg:border-t-0">
                  {project.metrics && project.metrics.length > 0 && (
                    <div>
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                        // VERIFIED_METRICS
                      </h4>
                      <dl className="mt-2 divide-y divide-rule border-y border-rule">
                        {project.metrics.map((metric) => (
                          <div key={metric.label} className="py-2.5">
                            <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                              {metric.label}
                            </dt>
                            <dd className="mt-0.5 font-mono text-xs text-ink">
                              {metric.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}

                  {project.screenshot && (
                    <figure className="mt-5 border border-rule bg-surface">
                      <img
                        src={project.screenshot}
                        alt={`${project.title} — ${project.diagramTitle}`}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full object-cover"
                      />
                      <figcaption className="border-t border-rule px-3 py-2 font-mono text-[11px] text-muted">
                        FIG: {project.diagramTitle}
                      </figcaption>
                    </figure>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
