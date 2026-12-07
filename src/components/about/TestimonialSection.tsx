import { useTranslation } from "react-i18next";
import { profile } from "../../data/portfolio";
import "../../css/Testimony.css";

export default function TestimonialSection() {
  const { t } = useTranslation();
  const name = profile.recommenderName || t("about.recommenderNamePlaceholder");
  const role = profile.recommenderRole || t("about.recommenderRolePlaceholder");

  return (
    <section
      className="testimonial-section"
      aria-labelledby="testimonial-section-title"
    >
      <div className="testimonial-section__photo-wrap">
        <img
          className="testimonial-section__photo"
          src={
            profile.recommenderPhoto || "/images/testimonial-placeholder.png"
          }
          alt={`${name} — ${role}`}
        />
      </div>

      <div className="testimonial-section__content">
        <p className="testimonial-section__eyebrow">
          {t("about.recommendation")}
        </p>

        <h2 id="testimonial-section-title">{t("about.recommendation")}</h2>
        <blockquote>{profile.recommendation}</blockquote>

        <div className="testimonial-section__attribution">
          <strong>{name}</strong>
          <span>{role}</span>
        </div>
      </div>
    </section>
  );
}
