import { useLocation, useNavigate } from 'react-router-dom'

export const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

/** Scroll to a home section, navigating home first when needed. */
export function useGoTo() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  return (id: string) => {
    const go = () => {
      const el = document.getElementById(id)
      if (!el) return
      el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
      el.focus({ preventScroll: true })
    }
    if (pathname !== '/') {
      navigate('/')
      window.setTimeout(go, 80)
    } else go()
  }
}
