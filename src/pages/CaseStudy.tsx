import { m } from 'framer-motion'
import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { findProject, PROJECTS } from '../projects'

export default function CaseStudy() {
  const { slug = '' } = useParams()
  const p = findProject(slug)

  useEffect(() => {
    document.title = p ? `${p.title} — ${p.subtitle} · El haithem Said Berarma` : 'Not found · El haithem Said Berarma'
    return () => {
      document.title = 'El haithem Said Berarma — Developer & Designer'
    }
  }, [p])

  if (!p) {
    return (
      <div className="mx-auto max-w-xl px-4 py-32 text-center">
        <h1 className="font-display text-5xl font-bold tracking-tight">No project here</h1>
        <p className="mt-3 text-muted">This case study doesn’t exist, or the link was cut off.</p>
        <Link to="/" className="mt-8 inline-block rounded-full bg-ink px-6 py-3 font-semibold text-bg">
          Back to the work
        </Link>
      </div>
    )
  }

  const i = PROJECTS.indexOf(p)
  const next = PROJECTS[(i + 1) % PROJECTS.length]
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length]

  return (
    <article>
      <header className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pt-14">
        <Link to="/" className="text-sm font-semibold text-muted hover:text-ink">
          ← All work
        </Link>
        <div className="mt-8 flex items-center gap-2">
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: p.accent }} />
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            {p.kinds.map((k) => (k === 'dev' ? 'Dev' : 'Design')).join(' + ')} · {p.subtitle}
          </p>
        </div>
        <m.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mt-3 font-display text-5xl font-extrabold tracking-[-0.035em] sm:text-7xl">
          {p.title}
        </m.h1>
        <p className="mt-5 max-w-2xl text-xl leading-relaxed text-muted">{p.pitch}</p>

        <dl className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Role</dt>
            <dd className="mt-1.5 font-medium">{p.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Discipline</dt>
            <dd className="mt-1.5 font-medium">{p.discipline}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Year</dt>
            <dd className="mt-1.5 font-medium">2026</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={p.live} className="rounded-full bg-ink px-6 py-3 font-semibold text-bg hover:opacity-90">
            Open the live site ↗
          </a>
          <a href={p.repo} className="rounded-full px-6 py-3 font-semibold ring-1 ring-line hover:bg-raised">
            View the code ↗
          </a>
        </div>
      </header>

      <figure className="mx-auto max-w-6xl px-4 sm:px-6">
        <img src={p.cover.src} width={p.cover.w} height={p.cover.h} alt={p.cover.caption} fetchPriority="high" className="w-full rounded-2xl bg-raised ring-1 ring-line" />
      </figure>

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.5fr] md:py-20">
        <aside>
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Built with</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li key={s} className="rounded-full bg-surface px-3 py-1.5 text-sm ring-1 ring-line">
                {s}
              </li>
            ))}
          </ul>
        </aside>
        <div className="space-y-12">
          <section aria-labelledby="cs-problem">
            <h2 id="cs-problem" className="font-display text-3xl font-bold tracking-tight">
              The problem
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">{p.problem}</p>
          </section>
          <section aria-labelledby="cs-approach">
            <h2 id="cs-approach" className="font-display text-3xl font-bold tracking-tight">
              The approach
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">{p.approach}</p>
          </section>
          <section aria-labelledby="cs-highlights">
            <h2 id="cs-highlights" className="font-display text-3xl font-bold tracking-tight">
              Highlights
            </h2>
            <ul className="mt-4 grid gap-3">
              {p.highlights.map((h, k) => (
                <li key={h} className="flex gap-4 border-t border-line pt-3">
                  <span className="font-mono text-sm text-accent">{String(k + 1).padStart(2, '0')}</span>
                  <span className="leading-relaxed">{h}</span>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="cs-outcome" className="rounded-2xl bg-surface p-6 ring-1 ring-line">
            <h2 id="cs-outcome" className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              Outcome
            </h2>
            <p className="mt-2 text-lg leading-relaxed">{p.outcome}</p>
          </section>
        </div>
      </div>

      {p.gallery.length > 0 && (
        <section aria-labelledby="cs-gallery" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <h2 id="cs-gallery" className="sr-only">
            Gallery
          </h2>
          <div className={`grid gap-6 ${p.gallery.length > 1 ? 'md:grid-cols-2' : ''}`}>
            {p.gallery.map((g) => (
              <figure key={g.src} className={g.h > g.w * 1.4 ? 'mx-auto w-full max-w-xs' : ''}>
                <img src={g.src} width={g.w} height={g.h} alt={g.caption} loading="lazy" decoding="async" className="w-full rounded-xl bg-raised ring-1 ring-line" />
                <figcaption className="mt-2 text-sm text-muted">{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <nav aria-label="More projects" className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:grid-cols-2 sm:px-6">
          <Link to={`/work/${prev.slug}`} className="rounded-2xl p-5 ring-1 ring-line hover:bg-surface">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">← Previous</span>
            <span className="mt-1 block font-display text-2xl font-bold">{prev.title}</span>
          </Link>
          <Link to={`/work/${next.slug}`} className="rounded-2xl p-5 text-right ring-1 ring-line hover:bg-surface">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Next →</span>
            <span className="mt-1 block font-display text-2xl font-bold">{next.title}</span>
          </Link>
        </div>
      </nav>
    </article>
  )
}
