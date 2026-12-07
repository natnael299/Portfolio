import { useTranslation } from "react-i18next";
import { certificates } from "../../data/portfolio";

export default function QualificationsSection() {
  const { t } = useTranslation();

  const placeholder = (value: string, key: string) =>
    value.trim() || `[${t(key)}]`;

  return (
    <section
      className="about-section about-section--qualifications"
      aria-labelledby="about-qualifications-title"
    >
      <div className="about-section__education">
        <p className="about-section__eyebrow">{t("about.education")}</p>
        <h2 id="about-qualifications-title">{t("about.qualification")}</h2>
        <p>{t("about.graduation")}</p>
      </div>

      <div className="about-section__certificates">
        <h3>{t("about.certificates")}</h3>

        {certificates.length > 0 ? (
          <ul className="about-section__certificate-list">
            {certificates.map((certificate, index) => (
              <li key={`${certificate.name}-${index}`}>
                <h4>
                  {certificate.name ||
                    `[${t("about.certificateNamePlaceholder")}]`}
                </h4>
                <p>
                  {t("about.certificateIssuer")}:{" "}
                  {placeholder(
                    certificate.issuer,
                    "about.certificateIssuerPlaceholder",
                  )}
                </p>
                <p>
                  {t("about.certificateDate")}:{" "}
                  {placeholder(
                    certificate.date,
                    "about.certificateDatePlaceholder",
                  )}
                </p>
                {certificate.url && (
                  <a href={certificate.url} target="_blank" rel="noreferrer">
                    {t("about.certificateLink")}
                  </a>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="about-section__placeholder">
            {t("about.certificatesEmpty")}
          </p>
        )}
      </div>
    </section>
  );
}
