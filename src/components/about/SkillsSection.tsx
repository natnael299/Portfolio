import { useTranslation } from "react-i18next";
import { skills } from "../../data/portfolio";

export default function SkillsSection() {
  const { t } = useTranslation();

  return (
    <section
      className="about-section about-section--skills"
      aria-labelledby="about-skills-title"
    >
      <div>
        <p className="about-section__eyebrow">{t("about.skills")}</p>
        <h2 id="about-skills-title">{t("about.skills")}</h2>
      </div>

      <ul className="about-section__skills-list">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}
