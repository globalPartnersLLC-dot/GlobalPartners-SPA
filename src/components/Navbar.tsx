import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navigation } from '../data/siteConfig'
import { Logo } from './Logo'

type NavbarProps = {
  currentPath?: string
  onNavigate?: (href: string) => void
}

export function Navbar({ currentPath = '/', onNavigate }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let rafId: number | null = null
    let isScrolled = false

    const updateScrollProgress = () => {
      rafId = null
      if (!headerRef.current) return
      const y = window.scrollY
      // Hysteresis prevents flickering near scroll boundary
      if (!isScrolled && y > 24) {
        isScrolled = true
        headerRef.current.classList.add('is-scrolled')
      } else if (isScrolled && y < 8) {
        isScrolled = false
        headerRef.current.classList.remove('is-scrolled')
      }
    }

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollProgress)
      }
    }

    updateScrollProgress()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [])

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setOpen(false)
    if (onNavigate && href.startsWith('/')) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  const normalize = (p: string) => p.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/'
  const normalizedCurrent = normalize(currentPath)

  return (
    <header ref={headerRef} className="site-header">
      <div className="nav-shell wrap">
        <div className="nav-left">
          <Logo onClick={onNavigate ? (e) => handleLinkClick(e, '/') : undefined} />
        </div>
        <nav id="mobile-navigation" className={`nav-links ${open ? 'nav-open' : ''}`} aria-label="Main navigation">
          {navigation.map(item => {
            const isActive = normalize(item.href) === normalizedCurrent
            return (
              <a
                key={item.href}
                href={item.href}
                className={isActive ? 'active' : ''}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.href)}
              >
                {item.label}
              </a>
            )
          })}
          <a className="nav-mobile-cta" href="/contact/" onClick={(e) => handleLinkClick(e, '/contact/')}>Let’s talk <ArrowUpRight size={16} /></a>
        </nav>
        <div className="nav-right">
          <a className="nav-cta" href="/contact/" onClick={(e) => handleLinkClick(e, '/contact/')}>Let’s talk <ArrowUpRight size={16} /></a>
          <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
    </header>
  )
}
