import "./StudioHero.css";

function ForwardMark() {
  return (
    <svg className="ff-mark" viewBox="0 0 40 40" role="img" aria-label="FirstForm mark">
      <path d="M9 6h23v7H17v6h12v7H17v8H9z" fill="currentColor" />
      <path d="M25 6h7v7h-7z" fill="#F15F46" />
    </svg>
  );
}

function BrowserDots() {
  return (
    <div className="ff-browser-dots" aria-hidden="true">
      <span /><span /><span />
    </div>
  );
}

function WebsitePreview() {
  return (
    <div className="ff-showroom" id="showcase" aria-label="Illustrative website and application concepts">
      <div className="ff-showroom-topline">
        <span>FIRSTFORM / DIGITAL SHOWROOM</span>
        <span>CONCEPT INTERFACES — 01/03</span>
      </div>
      <div className="ff-cutout" aria-hidden="true"><span /></div>
      <div className="ff-browser ff-browser-main">
        <div className="ff-browser-bar">
          <BrowserDots />
          <span className="ff-address">forma.studio / home</span>
          <span className="ff-browser-label">WEB DESIGN</span>
        </div>
        <div className="ff-store">
          <div className="ff-store-nav">
            <strong>FORMA<span>®</span></strong>
            <span>Objects / Studio / Journal</span>
            <span className="ff-menu-lines">☰</span>
          </div>
          <div className="ff-store-copy">
            <span className="ff-micro">MADE FOR THE EVERYDAY</span>
            <h2>Space to<br /><em>feel more.</em></h2>
            <span className="ff-shop-link">DISCOVER THE COLLECTION <b>↗</b></span>
          </div>
          <div className="ff-object-scene" aria-hidden="true">
            <div className="ff-sun" />
            <div className="ff-object-back" />
            <div className="ff-chair-seat" />
            <div className="ff-chair-leg ff-leg-one" />
            <div className="ff-chair-leg ff-leg-two" />
            <div className="ff-chair-back" />
            <div className="ff-scene-plinth" />
            <span className="ff-scene-number">01 / OBJECTS</span>
          </div>
        </div>
      </div>
      <div className="ff-browser ff-browser-app">
        <div className="ff-browser-bar">
          <BrowserDots />
          <span className="ff-address">campus / overview</span>
          <span className="ff-browser-label">WEB APP</span>
        </div>
        <div className="ff-dashboard">
          <aside className="ff-dashboard-side">
            <span className="ff-dashboard-logo">c.</span>
            <span className="ff-side-active">▦</span><span>◷</span><span>▤</span><span>⚙</span>
          </aside>
          <div className="ff-dashboard-content">
            <div className="ff-dash-heading"><div><small>MONDAY, 14 OCTOBER</small><strong>Good morning, Admin.</strong></div><span className="ff-avatar">A</span></div>
            <div className="ff-dash-cards">
              <div><small>ENROLLED</small><strong>1,284</strong><span>↗ 8.2%</span></div>
              <div><small>ATTENDANCE</small><strong>94.6%</strong><span>↗ 2.4%</span></div>
            </div>
            <div className="ff-dash-chart"><div className="ff-chart-title">Attendance overview <span>THIS WEEK⌄</span></div><div className="ff-chart-bars"><i /><i /><i /><i /><i /><i /><i /></div></div>
          </div>
        </div>
      </div>
      <div className="ff-phone" aria-label="Mobile website concept">
        <div className="ff-phone-notch" />
        <div className="ff-phone-top"><span>ATELIER</span><span>☰</span></div>
        <div className="ff-phone-image"><span>NEW<br />ARRIVALS</span><b>↗</b></div>
        <div className="ff-phone-copy"><small>THE EDIT / 01</small><strong>Everyday,<br />reconsidered.</strong><span>EXPLORE ↗</span></div>
      </div>
      <div className="ff-float-note ff-note-top"><span className="ff-note-dot" /> DESIGN WITH INTENTION</div>
      <div className="ff-float-note ff-note-bottom"><span>02</span> BUILT TO WORK, NOT JUST LOOK GOOD</div>
    </div>
  );
}

export function StudioHero() {
  return (
    <div className="ff-site" id="studio">
      <header className="ff-nav">
        <a className="ff-brand" href="#studio" aria-label="FirstForm home">
          <ForwardMark />
          <span>FirstForm<span className="ff-brand-period">.</span></span>
        </a>
        <nav className="ff-nav-links" aria-label="Main navigation">
          <a href="#showcase">Our work</a>
          <a href="#services">Services</a>
          <a href="#approach">Approach</a>
        </nav>
        <a className="ff-nav-cta" href="https://wa.me/251953850002?text=Hi%20FirstForm%2C%20I%27d%20like%20to%20discuss%20a%20project.">Start a project <span>↗</span></a>
      </header>

      <main>
        <section className="ff-hero" aria-labelledby="ff-hero-title">
          <div className="ff-hero-copy">
            <div className="ff-eyebrow"><span /> INDEPENDENT DIGITAL STUDIO <i /> ETHIOPIA</div>
            <h1 id="ff-hero-title">Make your first impression <span>impossible to ignore.</span></h1>
            <p className="ff-hero-description">We design and build distinctive websites and digital tools for ambitious businesses ready to move forward.</p>
            <div className="ff-hero-actions">
              <a className="ff-button-primary" href="https://wa.me/251953850002?text=Hi%20FirstForm%2C%20I%27d%20like%20to%20discuss%20a%20project.">Start a project <span>↗</span></a>
              <a className="ff-button-secondary" href="tel:+251953850002"><span className="ff-call-icon">↗</span> Talk to the studio</a>
            </div>
            <div className="ff-hero-footnote"><span className="ff-footnote-mark">✳</span><span>Thoughtful by design.<br /><strong>Built to work in the real world.</strong></span></div>
          </div>
          <WebsitePreview />
          <div className="ff-hero-index"><span>01</span><i /> DIGITAL EXPERIENCES, MADE WITH INTENTION</div>
        </section>

        <section className="ff-capabilities" id="services" aria-label="FirstForm services">
          <span className="ff-cap-label">WHAT WE MAKE</span>
          <div className="ff-cap-item">Business websites <span>↗</span></div>
          <div className="ff-cap-item">E-commerce <span>↗</span></div>
          <div className="ff-cap-item">Web applications <span>↗</span></div>
          <div className="ff-cap-item">School systems <span>↗</span></div>
        </section>
        <div className="ff-approach-anchor" id="approach"><span>01 / STRATEGY</span><span>02 / DESIGN</span><span>03 / DEVELOPMENT</span><span>04 / LAUNCH</span></div>
      </main>
    </div>
  );
}
