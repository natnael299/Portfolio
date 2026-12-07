import { useTranslation } from "react-i18next";
import SkillsSection from "../components/about/SkillsSection";
import QualificationsSection from "../components/about/QualificationsSection";
import InternshipsSection from "../components/about/InternshipsSection";
import "../css/AboutPage.css";
import TestimonialSection from "../components/about/TestimonialSection";

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="about-page">
      <div className="container">
        <header className="about-page__header">
          <p className="about-page__eyebrow">{t("about.eyebrow")}</p>
          <h1>{t("about.title")}</h1>
          <p className="about-page__intro">{t("about.intro")}</p>
        </header>

        <div className="about-page__sections">
          <SkillsSection />
          <QualificationsSection />
          <InternshipsSection />
          <TestimonialSection />
        </div>
      </div>
    </div>
  );
}
