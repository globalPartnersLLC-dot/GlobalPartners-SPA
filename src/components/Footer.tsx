import { ArrowUpRight } from 'lucide-react'
import { Logo } from './Logo'
import { navigation, siteConfig } from '../data/siteConfig'
import { services } from '../data/services'

type FooterProps = {
  onNavigate?: (href: string) => void
}

export function Footer({ onNavigate }: FooterProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate && href.startsWith('/')) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <footer className="site-footer">
      <div className="footer-watermark" aria-hidden="true">GLOBAL PARTNERS</div>
      <div className="wrap footer-main">
        <div className="footer-intro">
          <Logo inverse onClick={onNavigate ? (e) => handleClick(e, '/') : undefined} />
          <p>Technology, talent, and transformation working together to move business forward.</p>
          <a className="footer-talk" href="/contact/" onClick={(e) => handleClick(e, '/contact/')}>
            Start a conversation <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="footer-col">
          <h3>Explore</h3>
          {navigation.map(item => (
            <a key={item.href} href={item.href} onClick={(e) => handleClick(e, item.href)}>
              {item.label}
            </a>
          ))}
        </div>
        <div className="footer-col">
          <h3>Our services</h3>
          {services.map(item => (
            <a key={item.number} href="/services/" onClick={(e) => handleClick(e, '/services/')}>
              {item.title}
            </a>
          ))}
        </div>
        <div className="footer-col footer-address">
          <h3>Find us</h3>
          <p>{siteConfig.legalName}<br/>{siteConfig.address[0]}<br/>{siteConfig.address[1]}</p>
          <a href={siteConfig.mapUrl} target="_blank" rel="noreferrer">
            Get directions <ArrowUpRight size={14}/>
          </a>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Global Partners LLC. All rights reserved.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
