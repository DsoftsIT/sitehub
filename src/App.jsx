import './App.css'

const App = () => {
  return (
    <div className="site">
      <div className="bg" aria-hidden="true">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
        <span className="grid" />
      </div>

      <header className="header reveal">
        <div className="logo">
          <span className="logo-mark" />
          SiteHub
        </div>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#footer">Footer</a>
        </nav>
        <a className="button small" href="#contact">
          Start a project
        </a>
      </header>

      <main>
        <section id="home" className="hero">
          <p className="eyebrow reveal delay-1">Modern static studio</p>
          <h1 className="reveal delay-2">
            A glossy, centered homepage that feels modern, clean, and ready to ship.
          </h1>
          <p className="hero-sub reveal delay-3">
            SiteHub pairs expressive typography with polished gradients and a simple,
            professional layout. Everything is tuned for speed, clarity, and confidence.
          </p>
          <div className="hero-actions reveal delay-4">
            <a className="button primary" href="#contact">
              Book a build
            </a>
            <a className="button ghost" href="#about">
              View the system
            </a>
          </div>
          <div className="hero-highlights">
            <div className="highlight reveal delay-5">
              <span className="highlight-value">99</span>
              <span className="highlight-label">Performance score</span>
            </div>
            <div className="highlight reveal delay-6">
              <span className="highlight-value">4</span>
              <span className="highlight-label">Core sections</span>
            </div>
            <div className="highlight reveal delay-7">
              <span className="highlight-value">24h</span>
              <span className="highlight-label">Turnaround</span>
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <div className="section-head reveal">
            <p className="eyebrow">About SiteHub</p>
            <h2>Design that stays simple, glossy, and unmistakably modern.</h2>
            <p>
              Every block is crafted for a static site that feels premium without feeling
              heavy. The result is a layout that loads fast, reads well, and looks polished.
            </p>
          </div>
          <div className="about-grid">
            <article className="about-card reveal delay-1">
              <h3>Glossy surfaces</h3>
              <p>
                Layered glass panels and soft gradients create depth while keeping the
                interface clean and professional.
              </p>
            </article>
            <article className="about-card reveal delay-2">
              <h3>Centered hero</h3>
              <p>
                Large, confident type sits perfectly in the middle, making your message
                the first and strongest impression.
              </p>
            </article>
            <article className="about-card reveal delay-3">
              <h3>Static-ready build</h3>
              <p>
                Lightweight structure, consistent spacing, and reusable patterns help
                your site stay fast and future-proof.
              </p>
            </article>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="contact-card reveal">
            <div className="contact-info">
              <p className="eyebrow">Contact</p>
              <h2>Tell us about your next modern static launch.</h2>
              <p>
                Share your goals and we will shape a glossy, professional site that fits
                your timeline. Expect a reply within one business day.
              </p>
              <div className="contact-meta">
                <div>
                  <span>Email</span>
                  hello@sitehub.studio
                </div>
                <div>
                  <span>Phone</span>
                  +1 (555) 402-1179
                </div>
                <div>
                  <span>Studio</span>
                  San Francisco, CA
                </div>
              </div>
            </div>
            <form className="contact-form">
              <label>
                Full name
                <input type="text" name="name" placeholder="Jordan Lee" />
              </label>
              <label>
                Work email
                <input type="email" name="email" placeholder="you@company.com" />
              </label>
              <label>
                Project details
                <textarea name="message" rows="4" placeholder="Tell us what you need." />
              </label>
              <button className="button primary" type="submit">
                Send request
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer id="footer" className="footer">
        <div className="footer-brand">
          <div className="logo">
            <span className="logo-mark" />
            SiteHub
          </div>
          <p>Glossy static design for modern teams.</p>
        </div>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#footer">Footer</a>
        </div>
        <p className="footer-note">2026 SiteHub. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
