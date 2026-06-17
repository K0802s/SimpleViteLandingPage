import './App.css'

const intro = {
  program: 'Placement Training — Undergraduate',
  hook: 'Practical interview & placement prep for final-year students',
  blurb:
    'An intensive, hands-on placement readiness course: CVs, interview practice, live problem-solving, and portfolio polishing tailored for undergraduates.',
}

const tracksList = [
  { id: 'cv', title: 'CV & Portfolio', body: 'Refine CVs, structure projects, and highlight impact.' },
  { id: 'interview', title: 'Mock Interviews', body: 'Timed whiteboard and take-home exercises with feedback.' },
  { id: 'applied', title: 'Applied Tasks', body: 'Realistic mini-tasks that mirror employer problems.' },
]

function NavBar() {
  return (
    <header className="nb-nav">
      <div className="nb-brand">Placement</div>
      <nav className="nb-links">
        <a href="#hero">Home</a>
        <a href="#testimonial">Testimonial</a>
        <a href="#mission">Mission</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}

function makeBox(item, i) {
  return (
    <div className="nb-card" key={item.id || i}>
      <strong className="nb-card-title">{item.title}</strong>
      <p className="nb-card-body">{item.body}</p>
    </div>
  )
}

function LandingPage() {
  return (
    <div className="nb-root">
      <NavBar />

      <section className="nb-hero" id="hero">
        <div>
          <div className="nb-eyebrow">Undergraduate Program</div>
          <h1 className="nb-title">{intro.program}</h1>
          <p className="nb-sub">{intro.hook}</p>
          <p className="nb-lead">{intro.blurb}</p>
          <div className="nb-actions">
            <a className="nb-cta primary" href="#apply">
              Apply Now
            </a>
            <a className="nb-cta secondary" href="#contact">
              Ask a question
            </a>
          </div>
        </div>
        <div className="nb-hero-panel">
          <div className="nb-stat">6 weeks</div>
          <div className="nb-stat-label">Focused cohort</div>
        </div>
      </section>

      <section className="nb-section nb-testimonial" id="testimonial">
        <h2 className="nb-section-title">Testimonial</h2>
        <blockquote className="nb-quote">“This program helped me land my first role — focused, practical, and fast.” — A. Student</blockquote>
      </section>

      <section className="nb-section" id="mission">
        <h2 className="nb-section-title">Mission</h2>
        <p>Equip undergraduates with the practical skills and confidence employers look for.</p>
      </section>

      <section className="nb-section" id="about">
        <h2 className="nb-section-title">About</h2>
        <p>Short, cohort-based training run in partnership with faculty and industry mentors.</p>
        <div className="nb-grid">{tracksList.map(makeBox)}</div>
      </section>

      <section className="nb-section" id="contact">
        <h2 className="nb-section-title">Contact Us</h2>
        <p>Questions? Email placements@example.com</p>
        <a className="nb-cta primary" href="mailto:placements@example.com">Email us</a>
      </section>

      <footer className="nb-footer">
        <small>Placement Training — Department collaboration</small>
      </footer>
    </div>
  )
}

export default LandingPage
