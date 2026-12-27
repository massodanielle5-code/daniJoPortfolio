import { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import Formation from "./components/Formation/Formation";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import ScrollToTopOnLoad from "./components/ScrollToTopOnLoad";
import "./App.css";
import "./LegacyPortfolio.css";

const WHATSAPP = "237651104953";
const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

function StudioHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [service, setService] = useState("Identité visuelle");
  const [details, setDetails] = useState("");
  const [showcaseIndex, setShowcaseIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const showcaseSlides = [
    {
      label: "Vue d'ensemble",
      caption: "Une sélection de notre univers créatif",
      images: [
        {
          src: "/portfolio-showcase/documents-professionnels-cachets.png",
          alt: "Documents professionnels : CV, lettre de motivation et cachets",
        },
        {
          src: "/portfolio-showcase/elixir-packaging.png",
          alt: "Identité visuelle de la marque Elixir Drinks",
        },
        {
          src: "/portfolio-showcase/eclatea-website.png",
          alt: "Maquette de site web pour une marque de cosmétiques",
        },
      ],
    },
    {
      label: "Étiquettes & packaging",
      caption: "Des packagings qui donnent envie de découvrir",
      images: [
        {
          src: "/portfolio-showcase/elixir-packaging.png",
          alt: "Étiquette de jus naturel Elixir Drinks",
        },
        {
          src: "/portfolio-showcase/naturacosmetics.png",
          alt: "Gamme de soins Natura, identité et packaging",
        },
        {
          src: "/portfolio-showcase/kamea-coffee.png",
          alt: "Packaging de café artisanal Kaméa",
        },
      ],
    },
    {
      label: "Flyers affiches & banderoles",
      caption:
        "Des visuels qui captent l'attention et transmettent le bon message",
      images: [
        {
          src: "/portfolio-showcase/banderole.png",
          alt: "Banderole qui annonce une élébration de vie",
        },
        {
          src: "/portfolio-showcase/coincafe.png",
          alt: "Flyer de présentation pour un coin café",
        },
        {
          src: "/portfolio-showcase/ebenecare-flyer.png",
          alt: "Affiche de produits capillaires pour cheveux texturés",
        },
      ],
    },
    {
      label: "Identité visuelle",
      caption: "Des univers cohérents, reconnaissables et mémorables",
      images: [
        {
          src: "/portfolio-showcase/kamea-cacao.png",
          alt: "Univers de marque et packaging cacao Kaméa",
        },
        {
          src: "/portfolio-showcase/natura-cosmetics.png",
          alt: "Identité de gamme cosmétique Natura",
        },
        {
          src: "/portfolio-showcase/appta-awareness-flyer.png",
          alt: "Identité de communication de l'association APPTA",
        },
      ],
    },
    {
      label: "Sites web & applications",
      caption: "Des expériences numériques pensées pour les utilisateurs",
      images: [
        {
          src: "/portfolio-showcase/eclatea-website.png",
          alt: "Maquette de site web pour une marque de cosmétiques",
        },
        {
          src: "/portfolio-showcase/appta-website.png",
          alt: "Site web de présentation de l'association APPTA",
        },
        {
          src: "/portfolio-showcase/restaurant-dashboard.png",
          alt: "Tableau de bord d'une application de gestion de restaurant",
        },
      ],
    },
    {
      label: "Digitalisation",
      caption: "Des outils pour structurer et simplifier les opérations",
      images: [
        {
          src: "/portfolio-showcase/odoo-management.png",
          alt: "Interface de gestion d'entreprise Odoo",
        },
        {
          src: "/portfolio-showcase/restaurant-dashboard.png",
          alt: "Tableau de bord de gestion des ventes et commandes",
        },
        {
          src: "/portfolio-showcase/appta-appointment.png",
          alt: "Solution numérique de gestion des rendez-vous de l'association APPTA",
        },
      ],
    },
  ];
  useEffect(() => {
    if (!selectedImage) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  const services = [
    {
      n: "01",
      title: "Identité visuelle",
      text: "Logos, univers de marque, chartes graphiques et supports professionnels.",
      tags: "Logo · Charte graphique · Cartes de visite",
    },
    {
      n: "02",
      title: "Packaging & étiquettes",
      text: "Des emballages et étiquettes qui valorisent vos produits en rayon et en ligne.",
      tags: "Étiquettes · Packaging · Maquettes produit",
    },
    {
      n: "03",
      title: "Supports publicitaires",
      text: "Des créations claires et attractives pour présenter vos offres et vos événements.",
      tags: "Flyers · Affiches · Menus · Brochures · Banderoles",
    },
    {
      n: "04",
      title: "Communication digitale",
      text: "Des visuels cohérents pour vos canaux numériques et votre communication quotidienne.",
      tags: "Visuels réseaux sociaux · Catalogues · Bannières",
    },
    {
      n: "05",
      title: "Sites web",
      text: "Des sites modernes, adaptés au mobile et conçus autour de vos objectifs.",
      tags: "Sites vitrines · E-commerce · Landing pages",
    },
    {
      n: "06",
      title: "Solutions digitales",
      text: "Des outils web personnalisés pour structurer et simplifier votre activité.",
      tags: "Applications · Automatisation · Gestion",
    },
  ];
  const priceGroups = [
    {
      title: "Design & communication visuelle",
      icon: "✳",
      items: [
        ["Conception d’étiquette personnalisée", "5 000 FCFA"],
        ["Conception de Flyers affiches & banderoles", "5 000 FCFA"],
        ["Conception de cartes de visite professionnelles", "5 000 FCFA"],
        ["Création de visuel pour publication Facebook", "5 000 FCFA"],
        ["Conception de logo professionnel", "10 000 FCFA"],
        ["Conception graphique de cachet professionnel", "5 000 FCFA"],
        ["Modifications / retouches de visuels", "2 500 FCFA / modification"],
      ],
    },
    {
      title: "Création de sites web",
      icon: "▣",
      items: [
        ["Conception d’une page web statique (une seule page)", "150 000 FCFA"],
        [
          "Conception d’un site web vitrine statique (jusqu’à 5 pages)",
          "200 000 FCFA",
        ],
        [
          "Conception de sites web dynamiques et complexes",
          "À partir de 350 000 FCFA",
        ],
        [
          "Maintenance et mise à jour de site web",
          "50 000 FCFA / intervention",
        ],
      ],
    },
    {
      title: "Documents professionnels",
      icon: "▤",
      items: [
        ["Réalisation de CV professionnel", "5 000 FCFA"],
        ["Rédaction et mise en page de lettre de motivation", "5 000 FCFA"],
        ["Pack Candidat (CV + lettre de motivation)", "8 500 FCFA"],
      ],
    },
    {
      title: "Solutions pour les entreprises",
      icon: "▣",
      items: [
        [
          "Digitalisation d’entreprise (selon les besoins)",
          "À partir de 50 000 FCFA",
        ],
      ],
    },
  ];
  const submitQuote = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.open(
      waLink(
        `Bonjour Masda Creative Studio, je souhaite demander un devis.\nPrestation : ${service}\nMon besoin : ${details || "À préciser"}`,
      ),
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <div className="masda-site">
      <header className="masda-header">
        <a
          className="masda-wordmark"
          href="#accueil"
          aria-label="Masda Creative Studio, accueil"
        >
          <span className="masda-mark">
            M<span>↗</span>
          </span>
          <span>
            MASDA<small>CREATIVE STUDIO</small>
          </span>
        </a>
        <button
          className="masda-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Ouvrir le menu"
        >
          {menuOpen ? "×" : "☰"}
        </button>
        <nav className={menuOpen ? "masda-nav is-open" : "masda-nav"}>
          {[
            ["Accueil", "#accueil"],
            ["Services", "#services"],
            ["Tarifs", "#tarifs"],
            ["À propos", "#studio"],
          ].map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="masda-nav-cta"
            href="#devis"
            onClick={() => setMenuOpen(false)}
          >
            Parler de mon projet
          </a>
        </nav>
      </header>

      <main>
        <section className="masda-hero" id="accueil">
          <div className="masda-hero-copy">
            <p className="masda-eyebrow">
              <span></span> STUDIO CRÉATIF INDÉPENDANT 
            </p>
            <h1>
              Votre idée mérite
              <br />
              une <em>belle identité.</em>
            </h1>
            <p className="masda-hero-lead">
              Nous donnons forme à vos idées grâce au design graphique, au
              packaging et aux solutions digitales.
            </p>
            <div className="masda-actions">
              <a className="masda-button dark" href="#services">
                Découvrir nos services <span>↗</span>
              </a>
              <a className="masda-text-link" href="#realisations">
                Voir nos créations
              </a>
            </div>
            <div className="masda-hero-note">
              <b>Design réfléchi. Créativité utile. Solutions adaptées à
              votre marque.</b>
            </div>
          </div>
          <div className="masda-hero-art">
            <img
              className="hero-animation"
              src="/portfolio-showcase/masda-hero-animation.gif"
              alt="Animation de présentation de Masda Creative Studio"
              fetchPriority="high"
            />
          </div>
        </section>

        <section className="masda-trustline">
          <span>DE L'IDÉE À L'IMAGE</span>
          <span>CRÉATION SUR MESURE</span>
          <span>COLLABORATION À DISTANCE</span>
          <span>DESIGN & DIGITAL</span>
        </section>

        <section className="masda-section" id="services">
          <div className="masda-section-head">
            <div>
              <p className="masda-eyebrow">CE QUE NOUS FAISONS</p>
              <h2>
                Des idées bien pensées.
                <br />
                <em>Des créations qui marquent.</em>
              </h2>
            </div>
            <p>
              Un accompagnement créatif pour les entrepreneurs, les petites
              entreprises, les associations et les marques qui souhaitent
              soigner leur image.
            </p>
          </div>
          <div className="masda-services-grid">
            {services.map((item) => (
              <article className="masda-service-card" key={item.n}>
                <span className="service-number">{item.n}</span>
                <div className="service-symbol">
                  {["✳", "▱", "▤", "◫", "⌘", "⌗"][Number(item.n) - 1]}
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <small>{item.tags}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="masda-featured" id="realisations">
          <div className="featured-intro">
            <p className="masda-eyebrow">NOS RÉALISATIONS</p>
            <h2>
              Quelques
              <br />
              <em>réalisations.</em>
            </h2>
            <p>
              Un aperçu de créations en design, communication et solutions
              digitales : des univers de marque aux outils qui facilitent le
              quotidien des organisations.
            </p>
          </div>
          <div
            className="masda-showcase"
            aria-label="Galerie de réalisations Masda Creative Studio"
          >
            <div className="showcase-topline">
              <span>APERÇU DU STUDIO</span>
              <span>
                {String(showcaseIndex + 1).padStart(2, "0")} /{" "}
                {showcaseSlides.length.toString().padStart(2, "0")}
              </span>
            </div>
            <div
              className="showcase-tabs"
              role="tablist"
              aria-label="Catégories de réalisations"
            >
              {showcaseSlides.map((slide, index) => (
                <button
                  key={slide.label}
                  type="button"
                  role="tab"
                  aria-selected={showcaseIndex === index}
                  className={showcaseIndex === index ? "is-active" : ""}
                  onClick={() => setShowcaseIndex(index)}
                >
                  {slide.label}
                </button>
              ))}
            </div>
            <div className="showcase-gallery" key={showcaseIndex}>
              {showcaseSlides[showcaseIndex].images.map((image, index) => (
                <figure
                  className={`showcase-image showcase-image-${index + 1}`}
                  key={`${image.src}-${index}`}
                >
                  <button
                    className="showcase-image-button"
                    type="button"
                    onClick={() => setSelectedImage(image)}
                    aria-label={`Agrandir : ${image.alt}`}
                  >
                    <img src={image.src} alt={image.alt} loading="lazy" />
                    <span className="showcase-zoom-hint" aria-hidden="true">
                      ＋ Agrandir
                    </span>
                  </button>
                  {index === 0 && (
                    <figcaption>
                      {showcaseSlides[showcaseIndex].caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
            <div className="showcase-controls">
              <span className="showcase-dots">
                {showcaseSlides.map((slide, index) => (
                  <button
                    key={slide.label}
                    type="button"
                    aria-label={`Afficher ${slide.label}`}
                    aria-current={showcaseIndex === index ? "true" : undefined}
                    onClick={() => setShowcaseIndex(index)}
                  />
                ))}
              </span>
              <div>
                <button
                  type="button"
                  aria-label="Réalisation précédente"
                  onClick={() =>
                    setShowcaseIndex(
                      (index) =>
                        (index - 1 + showcaseSlides.length) %
                        showcaseSlides.length,
                    )
                  }
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Réalisation suivante"
                  onClick={() =>
                    setShowcaseIndex(
                      (index) => (index + 1) % showcaseSlides.length,
                    )
                  }
                >
                  →
                </button>
              </div>
            </div>
            <p className="showcase-disclaimer">
              Visuels de démonstration et concepts créatifs réalisés pour
              illustrer les prestations du studio.
            </p>
          </div>
            <div className="web-portfolio-cta">
            <div className="web-portfolio-copy">
              <div className="showcase-topline2">
              <span>PORTFPLIO DÉVELOPPEMENT WEB &amp; DIGITALISATION</span>
              </div>
              <h3>
                Développement web &amp; digitalisation
              </h3>
              <p>
                Quelques projets web et solutions de digitalisation. 
                Parcours professionnel,
                académique et certifications.
              </p>
            </div>
            <a className="masda-button dark" href="/portfolio">
              Découvrir <span>↗</span>
            </a>
          </div>

        </section>

        {selectedImage && (
          <div
            className="showcase-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Aperçu de la réalisation"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="showcase-lightbox-close"
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Fermer l'aperçu"
            >
              ×
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              onClick={(event) => event.stopPropagation()}
            />
            <p>{selectedImage.alt}</p>
          </div>
        )}

          <section className="masda-process">

            <div className="masda-section-head">
            <div>
              <p className="masda-eyebrow">NOTRE APPROCHE</p>
              <h2>
                Des créations pensées pour
                <br />
                <em>faire rayonner votre activité.</em>
              </h2>
            </div>
            <p>
              Chaque réalisation est conçue en fonction de votre identité, de
              votre public et de l'objectif à atteindre. Les visuels présentés
              sont des concepts de démonstration créés pour illustrer les
              domaines d'intervention du studio.
            </p>
          </div>
        </section>

              <section className="masda-section pricing-section" id="tarifs">
          <div className="masda-section-head">
            <div>
              <p className="masda-eyebrow">TARIFS INDICATIFS</p>
              <h2>
                Une idée claire
                <br />
                <em>de votre budget.</em>
              </h2>
            </div>
            <p>
              Découvrez nos tarifs de référence. Le prix final peut varier selon
              la complexité et les exigences particulières de votre projet.
            </p>
          </div>

          <div className="price-categories">
            {priceGroups.map((group) => (
              <article className="price-category" key={group.title}>
                <h3>
                  <span aria-hidden="true">{group.icon}</span>
                  {group.title}
                </h3>
                <div className="price-category-list">
                  {group.items.map(([name, price]) => (
                    <div className="price-row" key={name}>
                      <span>{name}</span>
                      <b>{price}</b>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="price-notes">
            <h3>
              <span aria-hidden="true">☆</span> Bon à savoir
            </h3>
            <ul>
              <li>
                Les tarifs peuvent varier selon la complexité et les exigences
                du projet.
              </li>
              <li>
                Un devis personnalisé est proposé pour chaque demande
                spécifique.
              </li>
              <li>
                L’hébergement et le nom de domaine ne sont pas inclus, sauf
                accord particulier.
              </li>
            </ul>
          </div>
        </section>

        <section className="masda-process">
          <p className="masda-eyebrow">COMMENT ÇA MARCHE</p>
          <h2>
            Simple, clair et <em>collaboratif.</em>
          </h2>
          <div className="process-grid">
            <article>
              <b>01</b>
              <h3>Vous expliquez</h3>
              <p>Vous partagez votre idée, vos besoins et vos références.</p>
            </article>
            <article>
              <b>02</b>
              <h3>Nous proposons</h3>
              <p>
                Nous précisons le périmètre, le tarif et le délai avant de
                commencer.
              </p>
            </article>
            <article>
              <b>03</b>
              <h3>Nous créons</h3>
              <p>
                La création démarre après validation du devis et versement de
                l'acompte convenu.
              </p>
            </article>
            <article>
              <b>04</b>
              <h3>Vous recevez</h3>
              <p>
                Après validation et règlement, les fichiers finaux sont livrés
                dans les formats convenus.
              </p>
            </article>
          </div>
        </section>

        <section className="masda-about" id="studio">
          <div className="about-stamp">
            M<br />
            <small>STUDIO</small>
          </div>
          <div>
            <p className="masda-eyebrow">À PROPOS DU STUDIO</p>
            <h2>
              La créativité au service
              <br />
              <em>des projets qui avancent.</em>
            </h2>
            <p>
              Masda Creative Studio est un studio indépendant qui associe sens
              du design et compréhension des outils numériques. Notre ambition :
              aider les marques et les entrepreneurs à présenter leurs idées
              avec clarté et personnalité.
            </p>
            <p className="studio-approach">
              Du premier concept à la livraison des supports, chaque projet
              bénéficie d’une approche attentive, structurée et adaptée à ses
              objectifs.
            </p>
          </div>
        </section>

        <section className="masda-quote" id="devis">
          <div>
            <p className="masda-eyebrow">PARLONS DE VOTRE PROJET</p>
            <h2>
              Prêt à donner vie
              <br />à votre <em>prochaine idée ?</em>
            </h2>
            <p>
              Choisissez une prestation et décrivez brièvement votre besoin.
              Votre demande sera préparée dans WhatsApp pour un échange rapide.
            </p>
            <a
              className="masda-button light"
              href={waLink(
                "Bonjour Masda Creative Studio, je souhaite discuter d'un projet.",
              )}
            >
              Écrire sur WhatsApp ↗
            </a>
          </div>
          <form className="quote-form" onSubmit={submitQuote}>
            <label>
              Type de prestation
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                {services.map((s) => (
                  <option key={s.n}>{s.title}</option>
                ))}
              </select>
            </label>
            <label>
              Parlez-nous de votre besoin
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Ex. : une étiquette pour une gamme de jus, un flyer pour une ouverture…"
                rows={4}
              />
            </label>
            <button className="masda-button light" type="submit">
              Préparer ma demande ↗
            </button>
            <small>
              En cliquant, WhatsApp s'ouvrira avec votre message. Aucun paiement
              n'est effectué sur ce site.
            </small>
          </form>
        </section>
      </main>
      <footer className="masda-footer">
        <a className="masda-wordmark footer-wordmark" href="#accueil">
          <span className="masda-mark">
            M<span>↗</span>
          </span>
          <span>
            MASDA<small>CREATIVE STUDIO</small>
          </span>
        </a>
        <p>Créativité, identité et solutions digitales.</p>
        <div>
          <a href="mailto:massodanielle5@gmail.com">Email</a>
          <a href={waLink("Bonjour Masda Creative Studio.")}>WhatsApp</a>
        </div>
        <small>
          © {new Date().getFullYear()} Masda Creative Studio. Tous droits
          réservés.
        </small>
      </footer>
    </div>
  );
}

function LegacyPortfolio() {
  return (
    <>
      <div className="legacy-return">
        <a href="/">← Retour à Masda Creative Studio</a>
        <span>PORTFOLIO PROFESSIONNEL</span>
      </div>
      <ScrollToTopOnLoad />
      <Navbar />
      <main className="site-content">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Formation />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function App() {
  const isPortfolio =
    window.location.pathname.replace(/\/$/, "") === "/portfolio";
  return isPortfolio ? <LegacyPortfolio /> : <StudioHome />;
}
export default App;
