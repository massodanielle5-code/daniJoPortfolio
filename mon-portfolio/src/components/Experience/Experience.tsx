import "./Experience.css";

type Experience = {
  date: string;
  title: string;
  responsibilities: string[];
};

const experiences: Experience[] = [
  {
    date: "Janvier 2026 — Aujourd’hui",

    title: "Développeuse Full Stack — Freelance",

    responsibilities: [
      "Conception et développement d’applications web responsives et de tableaux de bord adaptés aux besoins des utilisateurs.",
      "Développement d’API et intégration des services nécessaires au fonctionnement des applications.",
      "Configuration de domaines, déploiement et mise en place du protocole HTTPS.",
      "Mise en place de l’hébergement et connexion aux bases de données.",
    ],
  },

  {
    date: "Janvier 2023 — Aujourd’hui",

    title: "Contrôleur financier — APPTA",

    responsibilities: [
      "Participation à la structuration des procédures financières, à la planification, au suivi des activités et à la coordination du personnel.",
    ],
  },

  {
    date: "Avril 2019 — Mars 2022",

    title: "Collaboratrice Comptable — Cabinet Simon POOCH",

    responsibilities: [
      "Saisie et suivi comptables, gestion des stocks et contrôle des opérations de caisse.",
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="main-container">
      <div className="section-content">

        {/* ===== TITRE ===== */}

        <div className="section-heading">
          <span className="section-label">
            Mon parcours
          </span>

          <h2>
            Une expérience construite entre{" "}
            <span>
              finance, gestion et développement logiciel.
            </span>
          </h2>
        </div>

        {/* ===== EXPÉRIENCES ===== */}

        <div className="experience-list">

          {experiences.map((experience) => (
            <article
              className="experience-item"
              key={`${experience.date}-${experience.title}`}
            >

              <div className="experience-date">
                {experience.date}
              </div>

              <div className="experience-details">

                <h3>
                  {experience.title}
                </h3>

                <ul>
                  {experience.responsibilities.map(
                    (responsibility) => (
                      <li key={responsibility}>
                        {responsibility}
                      </li>
                    )
                  )}
                </ul>

              </div>

            </article>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Experience;