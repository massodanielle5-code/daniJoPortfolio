import "./About.css";

function About() {
  return (
    <section id="about" className="main-container">
      <div className="section-content">
        <div className="section-heading">
          <span className="section-label">À PROPOS</span>
          <h2>
            La technologie prend tout son sens lorsqu’elle répond à un{" "}
            <span>besoin concret.</span>
          </h2>
        </div>
        <div className="about-text">
          <p>
            <strong>
              Je suis Danielle Masso, développeuse Full Stack avec une
              expérience en finance-comptabilité et en gestion d’entreprise.
            </strong>
          </p>
          <p>
            Avant de me consacrer au développement logiciel, j’ai travaillé au
            plus près des opérations et des réalités quotidiennes des
            organisations : suivi financier, organisation, gestion des activités
            et besoin d’informations fiables pour prendre des décisions.
          </p>
          <p>
            Ce parcours influence aujourd’hui ma façon de concevoir des produits
            numériques. Je ne me limite pas à créer des interfaces : je cherche
            d’abord à comprendre le problème, à structurer le besoin, puis à
            développer une solution claire, pratique et adaptée à ses
            utilisateurs.
          </p>
          <p>
            J’interviens sur le développement front-end et back-end, la création
            d’API, l’intégration de bases de données et le déploiement
            d’applications web. J’accorde une attention particulière à la
            simplicité d’utilisation, à la cohérence fonctionnelle et à la
            fiabilité.
          </p>
          <p>
            <strong>
              Mon fil conducteur : associer compréhension métier et compétences
              techniques pour transformer des processus compliqués en outils
              numériques utiles.
            </strong>
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
