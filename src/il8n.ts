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
        projectsSectionTitle: "Projektit",
        projectsSectionIntro:
          "Valikoima omia ja opintoihin liittyviä projektejani.",
        projectsSectionEmpty:
          "Projektit näkyvät tässä, kun niiden tiedot ja linkit ovat valmiina.",
        projectImageMissing: "Projektin kuvakaappaus lisätään tähän.",
        allProjectsCta: "Katso kaikki projektit",
        openProjectLink: "Avaa projekti",
        sourceCodeLink: "Lähdekoodi",
        github: "GitHub-profiili",
      },
      projects: {
        pageIntro:
          "Projektini ja niihin liittyvät kuvaukset, teknologiat ja linkit.",
        imagePlaceholder: "Lisää projektin kuvakaappaus",
        demoAccessTitle: "Demotunnukset",
        demoAccessNote:
          "Nämä tunnukset ovat julkisia ja tarkoitettu vain demotiliä varten.",
        demoEmail: "Sähköposti",
        demoPassword: "Salasana",
      },
      about: {
        eyebrow: "Profiili",
        title: "Minusta",
        intro: "Koulutukseni, kokemukseni ja käyttämäni teknologiat.",
        education: "Koulutus",
        qualification:
          "Ammatillinen tieto- ja viestintätekniikan ohjelmistokehittäjän tutkinto",
        graduation: "Arvioitu valmistuminen: toukokuu 2027",
        experience: "Kokemus",
        coding: "Noin kaksi vuotta kokemusta koodaamisesta",
        internship: "Suoritettu ICT-alan harjoittelu",
        projects: "Omat projektit",
        projectsText:
          "Olen toteuttanut omia projekteja. Niiden tiedot lisätään, kun projektitiedot ovat valmiina.",
        skills: "Teknologiat",
        recommendation: "Suositus",
        recommendationEmpty:
          "Suositus ja suosittelijan kuva lisätään, kun ne ovat saatavilla.",
        employerLabel: "Työnantaja tai organisaatio",
        employerPlaceholder: "[Lisää työnantaja tai organisaatio]",
        internshipPeriodLabel: "Harjoittelun ajankohta",
        internshipPeriodPlaceholder: "[Lisää ajankohta]",
        responsibilitiesLabel: "Tehtävät",
        responsibilitiesPlaceholder: "[Lisää harjoittelun tehtävät]",
      },
      contact: {
        eyebrow: "Ota yhteyttä",
        title: "Yhteystiedot",
        intro: "Yhteystiedot ja ammatilliset linkit lisätään tänne.",
        email: "Sähköposti",
        github: "GitHub",
        linkedin: "LinkedIn",
        recommendation: "Suositus",
        recommendationEmpty:
          "Tähän lisätään oikea suositus ja suosittelijan kuva.",
        cv: "Ladattavat CV:t",
        cvFinnish: "Suomenkielinen CV",
        cvEnglish: "Englanninkielinen CV",
        phone: "Puhelin",
        emailPlaceholder: "Lisää sähköpostiosoite",
        phonePlaceholder: "Lisää puhelinnumero",
        githubPlaceholder: "Lisää GitHub-profiilin URL",
        linkedinPlaceholder: "Lisää LinkedIn-profiilin URL",
        cvPlaceholder: "Lisää CV-tiedoston polku",
        downloadCv: "Lataa CV",
        formTitle: "Lähetä minulle viesti",
        nameLabel: "Nimesi",
        namePlaceholder: "Kirjoita nimesi",
        contactEmailPlaceholder: "sinä@esimerkki.fi",
        messageLabel: "Viesti",
        messagePlaceholder: "Miten voin auttaa?",
        sendMessage: "Lähetä viesti",
        sendingMessage: "Lähetetään…",
        sendSuccess: "Kiitos! Viestisi on lähetetty.",
        sendError:
          "Viestin lähettäminen epäonnistui. Yritä uudelleen tai lähetä sähköpostia suoraan.",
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
        projectsSectionTitle: "Projects",
        projectsSectionIntro: "A selection of my personal and study projects.",
        projectsSectionEmpty:
          "Projects will appear here when their details and links are ready.",
        projectImageMissing: "Project screenshot will appear here.",
        allProjectsCta: "View all projects",
        openProjectLink: "Open project",
        sourceCodeLink: "Source code",
        github: "GitHub profile",
      },
      projects: {
        pageIntro: "My projects, with descriptions, technologies and links.",
        imagePlaceholder: "Add a project screenshot",
        demoAccessTitle: "Demo access",
        demoAccessNote:
          "These credentials are public and intended for a demo account only.",
        demoEmail: "Email",
        demoPassword: "Password",
      },
      about: {
        eyebrow: "Profile",
        title: "About",
        intro: "My education, experience and the technologies I have used.",
        education: "Education",
        qualification: "Vocational ICT/software developer qualification",
        graduation: "Expected graduation: May 2027",
        experience: "Experience",
        coding: "About two years of coding experience",
        internship: "Completed an ICT internship",
        projects: "Personal projects",
        projectsText:
          "I have completed personal projects. Details will be added when the project information is ready.",
        skills: "Technologies",
        recommendation: "Recommendation",
        recommendationEmpty:
          "A recommendation and photo will be added when provided.",
        employerLabel: "Employer or organization",
        employerPlaceholder: "[Add employer or organization]",
        internshipPeriodLabel: "Internship period",
        internshipPeriodPlaceholder: "[Add period]",
        responsibilitiesLabel: "Responsibilities",
        responsibilitiesPlaceholder: "[Add internship responsibilities]",
      },
      contact: {
        eyebrow: "Say hello",
        title: "Contact",
        intro: "Contact details and professional links will be added here.",
        email: "Email",
        github: "GitHub",
        linkedin: "LinkedIn",
        recommendation: "Recommendation",
        recommendationEmpty:
          "This space is ready for a real recommendation and the recommender’s photo.",
        cv: "CV downloads",
        cvFinnish: "Finnish CV",
        cvEnglish: "English CV",
        phone: "Phone",
        emailPlaceholder: "Add email address",
        phonePlaceholder: "Add phone number",
        githubPlaceholder: "Add GitHub profile URL",
        linkedinPlaceholder: "Add LinkedIn profile URL",
        cvPlaceholder: "Add CV file path",
        downloadCv: "Download CV",
        formTitle: "Send me a message",
        nameLabel: "Your name",
        namePlaceholder: "Enter your name",
        contactEmailPlaceholder: "you@example.com",
        messageLabel: "Message",
        messagePlaceholder: "How can I help?",
        sendMessage: "Send message",
        sendingMessage: "Sending…",
        sendSuccess: "Thanks! Your message has been sent.",
        sendError:
          "Your message could not be sent. Please try again or email me directly.",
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
        projectImageMissing: "En skärmbild av projektet visas här.",
        allProjectsCta: "Visa alla projekt",
        openProjectLink: "Öppna projekt",
        sourceCodeLink: "Källkod",
        github: "GitHub-profil",
      },
      projects: {
        pageIntro: "Mina projekt med beskrivningar, tekniker och länkar.",
        imagePlaceholder: "Lägg till en skärmbild av projektet",
        demoAccessTitle: "Demoinloggning",
        demoAccessNote:
          "Dessa uppgifter är offentliga och ska endast användas för ett demokonto.",
        demoEmail: "E-post",
        demoPassword: "Lösenord",
      },
      about: {
        eyebrow: "Profil",
        title: "Om mig",
        intro: "Min utbildning, erfarenhet och tekniker jag har använt.",
        education: "Utbildning",
        qualification:
          "Yrkesinriktad ICT-utbildning inom programvaruutveckling",
        graduation: "Förväntad examen: maj 2027",
        experience: "Erfarenhet",
        coding: "Ungefär två års erfarenhet av programmering",
        internship: "Genomförd ICT-praktik",
        projects: "Egna projekt",
        projectsText:
          "Jag har genomfört egna projekt. Information läggs till när projektuppgifterna är klara.",
        skills: "Tekniker",
        recommendation: "Rekommendation",
        recommendationEmpty:
          "En rekommendation och ett foto läggs till när de finns tillgängliga.",
        employerLabel: "Arbetsgivare eller organisation",
        employerPlaceholder: "[Lägg till arbetsgivare eller organisation]",
        internshipPeriodLabel: "Praktikperiod",
        internshipPeriodPlaceholder: "[Lägg till period]",
        responsibilitiesLabel: "Arbetsuppgifter",
        responsibilitiesPlaceholder: "[Lägg till praktikuppgifter]",
      },
      contact: {
        eyebrow: "Hör av dig",
        title: "Kontakt",
        intro: "Kontaktuppgifter och professionella länkar läggs till här.",
        email: "E-post",
        github: "GitHub",
        linkedin: "LinkedIn",
        recommendation: "Rekommendation",
        recommendationEmpty:
          "Här finns plats för en riktig rekommendation och rekommendationsgivarens foto.",
        cv: "CV att ladda ner",
        cvFinnish: "CV på finska",
        cvEnglish: "CV på engelska",
        phone: "Telefon",
        emailPlaceholder: "Lägg till e-postadress",
        phonePlaceholder: "Lägg till telefonnummer",
        githubPlaceholder: "Lägg till GitHub-profilens URL",
        linkedinPlaceholder: "Lägg till LinkedIn-profilens URL",
        cvPlaceholder: "Lägg till CV-filens sökväg",
        downloadCv: "Ladda ner CV",
        formTitle: "Skicka ett meddelande",
        nameLabel: "Ditt namn",
        namePlaceholder: "Skriv ditt namn",
        contactEmailPlaceholder: "du@exempel.se",
        messageLabel: "Meddelande",
        messagePlaceholder: "Hur kan jag hjälpa dig?",
        sendMessage: "Skicka meddelande",
        sendingMessage: "Skickar…",
        sendSuccess: "Tack! Ditt meddelande har skickats.",
        sendError:
          "Det gick inte att skicka meddelandet. Försök igen eller mejla mig direkt.",
      },
    },
  },
} as const;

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
