import { useTranslation } from "react-i18next";

import "../css/ContactPage.css";
import ContactForm from "../components/contact/ContactForm";
import MyInfo from "../components/contact/MyInfo";
export default function ContactPage() {
  const { t } = useTranslation();

  return (
    <div className="contact-page">
      <div className="container">
        <header className="contact-page__header">
          <p className="contact-page__eyebrow">{t("contact.eyebrow")}</p>
          <h1>{t("contact.title")}</h1>
          <p>{t("contact.intro")}</p>
        </header>
        <MyInfo />
        <ContactForm />
      </div>
    </div>
  );
}
