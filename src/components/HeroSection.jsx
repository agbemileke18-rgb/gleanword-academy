import { ArrowDown, ArrowRight, Bot, Braces, Code2, Sparkles } from 'lucide-react'

function HeroSection({ onApply }) {
  return (
    <section className="hero-section section-wrap" id="home">
      <div className="hero-copy">
        <div className="cohort-pill"><span className="live-dot" /> COHORT 1 <i /> NOW ENROLLING</div>
        <h1>BUILD THE<br /><span>FUTURE</span></h1>
        <p className="hero-kicker">FULL STACK DEVELOPMENT <b>&amp;</b><br className="desktop-break" /> AI AUTOMATION</p>
        <p className="hero-description">
          Master in-demand technical skills with live, hands-on training and mentorship.
          Turn curiosity into a career you can build on.
        </p>
        <div className="hero-actions">
          <button className="button button-blue hero-apply-button" type="button" onClick={onApply}>
            Apply for Cohort 1 <ArrowRight size={17} />
          </button>
          <a className="button button-quiet" href="#courses">View Full Syllabus <ArrowDown size={16} /></a>
        </div>
        <div className="hero-proof">
          <span className="proof-avatars" aria-hidden="true"><i>G</i><i>W</i><i>+</i></span>
          <span><strong>Learn by building</strong><small>Real skills. Real projects. Real support.</small></span>
        </div>
      </div>

      <div className="hero-art" aria-label="Visual overview of software and AI learning">
        <div className="art-glow" />
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="art-core">
          <div className="core-top"><span className="core-dot" /><span className="core-dot" /><span className="core-dot" /></div>
          <div className="core-logo"><Braces size={55} strokeWidth={1.4} /></div>
          <span className="core-label">BUILD / AUTOMATE / DEPLOY</span>
          <div className="core-line"><i /><i /><i /><i /><i /></div>
        </div>
        <div className="floating-card floating-code"><Code2 size={17} /><span><b>Full Stack</b><small>Build for the web</small></span></div>
        <div className="floating-card floating-ai"><Bot size={17} /><span><b>AI Systems</b><small>Automate what&apos;s next</small></span></div>
        <div className="art-spark"><Sparkles size={18} /></div>
        <span className="art-coordinate">06° 27&apos; N &nbsp; 03° 24&apos; E</span>
      </div>
      <div className="hero-index"><span>01</span><i /> LEARN WHAT&apos;S NEXT</div>
    </section>
  )
}

export default HeroSection
