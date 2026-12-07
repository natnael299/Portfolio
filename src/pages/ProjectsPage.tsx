import { useTranslation } from "react-i18next";
import { projects } from "../data/portfolio";
import "../css/ProjectsPage.css";

export default function ProjectsPage() {
  const { t } = useTranslation();

  return (
    <section className="projects-page">
      <div className="container">
        <header className="projects-page__header">
          <h1>{t("nav.projects")}</h1>
          <p>{t("projects.pageIntro")}</p>
        </header>

        {projects.length > 0 ? (
          <div className="projects-page__list">
            {projects.map((project, index) => (
              <article
                className="projects-page__item"
                key={`${project.title}-${index}`}
              >
                <div className="projects-page__visual">
                  <div className="projects-page__laptop">
                    <div className="projects-page__screen">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={`${project.title} screenshot`}
                        />
                      ) : (
                        <div className="projects-page__image-placeholder">
                          {t("projects.imagePlaceholder")}
                        </div>
                      )}
                    </div>
                  </div>
                  <div
                    className="projects-page__laptop-base"
                    aria-hidden="true"
                  />
                </div>

                <div className="projects-page__content">
                  <h2>{project.title}</h2>
                  <p>{project.description}</p>

                  {project.technologies.length > 0 && (
                    <ul
                      className="projects-page__tags"
                      aria-label="Technologies used"
                    >
                      {project.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  )}

                  <div className="projects-page__links">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t("home.openProjectLink")}
                      </a>
                    )}
                    {project.sourceUrl && (
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t("home.sourceCodeLink")}
                      </a>
                    )}
                  </div>

                  {project.demoAccess?.email &&
                    project.demoAccess?.password && (
                      <details className="project-demo-access">
                        <summary>{t("projects.demoAccessTitle")}</summary>
                        <p>{t("projects.demoAccessNote")}</p>
                        <dl>
                          <div>
                            <dt>{t("projects.demoEmail")}</dt>
                            <dd>
                              <code>{project.demoAccess.email}</code>
                            </dd>
                          </div>
                          <div>
                            <dt>{t("projects.demoPassword")}</dt>
                            <dd>
                              <code>{project.demoAccess.password}</code>
                            </dd>
                          </div>
                        </dl>
                      </details>
                    )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="projects-page__empty">
            <p>{t("home.projectsSectionEmpty")}</p>
          </div>
        )}
      </div>
    </section>
  );
}
