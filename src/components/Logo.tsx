type LogoProps = {
  inverse?: boolean
  compact?: boolean
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void
}

export function Logo({ inverse = false, compact = false, onClick }: LogoProps) {
  return (
    <a className={`brand ${inverse ? 'brand-inverse' : ''}`} href="/" aria-label="Global Partners home" onClick={onClick}>
      <svg className="brand-mark" viewBox="0 0 44 44" aria-hidden="true">
        <path d="M22 3.5 39.5 13.6v16.8L22 40.5 4.5 30.4V13.6L22 3.5Z" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M14 15.2h9.7a6.1 6.1 0 0 1 0 12.2H14m16-9.9h-5.8a5 5 0 1 0 0 9.9H30" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="14" cy="15.2" r="2.2" fill="#315CF5"/><circle cx="30" cy="27.4" r="2.2" fill="#315CF5"/>
      </svg>
      {!compact && <span className="brand-wordmark"><strong>Global Partners</strong><small className="brand-tagline">Connecting Talent. Empowering Technology</small></span>}
    </a>
  )
}
