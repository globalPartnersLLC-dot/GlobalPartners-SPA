import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { CareersPage } from './pages/CareersPage'
import { ServicesPage } from './pages/ServicesPage'
import { WhyUsPage } from './pages/WhyUsPage'
import { ChatWidget } from './components/ChatWidget'

function normalizePath(pathname: string) {
  const clean = pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/'
  return clean
}

function getPageComponent(path: string) {
  const clean = normalizePath(path)
  if (clean === '/about') return <AboutPage />
  if (clean === '/contact') return <ContactPage />
  if (clean === '/careers') return <CareersPage />
  if (clean === '/services') return <ServicesPage />
  if (clean === '/why-us') return <WhyUsPage />
  return <HomePage />
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => normalizePath(window.location.pathname))
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return window.localStorage.getItem('gp-theme') === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('gp-theme', theme)
  }, [theme])

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const handleNavigate = (href: string) => {
    const url = new URL(href, window.location.origin)
    if (url.origin === window.location.origin) {
      window.history.pushState(null, '', href)
      setCurrentPath(normalizePath(url.pathname))
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      window.location.href = href
    }
  }

  const toggleTheme = () => setTheme(current => current === 'light' ? 'dark' : 'light')

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        currentPath={currentPath}
        onNavigate={handleNavigate}
      />
      <main id="main">{getPageComponent(currentPath)}</main>
      <Footer onNavigate={handleNavigate} />
      <ChatWidget />
    </>
  )
}
