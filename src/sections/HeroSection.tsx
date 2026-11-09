import { ArrowDownRight, ArrowRight } from 'lucide-react'

export function HeroSection() {
  return <section className="hero" id="top">
    <div className="hero-grid wrap">
      <div className="hero-copy">
        <p className="eyebrow"><span />Technology &amp; talent, aligned</p>
        <h1>Make your next move <em>work better.</em></h1>
        <p className="hero-description">We help organizations solve technology challenges, find specialized talent, and build the capabilities to keep moving forward.</p>
        <div className="hero-actions"><a className="button button-primary" href="/contact/">Let’s talk <ArrowRight size={17} /></a><a className="button button-quiet" href="/services/">Explore our services <ArrowDownRight size={17} /></a></div>
        <div className="hero-note"><span className="note-line" />A thoughtful partner for what comes next</div>
      </div>
      <div className="hero-art" aria-label="Abstract illustration of connected teams and systems" role="img">
        <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-orbit orbit-three" />
        <svg className="art-connectors" viewBox="0 0 620 580" aria-hidden="true">
          <path d="M133 164 290 104 440 176 484 332 364 454 190 400 115 286Z" /><path d="m133 164 231 290m-74-350 194 228m-44-156-294 114m369-14-294 114m174 64-249-238" />
        </svg>
        <div className="art-label label-systems"><i />Systems<br /><b>in sync</b></div>
        <div className="art-label label-people"><i />People<br /><b>at the center</b></div>
        <div className="art-label label-outcomes"><i />Clear path<br /><b>to progress</b></div>
        <div className="art-node node-main"><span className="node-symbol">GP</span><small>Global<br />Partners</small></div>
        <div className="art-node node-one"><span className="node-dot dot-blue" /><small>Technology</small></div>
        <div className="art-node node-two"><span className="node-dot dot-coral" /><small>Talent</small></div>
        <div className="art-node node-three"><span className="node-dot dot-navy" /><small>Business</small></div>
        <div className="art-node node-four"><span className="node-dot dot-gold" /><small>Growth</small></div>
        <div className="art-caption">One connected<br />way forward <span>↗</span></div>
        <div className="art-coordinate">39°09′N&nbsp; 75°31′W</div>
      </div>
    </div>
    <div className="hero-bottom wrap"><span>Built around the way business works</span><span>Delaware, USA <i>·</i> Working across boundaries</span></div>
  </section>
}
