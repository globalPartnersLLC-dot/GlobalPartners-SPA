type PageIntroProps = { eyebrow: string; title: string; copy: string }

export function PageIntro({ eyebrow, title, copy }: PageIntroProps) {
  return <section className="page-intro"><div className="wrap"><p className="eyebrow"><span/>{eyebrow}</p><h1>{title}</h1><p className="page-intro-copy">{copy}</p></div></section>
}
