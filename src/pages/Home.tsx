import { AnimatePresence, m } from 'framer-motion'
import { useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useGoTo } from '../nav'
import { EMAIL, GITHUB, PROJECTS, SKILLS, type Project } from '../projects'
import { loadFilter, storeFilter, type Filter } from '../store'

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <m.div className={className} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </m.div>
  )
}

function Kicker({ children }: { children: ReactNode }) {
  return <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">{children}</p>
}

export default function Home() {
  return (
    <>
      <Hero />
      <DesignCode />
      <Work />
      <About />
      <Skills />
      <Contact />
    </>
  )
}

function Hero() {
  const goTo = useGoTo()
  const fan = [PROJECTS[0], PROJECTS[1], PROJECTS[3]]
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
        <Kicker>Full-stack developer &amp; graphic designer · Algeria</Kicker>
        <h1 id="hero-title" className="mt-5 max-w-4xl font-display text-[2.6rem] font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-[5.4rem]">
          I design brands and build the products they live in.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          I’m El haithem Said Berarma. I take ideas from logo to launch: identity, interface and the code behind it, done by one person who cares about both.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={() => goTo('work')} className="rounded-full bg-ink px-6 py-3 font-semibold text-bg hover:opacity-90">
            See the work
          </button>
          <a href={`mailto:${EMAIL}`} className="rounded-full px-6 py-3 font-semibold ring-1 ring-line hover:bg-raised">
            Email me
          </a>
        </div>

        <div className="relative mt-14 grid grid-cols-3 gap-3 sm:gap-5" aria-hidden="true">
          {fan.map((p, i) => (
            <m.div
              key={p.slug}
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              animate={{ opacity: 1, y: i === 1 ? -12 : 0, rotate: i === 0 ? -2.5 : i === 2 ? 2.5 : 0 }}
              transition={{ duration: 0.8, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-xl bg-surface shadow-xl ring-1 ring-line"
            >
              <img src={p.thumb.src} width={p.thumb.w} height={p.thumb.h} alt="" className="aspect-[16/10] w-full object-cover object-top" fetchPriority={i === 1 ? 'high' : undefined} />
            </m.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const LENSES = {
  design: {
    label: 'Design',
    lead: 'I think in systems before screens.',
    points: [
      ['Identity first', 'A logo, palette and voice that hold up from a coffee cup to an app icon.'],
      ['Type and colour with intent', 'Every pairing is chosen, and every text colour is checked for contrast.'],
      ['Motion that explains', 'Animation that guides the eye, and switches off for people who ask it to.'],
    ],
  },
  dev: {
    label: 'Code',
    lead: 'Then I build it, properly.',
    points: [
      ['Real products', 'Typed React apps with persistence, sharing, exports and real-time sync.'],
      ['Fast and accessible', 'Keyboard support, semantic HTML and Lighthouse checks on every project.'],
      ['No backend needed', 'Local-first apps that share through links and peer-to-peer connections.'],
    ],
  },
} as const

function DesignCode() {
  const [lens, setLens] = useState<'design' | 'dev'>('design')
  const l = LENSES[lens]
  return (
    <section aria-labelledby="dc-title" className="border-y border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.3fr] md:py-24">
        <div>
          <Kicker>Design + Code</Kicker>
          <h2 id="dc-title" className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            One person, both sides of the handoff.
          </h2>
          <p className="mt-4 max-w-md text-muted">Nothing gets lost between the design file and the browser, because there is no handoff. The same eye checks the kerning and the keyboard focus.</p>
          <div role="tablist" aria-label="Choose a side" className="mt-8 inline-flex rounded-full bg-raised p-1">
            {(Object.keys(LENSES) as (keyof typeof LENSES)[]).map((k) => (
              <button
                key={k}
                role="tab"
                id={`lens-${k}`}
                aria-selected={lens === k}
                aria-controls="lens-panel"
                type="button"
                onClick={() => setLens(k)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                    const next = lens === 'design' ? 'dev' : 'design'
                    setLens(next)
                    document.getElementById(`lens-${next}`)?.focus()
                  }
                }}
                tabIndex={lens === k ? 0 : -1}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${lens === k ? 'bg-ink text-bg' : 'text-muted hover:text-ink'}`}
              >
                {LENSES[k].label}
              </button>
            ))}
          </div>
        </div>
        <div id="lens-panel" role="tabpanel" aria-labelledby={`lens-${lens}`} className="min-h-[300px]">
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={lens} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.25 }}>
              <p className="font-display text-2xl font-semibold tracking-tight">{l.lead}</p>
              <ul className="mt-6 grid gap-5">
                {l.points.map(([t, b], i) => (
                  <li key={t} className="flex gap-4 border-t border-line pt-5">
                    <span className="font-mono text-sm text-accent">0{i + 1}</span>
                    <div>
                      <h3 className="font-semibold">{t}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{b}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function Work() {
  const [filter, setFilter] = useState<Filter>(loadFilter)
  const items = useMemo(() => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.kinds.includes(filter))), [filter])
  const count = (f: Filter) => (f === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.kinds.includes(f)).length)
  const choose = (f: Filter) => {
    setFilter(f)
    storeFilter(f)
  }

  return (
    <section id="work" tabIndex={-1} aria-labelledby="work-title" className="scroll-mt-16 outline-none">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker>Selected work</Kicker>
            <h2 id="work-title" className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Nine projects, two disciplines
            </h2>
          </div>
          <div role="group" aria-label="Filter projects" className="flex gap-1 rounded-full bg-raised p-1">
            {(['all', 'dev', 'design'] as Filter[]).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => choose(f)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${filter === f ? 'bg-ink text-bg' : 'text-muted hover:text-ink'}`}
              >
                {f === 'all' ? 'All' : f === 'dev' ? 'Dev' : 'Design'} <span className="font-mono text-xs opacity-70">{count(f)}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          {items.length} projects shown
        </p>
        <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={(i % 3) * 0.05}>
                <Card p={p} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Card({ p }: { p: Project }) {
  return (
    <article className="group relative">
      <div className="overflow-hidden rounded-xl bg-raised ring-1 ring-line">
        <img src={p.thumb.src} width={p.thumb.w} height={p.thumb.h} alt="" loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="mt-4 flex items-center gap-2">
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: p.accent }} />
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
          {p.kinds.map((k) => (k === 'dev' ? 'Dev' : 'Design')).join(' + ')} · {p.subtitle}
        </p>
      </div>
      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">
        <Link to={`/work/${p.slug}`} className="after:absolute after:inset-0 after:content-[''] hover:underline hover:decoration-2 hover:underline-offset-4">
          {p.title}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{p.pitch}</p>
      <p className="relative z-10 mt-3 flex gap-4 text-sm font-semibold">
        <span aria-hidden="true" className="text-ink">
          Case study →
        </span>
        <a href={p.live} className="text-muted hover:text-ink" aria-label={`${p.title}: live site`}>
          Live
        </a>
        <a href={p.repo} className="text-muted hover:text-ink" aria-label={`${p.title}: source code`}>
          Code
        </a>
      </p>
    </article>
  )
}

function About() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="scroll-mt-16 border-t border-line outline-none">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.4fr] md:py-24">
        <div>
          <Kicker>About</Kicker>
          <h2 id="about-title" className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Designer and developer, based in Algeria.
          </h2>
        </div>
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          <p>
            I’m a <strong className="font-semibold text-ink">full-stack developer and graphic designer</strong> based in Algeria. I work across brand identity, UI/UX
            design, motion and front-end development.
          </p>
          <p>
            Working on both sides means the details survive: the kerning and the keyboard focus, the colour contrast and the load time. The projects on this page
            were each designed and built end to end.
          </p>
          <p>
            Several are made for the way people work here: French, English and Arabic side by side, prices in dinars, and apps that keep working with no server
            and a patchy connection.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" tabIndex={-1} aria-labelledby="skills-title" className="scroll-mt-16 border-t border-line bg-surface outline-none">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <Kicker>Skills</Kicker>
        <h2 id="skills-title" className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          What I bring
        </h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {SKILLS.map((s, i) => (
            <Reveal key={s.group} delay={i * 0.06}>
              <h3 className="font-display text-xl font-bold">{s.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <li key={it} className="rounded-full bg-bg px-3 py-1.5 text-sm ring-1 ring-line">
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt('Copy my email address:', EMAIL)
    }
  }
  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="scroll-mt-16 border-t border-line outline-none">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <Kicker>Contact</Kicker>
        <h2 id="contact-title" className="mt-3 max-w-3xl font-display text-5xl font-extrabold tracking-[-0.03em] sm:text-7xl">
          Have a brand or a product in mind?
        </h2>
        <p className="mt-5 max-w-lg text-lg text-muted">Tell me about it by email.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={`mailto:${EMAIL}`} className="max-w-full break-all rounded-full bg-accent px-6 py-3.5 font-semibold text-on-accent hover:opacity-90">
            {EMAIL}
          </a>
          <button type="button" onClick={copy} className="rounded-full px-5 py-3.5 font-semibold ring-1 ring-line hover:bg-raised">
            {copied ? 'Copied' : 'Copy address'}
          </button>
          <a href={GITHUB} className="rounded-full px-5 py-3.5 font-semibold ring-1 ring-line hover:bg-raised">
            GitHub
          </a>
        </div>
        <p role="status" className="sr-only">
          {copied ? 'Email address copied' : ''}
        </p>
      </div>
    </section>
  )
}
