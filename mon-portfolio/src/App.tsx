import { useState } from "react";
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
const waLink = (message: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

function StudioHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [service, setService] = useState("Identité visuelle");
  const [details, setDetails] = useState("");
  const [showcaseIndex, setShowcaseIndex] = useState(0);
  const showcaseSlides = [
    { label: "Vue d'ensemble", caption: "Une sélection de notre univers créatif", images: [
      { src: "/portfolio-showcase/masda-reference.webp", alt: "Composition de référence Masda : packaging, communication et identité visuelle" },
      { src: "/portfolio-showcase/elixir-packaging.png", alt: "Packaging de jus naturel Elixir Drinks" },
      { src: "/portfolio-showcase/chef-tradition-flyer.png", alt: "Support de communication pour Le Chef Tradition" },
    ] },
    { label: "Étiquettes & packaging", caption: "Des packagings qui donnent envie de découvrir", images: [
      { src: "/portfolio-showcase/elixir-packaging.png", alt: "Étiquette de jus naturel Elixir Drinks" },
      { src: "/portfolio-showcase/naturacosmetics.png", alt: "Gamme de soins Natura, identité et packaging" },
      { src: "/portfolio-showcase/kamea-coffee.webp", alt: "Packaging de café artisanal Kaméa" },
    ] },
    { label: "Flyers & affiches", caption: "Des visuels qui captent l'attention et transmettent le bon message", images: [
      { src: "/portfolio-showcase/chef-tradition-flyer.png", alt: "Flyer promotionnel pour Le Chef Tradition" },
      { src: "/portfolio-showcase/coincafe.png", alt: "Flyer de présentation pour un coin café" },
      { src: "/portfolio-showcase/ebenecare-flyer.png", alt: "Affiche de produits capillaires pour cheveux texturés" },
    ] },
    { label: "Identité visuelle", caption: "Des univers cohérents, reconnaissables et mémorables", images: [
      { src: "/portfolio-showcase/kamea-cacao.png", alt: "Univers de marque et packaging cacao Kaméa" },
      { src: "/portfolio-showcase/natura-cosmetics.png", alt: "Identité de gamme cosmétique Natura" },
      { src: "/portfolio-showcase/appta-awareness-flyer.png", alt: "Identité de communication de l'association APPTA" },
    ] },
    { label: "Sites web & applications", caption: "Des expériences numériques pensées pour les utilisateurs", images: [
      { src: "/portfolio-showcase/eclatea-website.png", alt: "Maquette de site web pour une marque de cosmétiques" },
      { src: "/portfolio-showcase/appta-website.webp", alt: "Site web de présentation de l'association APPTA" },
      { src: "/portfolio-showcase/restaurant-dashboard.png", alt: "Tableau de bord d'une application de gestion de restaurant" },
    ] },
    { label: "Digitalisation", caption: "Des outils pour structurer et simplifier les opérations", images: [
      { src: "/portfolio-showcase/odoo-management.webp", alt: "Interface de gestion d'entreprise Odoo" },
      { src: "/portfolio-showcase/restaurant-dashboard.png", alt: "Tableau de bord de gestion des ventes et commandes" },
      { src: "/portfolio-showcase/appta-appointment.png", alt: "Solution numérique de gestion des rendez-vous de l'association APPTA" },
    ] },
  ];
  const services = [
    { n: "01", title: "Identité visuelle", text: "Logos, univers de marque, chartes graphiques et supports professionnels.", tags: "Logo · Charte graphique · Cartes de visite" },
    { n: "02", title: "Packaging & étiquettes", text: "Des emballages et étiquettes qui valorisent vos produits en rayon et en ligne.", tags: "Étiquettes · Packaging · Maquettes produit" },
    { n: "03", title: "Supports publicitaires", text: "Des créations claires et attractives pour présenter vos offres et vos événements.", tags: "Flyers · Affiches · Menus · Brochures" },
    { n: "04", title: "Communication digitale", text: "Des visuels cohérents pour vos canaux numériques et votre communication quotidienne.", tags: "Visuels réseaux sociaux · Catalogues · Bannières" },
    { n: "05", title: "Sites web", text: "Des sites modernes, adaptés au mobile et conçus autour de vos objectifs.", tags: "Sites vitrines · E-commerce · Landing pages" },
    { n: "06", title: "Solutions digitales", text: "Des outils web personnalisés pour structurer et simplifier votre activité.", tags: "Applications · Automatisation · Gestion" },
  ];
  const prices = [
    ["Flyer / visuel publicitaire", "À partir de 7 500 FCFA"],
    ["Étiquette produit", "À partir de 8 000 FCFA"],
    ["Carte de visite", "À partir de 5 000 FCFA"],
    ["Logo", "À partir de 25 000 FCFA"],
    ["Pack de 5 visuels", "À partir de 20 000 FCFA"],
    ["Identité visuelle", "À partir de 50 000 FCFA"],
    ["Site vitrine", "À partir de 150 000 FCFA"],
    ["Projet personnalisé", "Sur devis"],
  ];
  const submitQuote = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.open(waLink(`Bonjour Masda Creative Studio, je souhaite demander un devis.\nPrestation : ${service}\nMon besoin : ${details || "À préciser"}`), "_blank", "noopener,noreferrer");
  };

  return <div className="masda-site">
    <header className="masda-header">
      <a className="masda-wordmark" href="#accueil" aria-label="Masda Creative Studio, accueil"><span className="masda-mark">M<span>↗</span></span><span>MASDA<small>CREATIVE STUDIO</small></span></a>
      <button className="masda-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Ouvrir le menu">{menuOpen ? "×" : "☰"}</button>
      <nav className={menuOpen ? "masda-nav is-open" : "masda-nav"}>
        {[ ["Accueil", "#accueil"], ["Services", "#services"], ["Tarifs", "#tarifs"], ["À propos", "#studio"] ].map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="masda-nav-cta" href="#devis" onClick={() => setMenuOpen(false)}>Parler de mon projet</a>
      </nav>
    </header>

    <main>
      <section className="masda-hero" id="accueil">
        <div className="masda-hero-copy">
          <p className="masda-eyebrow"><span></span> STUDIO CRÉATIF INDÉPENDANT · INTERNATIONAL</p>
          <h1>Votre idée mérite<br/>une <em>belle identité.</em></h1>
          <p className="masda-hero-lead">Nous donnons forme à vos idées grâce au design graphique, au packaging et aux solutions digitales.</p>
          <div className="masda-actions"><a className="masda-button dark" href="#services">Découvrir nos services <span>↗</span></a><a className="masda-text-link" href="#realisations">Voir nos créations</a></div>
          <div className="masda-hero-note"><b>Design réfléchi.</b> Créativité utile. Solutions adaptées à votre marque.</div>
        </div>
        <div className="masda-hero-art" aria-label="Composition graphique abstraite de la marque Masda">
          <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div><div className="art-sun"></div><div className="art-card"><span>MASDA</span><small>MAKE YOUR MARK.</small><i>✳</i></div><div className="art-caption">IDENTITÉ · DESIGN · DIGITAL</div>
        </div>
      </section>

      <section className="masda-trustline"><span>DE L'IDÉE À L'IMAGE</span><span>CRÉATION SUR MESURE</span><span>COLLABORATION À DISTANCE</span><span>DESIGN & DIGITAL</span></section>

      <section className="masda-section" id="services">
        <div className="masda-section-head"><div><p className="masda-eyebrow">CE QUE NOUS FAISONS</p><h2>Des idées bien pensées.<br/><em>Des créations qui marquent.</em></h2></div><p>Un accompagnement créatif pour les entrepreneurs, les petites entreprises, les associations et les marques qui souhaitent soigner leur image.</p></div>
        <div className="masda-services-grid">{services.map(item => <article className="masda-service-card" key={item.n}><span className="service-number">{item.n}</span><div className="service-symbol">{["✳", "▱", "▤", "◫", "⌘", "⌗"][Number(item.n)-1]}</div><h3>{item.title}</h3><p>{item.text}</p><small>{item.tags}</small></article>)}</div>
      </section>

      <section className="masda-featured" id="realisations">
        <div className="featured-intro">
          <p className="masda-eyebrow">NOS RÉALISATIONS</p>
          <h2>Quelques<br/><em>réalisations.</em></h2>
          <p>Un aperçu de créations en design, communication et solutions digitales : des univers de marque aux outils qui facilitent le quotidien des organisations.</p>
        </div>
        <div className="masda-showcase" aria-label="Galerie de réalisations Masda Creative Studio">
          <div className="showcase-topline"><span>APERÇU DU STUDIO</span><span>{String(showcaseIndex + 1).padStart(2, "0")} / {showcaseSlides.length.toString().padStart(2, "0")}</span></div>
          <div className="showcase-tabs" role="tablist" aria-label="Catégories de réalisations">
            {showcaseSlides.map((slide, index) => <button key={slide.label} type="button" role="tab" aria-selected={showcaseIndex === index} className={showcaseIndex === index ? "is-active" : ""} onClick={() => setShowcaseIndex(index)}>{slide.label}</button>)}
          </div>
          <div className="showcase-gallery" key={showcaseIndex}>
            {showcaseSlides[showcaseIndex].images.map((image, index) => <figure className={`showcase-image showcase-image-${index + 1}`} key={image.src}>
              <img src={image.src} alt={image.alt} loading="lazy" />
              {index === 0 && <figcaption>{showcaseSlides[showcaseIndex].caption}</figcaption>}
            </figure>)}
          </div>
          <div className="showcase-controls"><span className="showcase-dots">{showcaseSlides.map((slide, index) => <button key={slide.label} type="button" aria-label={`Afficher ${slide.label}`} aria-current={showcaseIndex === index ? "true" : undefined} onClick={() => setShowcaseIndex(index)} />)}</span><div><button type="button" aria-label="Réalisation précédente" onClick={() => setShowcaseIndex(index => (index - 1 + showcaseSlides.length) % showcaseSlides.length)}>←</button><button type="button" aria-label="Réalisation suivante" onClick={() => setShowcaseIndex(index => (index + 1) % showcaseSlides.length)}>→</button></div></div>
          <p className="showcase-disclaimer">Visuels de démonstration et concepts créatifs réalisés pour illustrer les prestations du studio.</p>
        </div>
       <div className="selected-works">
  <div className="selected-works-heading">
    <p className="masda-eyebrow">NOTRE APPROCHE</p>
    <h3>
      Des créations pensées pour{" "}
      <em>faire rayonner votre activité.</em>
    </h3>
  </div>

  <p className="selected-works-note">
    Chaque réalisation est conçue en fonction de votre identité,
    de votre public et de l'objectif à atteindre.
    Les visuels présentés sont des concepts de démonstration
    créés pour illustrer les domaines d'intervention du studio.
  </p>
</div>

</section>

      <section className="masda-section pricing-section" id="tarifs"><div className="masda-section-head"><div><p className="masda-eyebrow">TARIFS INDICATIFS</p><h2>Une idée claire<br/><em>de votre budget.</em></h2></div><p>Les tarifs de départ permettent de vous orienter. Le prix final dépend du contenu, du format, de la complexité et des délais.</p></div><div className="price-layout"><div className="price-table">{prices.map(([name, price]) => <div className="price-row" key={name}><span>{name}</span><b>{price}</b></div>)}</div><aside className="price-aside"><span className="price-star">✳</span><h3>Votre projet est unique.</h3><p>Vous avez un besoin spécifique ou plusieurs supports à réaliser ? Décrivez-nous votre projet pour recevoir une proposition adaptée.</p><a href="#devis" className="masda-button dark">Demander un devis <span>↗</span></a><small>Impression, livraison et achats de licences éventuels non inclus, sauf mention contraire.</small></aside></div></section>

      <section className="masda-process"><p className="masda-eyebrow">COMMENT ÇA MARCHE</p><h2>Simple, clair et <em>collaboratif.</em></h2><div className="process-grid"><article><b>01</b><h3>Vous expliquez</h3><p>Vous partagez votre idée, vos besoins et vos références.</p></article><article><b>02</b><h3>Nous proposons</h3><p>Nous précisons le périmètre, le tarif et le délai avant de commencer.</p></article><article><b>03</b><h3>Nous créons</h3><p>La création démarre après validation du devis et versement de l'acompte convenu.</p></article><article><b>04</b><h3>Vous recevez</h3><p>Après validation et règlement, les fichiers finaux sont livrés dans les formats convenus.</p></article></div></section>

      <section className="masda-about" id="studio"><div className="about-stamp">M<br/><small>STUDIO</small></div><div><p className="masda-eyebrow">À PROPOS DU STUDIO</p><h2>La créativité au service<br/><em>des projets qui avancent.</em></h2><p>Masda Creative Studio est un studio indépendant qui associe sens du design et compréhension des outils numériques. Notre ambition : aider les marques et les entrepreneurs à présenter leurs idées avec clarté et personnalité.</p><p className="studio-approach">Du premier concept à la livraison des supports, chaque projet bénéficie d’une approche attentive, structurée et adaptée à ses objectifs.</p></div></section>

      <section className="masda-quote" id="devis"><div><p className="masda-eyebrow">PARLONS DE VOTRE PROJET</p><h2>Prêt à donner vie<br/>à votre <em>prochaine idée ?</em></h2><p>Choisissez une prestation et décrivez brièvement votre besoin. Votre demande sera préparée dans WhatsApp pour un échange rapide.</p><a className="masda-button light" href={waLink("Bonjour Masda Creative Studio, je souhaite discuter d'un projet.")}>Écrire sur WhatsApp ↗</a></div><form className="quote-form" onSubmit={submitQuote}><label>Type de prestation<select value={service} onChange={e => setService(e.target.value)}>{services.map(s => <option key={s.n}>{s.title}</option>)}</select></label><label>Parlez-nous de votre besoin<textarea value={details} onChange={e => setDetails(e.target.value)} placeholder="Ex. : une étiquette pour une gamme de jus, un flyer pour une ouverture…" rows={4}/></label><button className="masda-button light" type="submit">Préparer ma demande ↗</button><small>En cliquant, WhatsApp s'ouvrira avec votre message. Aucun paiement n'est effectué sur ce site.</small></form></section>
    </main>
    <footer className="masda-footer"><a className="masda-wordmark footer-wordmark" href="#accueil"><span className="masda-mark">M<span>↗</span></span><span>MASDA<small>CREATIVE STUDIO</small></span></a><p>Créativité, identité et solutions digitales.</p><div><a href="mailto:massodanielle5@gmail.com">Email</a><a href={waLink("Bonjour Masda Creative Studio.")}>WhatsApp</a></div><small>© {new Date().getFullYear()} Masda Creative Studio. Tous droits réservés.</small></footer>
  </div>;
  
}

function LegacyPortfolio() {
  return <><div className="legacy-return"><a href="/">← Retour à Masda Creative Studio</a><span>PORTFOLIO PROFESSIONNEL</span></div><ScrollToTopOnLoad/><Navbar/><main className="site-content"><Hero/><About/><Experience/><Projects/><Skills/><Formation/><Contact/></main><Footer/></>;
}

function App() {
  const isPortfolio = window.location.pathname.replace(/\/$/, "") === "/portfolio";
  return isPortfolio ? <LegacyPortfolio/> : <StudioHome/>;
}
export default App;
