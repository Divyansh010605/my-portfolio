import { useEffect, useRef, useState } from 'react';
import { projects, profile } from '../data/portfolio';

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [selectedSlug, setSelectedSlug] = useState(null);
  const caseStudyRef = useRef(null);
  const showcaseRefs = useRef([]);

  const activeProject = projects.find((p) => p.slug === selectedSlug) || null;

  useEffect(() => {
    const elements = showcaseRefs.current.filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selectedSlug]);

  const handleSelectProject = (slug) => {
    setSelectedSlug(slug);
    setHoveredProject(null);
    requestAnimationFrame(() => {
      caseStudyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleRowMouseMove = (event) => {
    setCursorPos({ x: event.clientX, y: event.clientY });
  };

  return (
    <section
      id="work"
      className="w-full border-b border-rule px-6 py-20 md:px-10 md:py-28 lg:px-14 xl:px-20"
    >
      {/* Section header */}
      <div className="grid grid-cols-1 gap-6 pb-12 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="text-sm font-medium text-accent">Selected Work</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink md:text-5xl">
            Projects &amp; Case Studies
          </h2>
        </div>
        <div className="md:col-span-4 md:text-right">
          <a
            href={`${profile.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-block border-b border-rule pb-1 text-sm font-medium text-muted transition-colors hover:border-accent hover:text-ink"
          >
            All repositories on GitHub ↗
          </a>
        </div>
      </div>

      {/* Index list with cursor-following hover preview */}
      <div className="border-t border-rule" onMouseLeave={() => setHoveredProject(null)}>
        {projects.map((project) => {
          const isSelected = selectedSlug === project.slug;
          return (
            <button
              key={project.slug}
              type="button"
              onClick={() => handleSelectProject(project.slug)}
              onMouseEnter={() => setHoveredProject(project)}
              onMouseMove={handleRowMouseMove}
              className={`group grid w-full grid-cols-12 items-baseline gap-4 border-b border-rule py-5 text-left transition-colors hover:bg-surface/60 ${
                isSelected ? 'bg-surface/70' : ''
              }`}
            >
              <span className="col-span-2 font-mono text-xs text-muted sm:col-span-1">
                {project.index}
              </span>

              <span className="col-span-10 font-display text-xl font-medium tracking-tight text-ink transition-colors group-hover:text-accent sm:col-span-5 md:text-2xl">
                {project.title}
              </span>

              <span className="col-span-8 col-start-3 text-sm text-muted sm:col-span-4 sm:col-start-auto">
                {project.category}
              </span>

              <span className="col-span-4 text-right font-mono text-xs text-muted sm:col-span-2">
                {project.year}
              </span>
            </button>
          );
        })}
      </div>

      {/* Floating cursor-following preview image (desktop pointer only) */}
      {hoveredProject && hoveredProject.screenshot && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-50 hidden w-80 border border-rule bg-surface shadow-2xl lg:block"
          style={{
            left: `${Math.min(cursorPos.x + 24, (typeof window !== 'undefined' ? window.innerWidth : 1280) - 340)}px`,
            top: `${Math.max(cursorPos.y - 110, 20)}px`,
          }}
        >
          <img
            src={hoveredProject.screenshot}
            alt=""
            className="aspect-[16/10] w-full object-cover"
          />
          <div className="border-t border-rule px-3 py-2 font-mono text-[11px] text-muted">
            Click to open case study →
          </div>
        </div>
      )}

      {/* Case Study view when a project row is clicked */}
      {activeProject && (
        <div
          ref={caseStudyRef}
          className="mt-14 scroll-mt-24 border border-rule bg-surface p-6 md:p-10 lg:p-14"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-6">
            <div>
              <p className="font-mono text-xs text-accent">
                Case Study {activeProject.index} · {activeProject.year}
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                {activeProject.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setSelectedSlug(null)}
              className="border border-rule px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Close case study
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Problem
                </h4>
                <p className="mt-2 max-w-measure text-[17px] leading-[1.6] text-ink">
                  {activeProject.problem}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Approach
                </h4>
                <p className="mt-2 max-w-measure text-[17px] leading-[1.6] text-muted">
                  {activeProject.approach}
                </p>
              </div>

              {activeProject.metrics && activeProject.metrics.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Results &amp; Scope
                  </h4>
                  <dl className="mt-3 divide-y divide-rule border-y border-rule">
                    {activeProject.metrics.map((metric) => (
                      <div key={metric.label} className="py-3">
                        <dt className="font-mono text-xs text-muted">{metric.label}</dt>
                        <dd className="mt-1 text-sm text-ink">{metric.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Stack
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-rule bg-bg px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-6 pt-2 text-sm font-medium">
                <a
                  href={activeProject.links.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="border-b border-accent pb-0.5 text-accent transition-colors hover:text-ink"
                >
                  View source repository ↗
                </a>
                {activeProject.links.demo && (
                  <a
                    href={activeProject.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="border-b border-rule pb-0.5 text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    Live demo ↗
                  </a>
                )}
              </div>

              {activeProject.note && (
                <p className="border-l-2 border-accent pl-3 text-xs text-muted">
                  {activeProject.note}
                </p>
              )}
            </div>

            <div className="lg:col-span-6">
              {activeProject.screenshot && (
                <figure className="border border-rule bg-bg">
                  <img
                    src={activeProject.screenshot}
                    alt={`${activeProject.title} — ${activeProject.diagramTitle}`}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full object-cover"
                  />
                  <figcaption className="border-t border-rule px-4 py-2.5 font-mono text-xs text-muted">
                    {activeProject.diagramTitle}
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Showcase */}
      <div className="mt-20 space-y-20">
        {projects.map((project, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <article
              key={project.slug}
              ref={(el) => {
                showcaseRefs.current[idx] = el;
              }}
              className="reveal-section grid grid-cols-1 items-start gap-10 border-t border-rule pt-12 lg:grid-cols-12 lg:gap-12"
            >
              <div className={isEven ? 'lg:col-span-7' : 'lg:col-span-7 lg:order-2'}>
                <div className="flex items-center gap-3 font-mono text-xs text-muted">
                  <span>{project.index}</span>
                  <span>·</span>
                  <span>{project.year}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink md:text-4xl">
                  {project.title}
                </h3>

                <p className="mt-4 max-w-measure text-[17px] leading-[1.6] text-muted">
                  {project.summary}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-rule px-2.5 py-1 font-mono text-xs text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-6 text-sm font-medium">
                  <button
                    type="button"
                    onClick={() => handleSelectProject(project.slug)}
                    className="border-b border-accent pb-0.5 text-accent transition-colors hover:text-ink"
                  >
                    Read case study
                  </button>
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="border-b border-rule pb-0.5 text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    Source ↗
                  </a>
                </div>
              </div>

              <div className={isEven ? 'lg:col-span-5' : 'lg:col-span-5 lg:order-1'}>
                {project.screenshot && (
                  <button
                    type="button"
                    onClick={() => handleSelectProject(project.slug)}
                    className="group mb-6 block w-full overflow-hidden border border-rule bg-surface text-left transition-colors hover:border-accent"
                    aria-label={`Open case study for ${project.title}`}
                  >
                    <img
                      src={project.screenshot}
                      alt={`${project.title} — ${project.diagramTitle}`}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                    />
                  </button>
                )}

                {project.highlights && (
                  <dl className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                    {project.highlights.map((item) => (
                      <div key={item.label} className="border-t border-rule pt-3">
                        <dd className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                          {item.numeral}
                        </dd>
                        <dt className="mt-1 text-xs leading-snug text-muted">
                          {item.label}
                        </dt>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
