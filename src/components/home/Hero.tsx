import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Download, Mail } from "lucide-react";
import { profile } from "../../data/portfolio";
import { SiGithub } from "react-icons/si";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero__landscape" aria-hidden="true">
        <img src="/hero-landscape.png" alt="Hero Section Banner" />
      </div>

      <div className="container home-hero__inner">
        <div className="home-hero__portrait" aria-hidden="true">
          <img src="/avatar.png" alt="My Avatar" />
        </div>

        <div className="home-hero__copy">
          <h1 id="home-hero-title">{t("home.title")}</h1>
          <span className="home-hero__accent" aria-hidden="true" />
          <p className="home-hero__intro">{t("home.intro")}</p>

          <div className="home-hero__actions">
            <Link
              className="home-hero__button home-hero__button--primary"
              to="/contact"
            >
              {t("home.contactCta")}
            </Link>
            <Link
              className="home-hero__button home-hero__button--secondary"
              to="/projects"
            >
              {t("home.projectsCta")}
            </Link>
          </div>

          <div className="home-hero__links" aria-label="Profile and CV links">
            {profile.email && (
              <a href={`mailto:${profile.email}`}>
                <Mail size={18} aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
            )}

            {profile.githubUrl && (
              <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                <SiGithub size={18} aria-hidden="true" />
                <span>{t("home.github")}</span>
              </a>
            )}

            {profile.finnishCvUrl && (
              <a href={profile.finnishCvUrl} download>
                <Download size={18} aria-hidden="true" />
                <span>{t("contact.cvFinnish")}</span>
              </a>
            )}

            {profile.englishCvUrl && (
              <a href={profile.englishCvUrl} download>
                <Download size={18} aria-hidden="true" />
                <span>{t("contact.cvEnglish")}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
