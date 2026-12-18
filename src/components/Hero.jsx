import { profile } from '../data/portfolio';

export default function Hero() {
  return (
    <section
      id="top"
      className="w-full overflow-x-clip border-b border-rule px-6 pb-16 pt-12 md:px-10 md:pb-24 md:pt-16 lg:px-14 xl:px-20"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
        {/* Left: oversized display name bleeding to the grid edge */}
        <div className="lg:col-span-8">
          <p className="text-sm font-medium tracking-wide text-accent">
            {profile.role} · {profile.location}
          </p>

          <h1 className="mt-4 font-display text-[clamp(4rem,11vw,11rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-ink">
            Divyansh
            <br />
            Khandelwal
          </h1>

          <p className="mt-8 max-w-measure text-[17px] leading-[1.6] text-muted md:text-[18px]">
            {profile.positioning}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="border-b border-rule pb-1 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="border-b border-rule pb-1 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              LinkedIn ↗
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="border-b border-rule pb-1 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {profile.email}
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="border border-accent bg-accent px-4 py-1.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-transparent hover:text-accent"
              >
                Resume (PDF) ↗
              </a>
            )}
          </div>
        </div>

        {/* Right: Chest X-ray visual with animated Grad-CAM heatmap overlay */}
        <div className="lg:col-span-4">
          <figure className="relative overflow-hidden border border-rule bg-surface">
            <div className="relative aspect-[5/6] w-full overflow-hidden">
              <img
                src="/images/chest-xray-placeholder.svg"
                alt="Chest radiograph placeholder with animated Grad-CAM attention heatmap overlay"
                className="h-full w-full object-cover"
                loading="eager"
                decoding="async"
              />

              {/* Animated Grad-CAM heatmap overlay */}
              <div
                aria-hidden="true"
                className="gradcam-overlay pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 63% 44%, rgba(239, 68, 68, 0.56) 0%, rgba(245, 158, 11, 0.36) 22%, rgba(56, 189, 248, 0.16) 44%, transparent 66%), radial-gradient(circle at 36% 58%, rgba(245, 158, 11, 0.28) 0%, rgba(56, 189, 248, 0.12) 28%, transparent 52%)',
                  mixBlendMode: 'screen',
                }}
              />

              {/* Subtle vertical scan sweep */}
              <div
                aria-hidden="true"
                className="scan-line pointer-events-none absolute inset-x-0 top-0 h-16"
                style={{
                  background:
                    'linear-gradient(to bottom, transparent, rgba(56, 189, 248, 0.24), transparent)',
                }}
              />
            </div>

            <figcaption className="flex items-center justify-between border-t border-rule px-4 py-2.5">
              <span className="text-xs font-medium text-ink">
                LayerCAM / Grad-CAM Attribution
              </span>
              <span className="font-mono text-[11px] text-muted">
                Placeholder · replace in /public/images/
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
