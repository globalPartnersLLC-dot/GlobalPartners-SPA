import type { FC, SVGProps } from 'react'

/**
 * Official vector brand logos for the Technology / Platforms section.
 * Handcrafted with official corporate colors and vector geometry.
 */

// 1. AWS (Amazon Web Services)
export const AwsLogo: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 110 65" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="AWS" {...props}>
    {/* AWS Typography */}
    <g fill="currentColor" className="aws-text-fill">
      {/* a */}
      <path d="M28.6 34.4c0-2.2-.6-3.9-1.9-5-1.3-1.1-3.2-1.7-5.7-1.7-2.6 0-4.8.5-6.6 1.5l1.3 4.2c1.4-.7 3-1.1 4.7-1.1 1.2 0 2.2.3 2.9.8.7.5 1 1.3 1 2.3v.9c-1.3-.2-2.7-.4-4.2-.4-3.4 0-6 .7-7.7 2.1-1.7 1.4-2.6 3.4-2.6 5.9 0 2.3.8 4.1 2.4 5.4 1.6 1.3 3.7 2 6.4 2 2.2 0 4.1-.5 5.8-1.6v1.3h5.2V34.4zm-5.4 12.2c-.9.7-2.1 1.1-3.5 1.1-1.5 0-2.7-.4-3.5-1.2-.8-.8-1.2-1.9-1.2-3.3 0-1.5.5-2.6 1.5-3.4 1-.8 2.5-1.2 4.4-1.2.8 0 1.6.1 2.3.2v7.8z" />
      {/* w */}
      <path d="M57.8 28.2h-5.6l-5.1 16-5.1-16h-5.2l-5.2 16-5-16h-5.6l8 22.8h5.3l5.2-15.6 5.2 15.6h5.3l8.2-22.8z" />
      {/* s */}
      <path d="M72.2 36.8c0-1.8-.7-3.2-2-4.1-1.3-1-3.3-1.8-5.8-2.5-2.6-.7-4.5-1.6-5.9-2.6-1.3-1.1-2-2.5-2-4.4 0-2.2.9-4 2.8-5.2 1.9-1.3 4.4-1.9 7.6-1.9 2.5 0 4.8.4 6.8 1.3l-1.3 4.4c-1.6-.7-3.4-1.1-5.3-1.1-1.6 0-2.9.3-3.8.9-.9.6-1.4 1.4-1.4 2.4 0 1.5.7 2.7 2.1 3.5 1.4.8 3.5 1.6 6.2 2.4 2.5.8 4.4 1.8 5.7 3 1.3 1.2 1.9 2.7 1.9 4.6 0 2.4-1 4.3-2.9 5.6-1.9 1.3-4.6 2-8.1 2-3 0-5.7-.6-8-1.8l1.3-4.5c2 1 4.2 1.6 6.5 1.6 2 0 3.6-.4 4.7-1.1 1.1-.9 1.7-2 1.7-3.5z" />
    </g>
    {/* AWS Smile Arrow */}
    <path
      d="M17.4 53.6c15.2 7.7 35.8 8.8 54.8 1.6 2.3-.9 5.1-.3 4 .9-3.2 3.4-10.4 6.2-16.7 7.7-18.7 4.3-39.7 1.7-53.1-6.9-1.1-.7-.4-1.9.9-1.8 3.1.2 7 .5 10.1-.5z"
      fill="#FF9900"
    />
    <path
      d="M74.8 50.8c2.1 2.2 5.1 5.4 6.4 8.7.4 1-.2 1.7-1.1 1.6-3.7-.6-7.8-1.8-10.5-3.3-.9-.5-.6-1.5.3-1.8 2.5-.7 4.1-1.3 4.9-5.2z"
      fill="#FF9900"
    />
  </svg>
)

// 2. Workday
export const WorkdayLogo: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 130 55" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Workday" {...props}>
    {/* Workday Orange Sunrise Rays */}
    <g fill="#F58220">
      <path d="M24 16c0-6.1 4.9-11 11-11s11 4.9 11 11h-4c0-3.9-3.1-7-7-7s-7 3.1-7 7h-4z" />
      <path d="M28.5 16c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5h-2.5c0-2.2-1.8-4-4-4s-4 1.8-4 4h-2.5z" />
      <circle cx="35" cy="16" r="2.2" />
    </g>
    {/* Workday Wordmark in Navy / CurrentColor */}
    <text
      x="65"
      y="38"
      textAnchor="middle"
      fontFamily="Inter, 'Segoe UI', Arial, sans-serif"
      fontSize="22"
      fontWeight="700"
      letterSpacing="-0.5"
      fill="#005187"
      className="workday-text-fill"
    >
      workday.
    </text>
  </svg>
)

// 3. SAP
export const SapLogo: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 90 46" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="SAP" {...props}>
    <defs>
      <linearGradient id="sapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#008FD3" />
        <stop offset="100%" stopColor="#00549A" />
      </linearGradient>
    </defs>
    {/* SAP Trapezoid Shield with Rounded Top-Left */}
    <path
      d="M4 3h74.5c3.2 0 5.4 3.1 4.2 6.1L67.5 40.8c-.8 1.9-2.7 3.2-4.8 3.2H4c-2.2 0-4-1.8-4-4V7c0-2.2 1.8-4 4-4z"
      fill="url(#sapGradient)"
    />
    {/* S */}
    <path
      d="M20.2 21.2c-3.1-.7-4.6-1.6-4.6-3.2 0-1.8 1.6-2.9 4.4-2.9 2.5 0 4.6.8 6.1 1.7l1.9-4.1c-2.3-1.4-5.2-2.1-8.5-2.1-6.1 0-10 3.3-10 8.1 0 4.6 3.7 6.8 8.1 7.7 3.4.7 5.1 1.7 5.1 3.5 0 2-1.8 3.2-5 3.2-3.1 0-5.7-1.1-7.6-2.4l-2 4.2c2.4 1.8 6 2.8 9.9 2.8 6.6 0 10.9-3.4 10.9-8.4 0-4.9-3.6-7.2-8.7-8.3z"
      fill="#FFFFFF"
    />
    {/* A */}
    <path
      d="M39.6 11h-6.2L24.8 34.6h6.1l2-5.4h9.3l2 5.4h6.1L39.6 11zm-5.3 14.1 3.2-8.8 3.2 8.8h-6.4z"
      fill="#FFFFFF"
    />
    {/* P */}
    <path
      d="M51.8 11H63c5.4 0 9.1 3.4 9.1 8.2 0 5-3.9 8.3-9.3 8.3h-4.9v7.1h-6.1V11zm6.1 11.8h4.4c2.4 0 4-1.4 4-3.6 0-2.1-1.6-3.5-4-3.5h-4.4v7.1z"
      fill="#FFFFFF"
    />
  </svg>
)

// 4. Oracle
export const OracleLogo: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 120 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Oracle" {...props}>
    {/* Official Oracle Red #C74634 */}
    <g fill="#C74634">
      {/* O - iconic stadium shape */}
      <path d="M11.6 3C5.2 3 0 8.2 0 14.6s5.2 11.6 11.6 11.6h5.8c6.4 0 11.6-5.2 11.6-11.6S23.8 3 17.4 3h-5.8zm5.5 17.8h-5.2c-3.4 0-6.2-2.8-6.2-6.2s2.8-6.2 6.2-6.2h5.2c3.4 0 6.2 2.8 6.2 6.2s-2.8 6.2-6.2 6.2z" />
      {/* R */}
      <path d="M30.8 3.5h10.2c4.8 0 8.4 3 8.4 7.2 0 3.2-2 5.8-5.2 6.7l5.8 8.8h-6.4l-4.9-7.7h-2.5v7.7h-5.4V3.5zm5.4 10.3h4.4c2 0 3.4-1.2 3.4-2.8 0-1.7-1.4-2.8-3.4-2.8h-4.4v5.6z" />
      {/* A */}
      <path d="M57.6 3.5h5.8l8.2 22.7h-5.8l-1.6-4.7h-7.3l-1.6 4.7h-5.8l8.1-22.7zm3.8 13.6-2.3-6.8-2.3 6.8h4.6z" />
      {/* C */}
      <path d="M85.4 3c-6.4 0-11.6 5.2-11.6 11.6s5.2 11.6 11.6 11.6h6.4v-5.4h-6.4c-3.4 0-6.2-2.8-6.2-6.2s2.8-6.2 6.2-6.2h6.4V3h-6.4z" />
      {/* L */}
      <path d="M96.2 3.5h5.4v17.3h8.4v5.4H96.2V3.5z" />
      {/* E */}
      <path d="M113.8 3.5h13.2v5.2h-7.8v3.6h6.8v4.9h-6.8v3.8h8v5.2h-13.4V3.5z" />
    </g>
  </svg>
)

// 5. DevOps (Official Infinity Loop)
export const DevopsLogo: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 110 52" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="DevOps" {...props}>
    <defs>
      <linearGradient id="devopsBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0078D7" />
        <stop offset="100%" stopColor="#00BCF2" />
      </linearGradient>
      <linearGradient id="devopsOrangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FF8C00" />
        <stop offset="100%" stopColor="#F7630C" />
      </linearGradient>
    </defs>
    {/* Left Loop - Development (Blue) */}
    <path
      d="M26 10C16 10 8 18 8 26s8 16 18 16c8.5 0 14.5-5.5 19-11l-5.8-5c-3.3 4-7.2 8-13.2 8-5.5 0-10-4.5-10-10s4.5-10 10-10c6 0 10 4 13.3 8l5.7-5C40.5 15.5 34.5 10 26 10z"
      fill="url(#devopsBlueGrad)"
    />
    {/* Right Loop - Operations (Orange) */}
    <path
      d="M48.2 26c4.5-5.5 10.5-11 19-11 10 0 18 8 18 16s-8 16-18 16c-8.5 0-14.5-5.5-19-11l5.8-5c3.3 4 7.2 8 13.2 8 5.5 0 10-4.5 10-10s-4.5-10-10-10c-6 0-10 4-13.3 8l-5.7-5z"
      fill="url(#devopsOrangeGrad)"
    />
    {/* Crossing Center Accent */}
    <circle cx="47.5" cy="26" r="3.2" fill="#005A9E" />
    {/* Wordmark */}
    <text
      x="88"
      y="33"
      fontFamily="Inter, 'Segoe UI', Arial, sans-serif"
      fontSize="13"
      fontWeight="800"
      letterSpacing="-0.3"
      fill="#1E293B"
      className="devops-text-fill"
    >
      DevOps
    </text>
  </svg>
)

// 6. ADP
export const AdpLogo: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 95 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="ADP" {...props}>
    {/* Official ADP Red #D0271D */}
    <g fill="#D0271D">
      {/* A */}
      <path d="M19.4 4.5 5.2 39.5h9.8l2.5-6.8h11.2l.9 6.8h9.8L28.8 4.5h-9.4zm4 9.8 4 11.8h-7.6l3.6-11.8z" />
      {/* D */}
      <path d="M37.8 4.5h16.2c9.8 0 15.8 5.8 14.2 16.5-1.5 10.4-9.5 18.5-20.2 18.5H32.6L37.8 4.5zm11.8 27.5h4.2c5.4 0 9.2-4.5 10-11 .8-6.2-1.9-9-7.2-9h-4.5l-2.5 20z" />
      {/* P */}
      <path d="M68.5 4.5h16.5c8.8 0 13.4 4.2 12.2 12.8-1.4 9.5-7.8 14.5-16.8 14.5h-4.8l-1.1 7.7h-9.8L68.5 4.5zm12.5 20h4.5c4.5 0 7.8-2.5 8.4-6.8.6-4-1.4-5.8-5.6-5.8h-4.8l-2.5 12.6z" />
    </g>
  </svg>
)

// 7. Kronos / UKG
export const UkgLogo: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 115 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="UKG Kronos" {...props}>
    {/* UKG Teal Mark */}
    <g fill="#005A70" className="ukg-text-fill">
      {/* U */}
      <path d="M12 9.5h7.2v17c0 4.2 2.6 6.8 6.8 6.8 4.1 0 6.8-2.6 6.8-6.8v-17H40v17c0 8.5-5.8 14-14 14s-14-5.5-14-14v-17z" />
      {/* K */}
      <path d="M44.5 9.5h7.2v10.5l9-10.5h9.2l-11.2 12.6 12 18.4H62l-8.5-13.6-1.8 2.1v11.5h-7.2V9.5z" />
      {/* G */}
      <path d="M93.2 9c9.5 0 15.8 6.2 15.8 15.5 0 9.8-6.5 16-16.2 16-9.8 0-16.5-6.4-16.5-16.2C76.3 14.8 83 9 93.2 9zm-.2 7.2c-5.4 0-9 4-9 9 0 5.2 3.6 9.2 9 9.2 3.6 0 6.6-1.8 7.8-4.8H91v-6.2h15.2v2c-.8 8.8-6.8 14.5-13.2 14.5z" />
    </g>
    {/* Kronos Green/Coral Accent Dot */}
    <circle cx="110" cy="13" r="4.2" fill="#FF5A36" />
    {/* Small Byline KRONOS */}
    <text
      x="60"
      y="46"
      textAnchor="middle"
      fontFamily="Inter, 'Segoe UI', Arial, sans-serif"
      fontSize="7.5"
      fontWeight="800"
      letterSpacing="2.5"
      fill="#005A70"
      className="ukg-text-fill"
    >
      KRONOS
    </text>
  </svg>
)

// 8. Boomi
export const BoomiLogo: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 115 42" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Boomi" {...props}>
    {/* Boomi Geometric Blue Icon */}
    <g fill="#0076D6">
      <circle cx="16" cy="21" r="13" />
      <circle cx="16" cy="21" r="6.5" fill="#FFFFFF" className="boomi-center-fill" />
      <path d="M16 8v26c7.2 0 13-5.8 13-13S23.2 8 16 8z" fill="#002A54" className="boomi-half-fill" />
    </g>
    {/* Boomi Typography */}
    <text
      x="70"
      y="28"
      textAnchor="middle"
      fontFamily="Inter, 'Segoe UI', Arial, sans-serif"
      fontSize="22"
      fontWeight="750"
      letterSpacing="-0.8"
      fill="#002A54"
      className="boomi-text-fill"
    >
      boomi
    </text>
  </svg>
)

// 9. Salesforce
export const SalesforceLogo: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 110 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Salesforce" {...props}>
    {/* Official Salesforce Blue Cloud #00A1E0 */}
    <path
      d="M38.5 7.5c6.2 0 11.5 3.6 13.8 8.9 3.2-2.8 7.5-4.5 12.2-4.5 9.5 0 17.3 7.2 18.2 16.4 4.5 1.2 7.8 5.3 7.8 10.2 0 5.8-4.7 10.5-10.5 10.5H23c-7.2 0-13-5.8-13-13 0-6.1 4.2-11.2 9.9-12.6.4-9 7.8-15.9 18.6-15.9z"
      fill="#00A1E0"
    />
    {/* Italic "salesforce" font inside the cloud */}
    <text
      x="50"
      y="32"
      textAnchor="middle"
      fontFamily="'Segoe UI', Helvetica, Arial, sans-serif"
      fontSize="12.5"
      fontWeight="700"
      fontStyle="italic"
      letterSpacing="-0.3"
      fill="#FFFFFF"
    >
      salesforce
    </text>
  </svg>
)

// 10. Microsoft Azure
export const AzureLogo: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 155 42" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Microsoft Azure" {...props}>
    <defs>
      <linearGradient id="azureGrad1" x1="16.5" y1="5" x2="3.2" y2="35.6" gradientUnits="userSpaceOnUse">
        <stop stopColor="#0078D4" />
        <stop offset="1" stopColor="#005BA1" />
      </linearGradient>
      <linearGradient id="azureGrad2" x1="17" y1="5.2" x2="28" y2="28" gradientUnits="userSpaceOnUse">
        <stop stopColor="#50E6FF" />
        <stop offset="1" stopColor="#0078D4" />
      </linearGradient>
      <linearGradient id="azureGrad3" x1="16" y1="18" x2="21" y2="36" gradientUnits="userSpaceOnUse">
        <stop stopColor="#005BA1" />
        <stop offset="1" stopColor="#002D54" />
      </linearGradient>
    </defs>
    {/* Azure Stylized "A" Symbol */}
    <g transform="translate(2, 3)">
      <path d="M12.8 12.2L20.4 27.5H7.2L12.8 12.2Z" fill="url(#azureGrad3)" opacity="0.6"/>
      <path d="M13.1 3.5C13.6 2.5 14.9 2.5 15.4 3.5L29.6 30.5C30.1 31.5 29.4 32.7 28.2 32.7H17.4C16.8 32.7 16.2 32.3 15.9 31.8L13.1 26.2L13.1 3.5Z" fill="url(#azureGrad1)"/>
      <path d="M14.2 3.5C14.7 2.5 16 2.5 16.5 3.5L30.7 30.5C31.2 31.5 30.5 32.7 29.3 32.7H18.5C17.9 32.7 17.3 32.3 17 31.8L8.6 15L14.2 3.5Z" fill="url(#azureGrad2)"/>
      <path d="M2.3 30.8L8.6 18.5L14.8 30.8C15.2 31.6 14.6 32.7 13.7 32.7H3.4C2.5 32.7 1.9 31.6 2.3 30.8Z" fill="url(#azureGrad1)"/>
    </g>
    {/* Microsoft Azure Wordmark */}
    <text x="42" y="17" fontFamily="Inter, Segoe UI, sans-serif" fontSize="10" fontWeight="500" fill="#64748B" className="azure-sub-text">
      Microsoft
    </text>
    <text x="42" y="32" fontFamily="Inter, Segoe UI, sans-serif" fontSize="15" fontWeight="700" letterSpacing="-0.3" fill="#0078D4" className="azure-text-fill">
      Azure
    </text>
  </svg>
)
