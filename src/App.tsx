import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { NAV, useGoTo } from './nav'
import Home from './pages/Home'
import { EMAIL, GITHUB } from './projects'
import { loadTheme, storeTheme, type Theme } from './store'

const CaseStudy = lazy(() => import('./pages/CaseStudy'))

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(loadTheme)
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0f0f0f' : '#f4f2ee')
  }, [theme])
  const toggle = useCallback(() => {
    setTheme((t) => {
      const n = t === 'dark' ? 'light' : 'dark'
      storeTheme(n)
      return n
    })
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <a
          href="#main"
          onClick={(e) => {
            e.preventDefault()
            document.getElementById('main')?.focus()
          }}
          className="skip fixed left-3 top-3 z-50 rounded-md bg-ink px-3 py-2 text-bg"
        >
          Skip to content
        </a>
        <ScrollTop />
        <Header theme={theme} onToggle={toggle} />
        <main id="main" tabIndex={-1} className="outline-none">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/work/:slug"
              element={
                <Suspense fallback={<div className="min-h-screen" />}>
                  <CaseStudy />
                </Suspense>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </LazyMotion>
    </MotionConfig>
  )
}

function Header({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const goTo = useGoTo()
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight" onClick={() => window.scrollTo(0, 0)}>
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-lg bg-ink font-mono text-xs text-bg">
            EB
          </span>
          <span className="hidden sm:inline">El haithem Said Berarma</span>
          <span className="sm:hidden">El haithem</span>
        </Link>
        <nav aria-label="Main" className="ml-auto flex items-center">
          {NAV.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => goTo(n.id)}
              className={`rounded-full px-2.5 py-2 text-sm font-medium text-muted hover:text-ink sm:px-3 ${n.id === 'about' || n.id === 'skills' ? 'hidden md:block' : ''}`}
            >
              {n.label}
            </button>
          ))}
          <button
            type="button"
            onClick={onToggle}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="ml-1 grid h-10 w-10 place-items-center rounded-full text-muted hover:bg-raised hover:text-ink"
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
              </svg>
            )}
          </button>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© 2026 El haithem Said Berarma · Algeria</p>
        <p className="flex flex-wrap gap-x-5 gap-y-2">
          <a className="hover:text-ink" href={`mailto:${EMAIL}`}>
            Email
          </a>
          <a className="hover:text-ink" href={GITHUB}>
            GitHub
          </a>
          <a className="hover:text-ink" href={`${GITHUB}/ElhaithemSaidBerarma.github.io`}>
            Source of this site
          </a>
        </p>
      </div>
    </footer>
  )
}

function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-32 text-center">
      <p className="font-mono text-sm text-muted">404</p>
      <h1 className="mt-2 font-display text-5xl font-bold tracking-tight">This page doesn’t exist</h1>
      <p className="mt-3 text-muted">The link may be old or mistyped.</p>
      <Link to="/" className="mt-8 inline-block rounded-full bg-ink px-6 py-3 font-semibold text-bg">
        Back to the work
      </Link>
    </div>
  )
}
