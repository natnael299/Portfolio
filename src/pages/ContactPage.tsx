import { useTranslation } from "react-i18next";
import { profile } from "../data/portfolio";
import "../css/ContactPage.css";

export default function ContactPage() {
  const { t, i18n } = useTranslation();

  const language = i18n.resolvedLanguage?.split("-")[0] ?? "fi";
  const isFinnishCv = language === "fi";

  const selectedCvUrl = isFinnishCv
    ? profile.finnishCvUrl
    : profile.englishCvUrl;

  const selectedCvLabel = isFinnishCv
    ? t("contact.cvFinnish")
    : t("contact.cvEnglish");

  const contactMethods = [
    {
      label: t("contact.email"),
      value: profile.email,
      href: profile.email ? `mailto:${profile.email}` : "",
      placeholder: t("contact.emailPlaceholder"),
    },
    {
      label: t("contact.phone"),
      value: profile.phone,
      href: profile.phone ? `tel:${profile.phone.replace(/[^\d+]/g, "")}` : "",
      placeholder: t("contact.phonePlaceholder"),
    },
    {
      label: t("contact.github"),
      value: profile.githubUrl,
      href: profile.githubUrl,
      placeholder: t("contact.githubPlaceholder"),
      external: true,
    },
    {
      label: t("contact.linkedin"),
      value: profile.linkedInUrl,
      href: profile.linkedInUrl,
      placeholder: t("contact.linkedinPlaceholder"),
      external: true,
    },
  ];

  return (
    <div className="contact-page">
      <div className="container">
        <header className="contact-page__header">
          <p className="contact-page__eyebrow">{t("contact.eyebrow")}</p>
          <h1>{t("contact.title")}</h1>
          <p>{t("contact.intro")}</p>
        </header>

        <div className="contact-page__grid">
          <section
            className="contact-page__card"
            aria-labelledby="contact-methods-title"
          >
            <h2 id="contact-methods-title">{t("contact.title")}</h2>

            <ul className="contact-page__methods">
              {contactMethods.map((method) => (
                <li key={method.label}>
                  <span className="contact-page__label">{method.label}</span>

                  {method.value && method.href ? (
                    <a
                      href={method.href}
                      target={method.external ? "_blank" : undefined}
                      rel={method.external ? "noreferrer" : undefined}
                    >
                      {method.value}
                    </a>
                  ) : (
                    <span className="contact-page__placeholder">
                      {method.placeholder}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section
            className="contact-page__card contact-page__cv"
            aria-labelledby="contact-cv-title"
          >
            <p className="contact-page__eyebrow">{t("contact.cv")}</p>
            <h2 id="contact-cv-title">{t("contact.cv")}</h2>

            <ul className="contact-page__cv-list">
              <li>
                <span>{selectedCvLabel}</span>

                {selectedCvUrl ? (
                  <a
                    href={selectedCvUrl}
                    download={
                      isFinnishCv
                        ? "Natnael_Beyene_IT_CV_FI.pdf"
                        : "Natnael_Beyene_IT_CV_EN.pdf"
                    }
                  >
                    {t("contact.downloadCv")}
                  </a>
                ) : (
                  <span className="contact-page__placeholder">
                    {t("contact.cvPlaceholder")}
                  </span>
                )}
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
