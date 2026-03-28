import { useState, useEffect } from 'react'

const NAV = [
  { label: 'HOME',       href: '#home' },
  { label: 'SKILLS',     href: '#skills' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'PROJECTS',   href: '#projects' },
  { label: 'EDUCATION',  href: '#education' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive]     = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const ids = NAV.map(n => n.href.slice(1))
      const cur = ids.find(id => {
        const el = document.getElementById(id)
        if (!el) return false
        const r = el.getBoundingClientRect()
        return r.top <= 120 && r.bottom >= 120
      })
      if (cur) setActive('#' + cur)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    setActive(href)
  }

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-logo">AT<span>.exe</span></div>
      <ul className="nav-links">
        {NAV.map(n => (
          <li key={n.href}>
            <a
              href={n.href}
              className={active === n.href ? 'active' : ''}
              onClick={e => scrollTo(e, n.href)}
            >
              {n.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
