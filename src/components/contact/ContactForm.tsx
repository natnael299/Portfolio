import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

type FormStatus = "success" | "error" | null;

function ContactForm() {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<FormStatus>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setFormStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    formData.append("access_key", "d265d13e-eeaf-4192-9c54-ee4e56b6e11d");
    formData.append("subject", "New portfolio contact message");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result: { success?: boolean } = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("Form submission failed");
      }

      form.reset();
      setFormStatus("success");
    } catch {
      setFormStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      className="contact-page__card contact-page__form-card"
      aria-labelledby="contact-form-title"
    >
      <p className="contact-page__eyebrow">{t("contact.eyebrow")}</p>
      <h2 id="contact-form-title">{t("contact.formTitle")}</h2>

      <form className="contact-page__form" onSubmit={handleSubmit}>
        <div className="contact-page__form-field">
          <label htmlFor="contact-name">{t("contact.nameLabel")}</label>
          <input
            className="contact-page__input"
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder={t("contact.namePlaceholder")}
            required
          />
        </div>

        <div className="contact-page__form-field">
          <label htmlFor="contact-email">{t("contact.email")}</label>
          <input
            className="contact-page__input"
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={t("contact.contactEmailPlaceholder")}
            required
          />
        </div>

        <div className="contact-page__form-field">
          <label htmlFor="contact-message">{t("contact.messageLabel")}</label>
          <textarea
            className="contact-page__textarea"
            id="contact-message"
            name="message"
            rows={6}
            placeholder={t("contact.messagePlaceholder")}
            required
          />
        </div>

        <div className="contact-page__honeypot" aria-hidden="true">
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <button
          className="contact-page__submit"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? t("contact.sendingMessage")
            : t("contact.sendMessage")}
        </button>

        <p
          className={`contact-page__form-status${
            formStatus ? ` is-${formStatus}` : ""
          }`}
          role="status"
          aria-live="polite"
        >
          {formStatus === "success" && t("contact.sendSuccess")}
          {formStatus === "error" && t("contact.sendError")}
        </p>
      </form>
    </section>
  );
}

export default ContactForm;
