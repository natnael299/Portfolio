import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Download, Mail } from "lucide-react";
import { profile } from "../../data/portfolio";
import { SiGithub } from "react-icons/si";
import { FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  const { t, i18n } = useTranslation();

  const language = i18n.resolvedLanguage?.split("-")[0] ?? "fi";
  const isFinnishCv = language === "fi";

  const selectedCvUrl = isFinnishCv
    ? profile.finnishCvUrl
    : profile.englishCvUrl;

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
            <a href={`mailto:${profile.email}`}>
              <Mail size={18} aria-hidden="true" />
              <span> Email</span>
            </a>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer">
              <SiGithub size={18} aria-hidden="true" />
              <span> Github</span>
            </a>
            <a
              href={selectedCvUrl}
              download={
                isFinnishCv
                  ? "Natnael_Beyene_IT_CV_FI.pdf"
                  : "Natnael_Beyene_IT_CV_EN.pdf"
              }
            >
              <Download aria-hidden="true" />
              <span>CV</span>
            </a>
            <a href={profile.linkedInUrl} target="_blank" rel="noreferrer">
              <FaLinkedin aria-hidden="true" />
              <span>Ln</span>
            </a>

            <a href={profile.instaURL} target="_blank" rel="noreferrer">
              <FaInstagram aria-hidden="true" />
              <span>IG</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
