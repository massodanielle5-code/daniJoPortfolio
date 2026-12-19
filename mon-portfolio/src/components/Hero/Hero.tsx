import "./Hero.css";

function Hero() {
  return (
    <section className="hero" aria-labelledby="portfolio-title">
      <div className="hero-background-shape" aria-hidden="true">
        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />
        <div className="hero-monogram">
          M<span>+</span>
        </div>
        <p>DESIGN · TECHNOLOGY · BUSINESS</p>
      </div>

      <div className="hero-overlay">
        <div className="hero-content">
          <span className="hero-badge">
            <span className="hero-badge-dot" />
            PORTFOLIO PROFESSIONNEL · MASDA CREATIVE STUDIO
          </span>

          <p className="hero-kicker">DÉVELOPPEMENT WEB FULL STACK</p>
          <h1 id="portfolio-title">
            Je transforme les besoins métier en{" "}
            <span>solutions web utiles.</span>
          </h1>

          <p>
            Je conçois et développe des applications web, des interfaces
            responsives et des outils de gestion qui aident les organisations à
            mieux structurer leurs activités et leurs services.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="hero-primary-button">
              Découvrir mes projets <span>↗</span>
            </a>
            <a href="#contact" className="hero-secondary-button">
              Discuter d'un projet
            </a>
          </div>
          <div className="hero-skills-line">
            <span>React & TypeScript</span>
            <i />
            <span>Node.js & API</span>
            <i />
            <span>Gestion & digitalisation</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
