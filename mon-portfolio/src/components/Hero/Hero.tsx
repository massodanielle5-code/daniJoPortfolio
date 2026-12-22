import "./Hero.css";

const technologies = ["HTML5", "CSS3", "JS", "React", "TS", "Node", "SQL"];
const financeElements = ["↗", "₣", "₿", "％"];

function Hero() {
  return (
    <section className="hero" aria-labelledby="portfolio-title">
      <div className="hero-visual" aria-label="Univers Masso Danielle Fintech">
        <div className="hero-visual-glow" aria-hidden="true" />

        <img
          className="hero-animation"
          src="/portfolio-showcase/masda-fintech-hero.mp4"
          alt="Animation du logo Masso Danielle Fintech avec un ordinateur et un univers numérique."
          width="960"
          height="316"
          fetchPriority="high"
        />

        <div className="hero-tech-orbit" aria-hidden="true">
          {technologies.map((technology, index) => (
            <span
              className={`hero-tech-chip hero-tech-chip-${index + 1}`}
              key={technology}
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="hero-finance-orbit" aria-hidden="true">
          {financeElements.map((element, index) => (
            <span
              className={`hero-finance-chip hero-finance-chip-${index + 1}`}
              key={element}
            >
              {element}
            </span>
          ))}
        </div>

        <p className="hero-visual-caption">
          FINANCE <i /> TECHNOLOGY <i /> DIGITAL SOLUTIONS
        </p>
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
