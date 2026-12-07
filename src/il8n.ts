import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  fi: {
    translation: {
      nav: {
        home: "Etusivu",
        projects: "Projektit",
        about: "Minusta",
        contact: "Yhteys",
        language: "Kieli",
      },
      home: {
        title: "Ohjelmistokehittäjä",
        intro:
          "Toteutan verkkoprojekteja Reactilla, TypeScriptillä, Expressillä, MySQL:llä ja PHP:llä.",
        contactCta: "Ota yhteyttä",
        projectsCta: "Tutustu projekteihin",
        projectsSectionTitle: "Projects",
        projectsSectionIntro: "A selection of my personal and study projects.",
        projectsSectionEmpty:
          "Projects will appear here when their details and links are ready.",
        allProjectsCta: "View all projects",
        openProjectLink: "Open project",
        sourceCodeLink: "Source code",
        demoAccessTitle: "Demotunnukset",
        demoAccessNote:
          "Nämä tunnukset ovat julkisia ja tarkoitettu vain demotiliä varten.",
        demoEmail: "Sähköposti",
        demoPassword: "Salasana",
      },
    },
  },
  en: {
    translation: {
      nav: {
        home: "Home",
        projects: "Projects",
        about: "About",
        contact: "Contact",
        language: "Language",
      },
      home: {
        title: "Software developer",
        intro:
          "I build web projects with React, TypeScript, Express, MySQL and PHP.",
        contactCta: "Get in touch",
        projectsCta: "Explore projects",
        projectsSectionTitle: "Projektit",
        projectsSectionIntro:
          "Valikoima omia ja opintoihin liittyviä projektejani.",
        projectsSectionEmpty:
          "Projektit näkyvät tässä, kun niiden tiedot ja linkit ovat valmiina.",
        allProjectsCta: "Katso kaikki projektit",
        openProjectLink: "Avaa projekti",
        sourceCodeLink: "Lähdekoodi",
        demoAccessTitle: "Demo access",
        demoAccessNote:
          "These credentials are public and intended for a demo account only.",
        demoEmail: "Email",
        demoPassword: "Password",
      },
    },
  },
  sv: {
    translation: {
      nav: {
        home: "Hem",
        projects: "Projekt",
        about: "Om mig",
        contact: "Kontakt",
        language: "Språk",
      },
      home: {
        title: "Programvaruutvecklare",
        intro:
          "Jag bygger webbprojekt med React, TypeScript, Express, MySQL och PHP.",
        contactCta: "Kontakta mig",
        projectsCta: "Se projekt",
        projectsSectionTitle: "Projekt",
        projectsSectionIntro:
          "Ett urval av mina egna projekt och studieprojekt.",
        projectsSectionEmpty:
          "Projekt visas här när information och länkar är klara.",
        allProjectsCta: "Visa alla projekt",
        openProjectLink: "Öppna projekt",
        sourceCodeLink: "Källkod",
        demoAccessTitle: "Demoinloggning",
        demoAccessNote:
          "Dessa uppgifter är offentliga och ska endast användas för ett demokonto.",
        demoEmail: "E-post",
        demoPassword: "Lösenord",
      },
    },
  },
};

void i18n.use(initReactI18next).init({
  resources,
  lng: "fi",
  fallbackLng: "fi",
  supportedLngs: ["fi", "en", "sv"],
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
