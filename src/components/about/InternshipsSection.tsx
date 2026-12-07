import { useTranslation } from "react-i18next";
import { internships } from "../../data/portfolio";

export default function InternshipsSection() {
  const { t } = useTranslation();

  const placeholder = (value: string, key: string) =>
    value.trim() || `[${t(key)}]`;

  return (
    <section
      className="about-section about-section--internships"
      aria-labelledby="about-internships-title"
    >
      <div>
        <p className="about-section__eyebrow">{t("about.experience")}</p>
        <h2 id="about-internships-title">{t("about.experience")}</h2>
        <p className="about-section__coding">{t("about.coding")}</p>
      </div>

      <div className="about-section__internship-list">
        {internships.map((internship, index) => (
          <article key={`${internship.title || "internship"}-${index}`}>
            <h3>{internship.title || t("about.internship")}</h3>

            <dl>
              <div>
                <dt>{t("about.internshipOrganization")}</dt>
                <dd>
                  {placeholder(
                    internship.organization,
                    "about.internshipOrganizationPlaceholder",
                  )}
                </dd>
              </div>
              <div>
                <dt>{t("about.internshipPeriod")}</dt>
                <dd>
                  {placeholder(
                    internship.period,
                    "about.internshipPeriodPlaceholder",
                  )}
                </dd>
              </div>
            </dl>

            <h4>{t("about.responsibilities")}</h4>
            {internship.responsibilities.length > 0 ? (
              <ul>
                {internship.responsibilities.map(
                  (responsibility, itemIndex) => (
                    <li key={`${responsibility}-${itemIndex}`}>
                      {responsibility}
                    </li>
                  ),
                )}
              </ul>
            ) : (
              <p className="about-section__placeholder">
                [{t("about.responsibilitiesPlaceholder")}]
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
