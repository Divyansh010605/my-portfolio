import { projects, profile } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="work" className="border-b border-rule py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-4 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              Selected Work
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal tracking-[-0.02em] text-ink md:text-4xl">
              Systems &amp; Research Index
            </h2>
          </div>

          <a
            href={`${profile.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="w-fit border-b border-ink pb-0.5 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent"
          >
            All repositories on GitHub ↗
          </a>
        </div>

        {/* Quick index navigation */}
        <nav
          aria-label="Project index"
          className="mb-10 flex flex-wrap gap-x-5 gap-y-2 border-y border-rule py-3 font-mono text-xs text-muted"
        >
          {projects.map((project) => (
            <a
              key={project.slug}
              href={`#${project.slug}`}
              className="transition-colors hover:text-accent"
            >
              <span className="text-ink">{project.index}</span> {project.title}
            </a>
          ))}
        </nav>

        <div className="divide-y divide-rule border-b border-rule">
          {projects.map((project) => (
            <article
              key={project.slug}
              id={project.slug}
              className="py-12 first:pt-2 last:pb-6"
            >
              {/* Entry header */}
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-accent">{project.index}</span>
                  <h3 className="font-serif text-2xl font-normal tracking-[-0.015em] text-ink md:text-3xl">
                    {project.title}
                  </h3>
                </div>
                <p className="font-mono text-xs text-muted">
                  {project.category} · {project.year}
                </p>
              </div>

              <p className="mt-3 max-w-measure text-base leading-relaxed text-ink md:text-lg">
                {project.summary}
              </p>

              {/* Two-column editorial breakdown */}
              <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_0.85fr] lg:gap-12">
                <div className="space-y-5">
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      Problem
                    </h4>
                    <p className="mt-1.5 max-w-measure text-sm leading-relaxed text-muted md:text-[15px]">
                      {project.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      Approach
                    </h4>
                    <p className="mt-1.5 max-w-measure text-sm leading-relaxed text-muted md:text-[15px]">
                      {project.approach}
                    </p>
                  </div>

                  {project.metrics && project.metrics.length > 0 && (
                    <div>
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                        Verified Results &amp; Scope
                      </h4>
                      <dl className="mt-2 divide-y divide-rule border-y border-rule">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="flex flex-col gap-1 py-2 sm:flex-row sm:items-baseline sm:gap-4"
                          >
                            <dt className="w-32 shrink-0 font-mono text-xs text-muted">
                              {metric.label}
                            </dt>
                            <dd className="text-sm text-ink">{metric.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}

                  {project.note && (
                    <p className="border-l-2 border-accent pl-3 font-mono text-xs text-muted">
                      {project.note}
                    </p>
                  )}
                </div>

                {/* Right column: stack, links, and screenshot/diagram frame */}
                <div className="flex flex-col justify-between gap-6">
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      Stack
                    </h4>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="border border-rule bg-surface px-2.5 py-1 font-mono text-xs text-ink"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-5 font-mono text-xs">
                      <a
                        href={project.links.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="border-b border-ink pb-0.5 text-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        Source Repository ↗
                      </a>
                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="border-b border-ink pb-0.5 text-ink transition-colors hover:border-accent hover:text-accent"
                        >
                          Live Demo ↗
                        </a>
                      )}
                    </div>
                  </div>

                  {project.screenshot ? (
                    <figure className="border border-rule bg-surface">
                      <img
                        src={project.screenshot}
                        alt={`${project.title} — ${project.diagramTitle}`}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full object-cover"
                      />
                      <figcaption className="border-t border-rule px-3 py-2 font-mono text-[11px] text-muted">
                        {project.diagramTitle}
                      </figcaption>
                    </figure>
                  ) : (
                    <div className="border border-dashed border-rule bg-surface/60 p-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                        Architecture / Visual
                      </p>
                      <p className="mt-1 text-sm font-medium text-ink">
                        {project.diagramTitle}
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-muted">
                        TODO: Add screenshot or diagram in public/images/
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
