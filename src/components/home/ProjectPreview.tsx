import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { projects } from "../../data/portfolio.ts";
import "../../css/ProjectPreview.css";

export default function ProjectPreview() {
  const { t } = useTranslation();
  const featuredProjects = projects.slice(0, 3);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = featuredProjects[activeIndex];

  return (
    <section
      className="projects-showcase"
      aria-labelledby="projects-showcase-title"
    >
      <div className="container projects-showcase__layout">
        <div className="projects-showcase__intro">
          <h2 id="projects-showcase-title">{t("home.projectsSectionTitle")}</h2>
          <p>{t("home.projectsSectionIntro")}</p>

          <div
            className="projects-showcase__list"
            aria-label={t("home.projectsSectionTitle")}
          >
            {featuredProjects.map((project, index) => (
              <button
                className={`projects-showcase__item${
                  activeIndex === index ? " is-active" : ""
                }`}
                key={project.title}
                type="button"
                aria-pressed={activeIndex === index}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
              >
                <span className="projects-showcase__number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="projects-showcase__item-text">
                  <strong>{project.title}</strong>
                  <span>{project.technologies.join(", ")}</span>
                </span>
              </button>
            ))}
          </div>

          <Link className="projects-showcase__all-link" to="/projects">
            {t("home.allProjectsCta")}
          </Link>
        </div>

        {activeProject ? (
          <div className="projects-showcase__preview">
            <div
              className="projects-showcase__laptop"
              aria-label={`${activeProject.title} preview`}
            >
              <div className="projects-showcase__screen">
                {activeProject.image ? (
                  <img
                    key={activeProject.image}
                    src={activeProject.image}
                    alt={`${activeProject.title} screenshot`}
                  />
                ) : (
                  <div className="projects-showcase__image-placeholder">
                    {t("home.projectImageMissing")}
                  </div>
                )}
              </div>
            </div>
            <div
              className="projects-showcase__laptop-base"
              aria-hidden="true"
            />

            <div className="projects-showcase__details">
              <h3>{activeProject.title}</h3>
              <p>{activeProject.description}</p>

              <div className="projects-showcase__links">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t("home.openProjectLink")}
                  </a>
                )}
                {activeProject.sourceUrl && (
                  <a
                    href={activeProject.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t("home.sourceCodeLink")}
                  </a>
                )}
              </div>

              {activeProject.demoAccess?.email &&
                activeProject.demoAccess?.password && (
                  <details className="project-demo-access">
                    <summary>{t("projects.demoAccessTitle")}</summary>
                    <p>{t("projects.demoAccessNote")}</p>
                    <dl>
                      <div>
                        <dt>{t("projects.demoEmail")}</dt>
                        <dd>
                          <code>{activeProject.demoAccess.email}</code>
                        </dd>
                      </div>
                      <div>
                        <dt>{t("projects.demoPassword")}</dt>
                        <dd>
                          <code>{activeProject.demoAccess.password}</code>
                        </dd>
                      </div>
                    </dl>
                  </details>
                )}
            </div>
          </div>
        ) : (
          <div className="projects-showcase__empty">
            <p>{t("home.projectsSectionEmpty")}</p>
          </div>
        )}
      </div>
    </section>
  );
}
