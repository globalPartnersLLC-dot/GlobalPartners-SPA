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

  useEffect(() => {
    document.documentElement.dataset.theme = 'light'
    try {
      window.localStorage.removeItem('gp-theme')
    } catch {
      // ignore
    }
  }, [])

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

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
      />
      <main id="main">{getPageComponent(currentPath)}</main>
      <Footer onNavigate={handleNavigate} />
      <ChatWidget onNavigate={handleNavigate} />
    </>
  )
}
