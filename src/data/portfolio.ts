import i18n, { resources } from "../i18n";

export type Language = "fi" | "en" | "sv";

export type Project = {
  id: string;
  title: string;
  description: string;
  image?: string;
  technologies: string[];
  sourceUrl?: string;
  liveUrl?: string;
  demoAccess?: { email: string; password: string };
};

export type Internship = {
  title: string;
  organization: string;
  period: string;
  responsibilities: string[];
};

export type Certificate = {
  name: string;
  issuer: string;
  date: string;
  url?: string;
};

export const skillGroups = {
  frontend: [
    "React",
    "TypeScript",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "shadcn/ui",
  ],
  backend: ["Node.js", "Express", "PHP"],
  databases: ["MySQL", "CouchDB"],
  tools: ["Git", "GitHub", "Vercel", "Render", "Railway", "phpMyAdmin"],
} as const;

export const skills = [
  ...skillGroups.frontend,
  ...skillGroups.backend,
  ...skillGroups.databases,
  ...skillGroups.tools,
] as const;

export const assets = {
  keijuWebsite: "/keiju_website.png",
  library: "/library.png",
  keijuCare: "/keiju_club.png",
  finnishCv: "/cv/Natnael_Beyene_IT_CV_FI.pdf",
  englishCv: "/cv/Natnael_Beyene_IT_CV_EN.pdf",
};

const contactDetails = {
  fullName: "Natnael Beyene",
  email: "natnael.beyene19@gmail.com",
  phone: "+358452637255",
  githubUrl: "https://github.com/natnael299",
  linkedInUrl: "https://www.linkedin.com/in/natnael-beyene-b253413a4",
  instaURL: "https://www.instagram.com/na7nael2121?evlk=bDEwbnN1NXliMHA3",
  finnishCvUrl: assets.finnishCv,
  englishCvUrl: assets.englishCv,
  school: "Turun ammatti-instituutti",
  recommenderName: "Kari Backmän",
  recommenderEmail: "kari.backman@benete.com",
  recommenderPhoto: "./kari.png",
};

const libraryDemoAccess: Project["demoAccess"] = undefined;

export function normalizeLanguage(language?: string): Language {
  const base = language?.toLowerCase().split(/[-_]/)[0];
  return base === "en" || base === "sv" ? base : "fi";
}

export function getPortfolioContent(
  language: string = i18n.resolvedLanguage ?? i18n.language ?? "fi",
) {
  const locale = normalizeLanguage(language);
  const messages = resources[locale].translation;
  const text = messages.portfolio;

  const profile = {
    ...contactDetails,
    role: text.profile.role,
    location: text.profile.location,
    bio: messages.about.intro,
    studyPeriod: text.profile.studyPeriod,
    studyStatus: messages.about.inProgress,
    expectedGraduation: text.profile.expectedGraduation,
    availability: text.profile.availability,
    startDate: text.profile.availability,
    workingHours: text.profile.availability,
    workAuthorization: text.profile.workAuthorization,
    freelance: text.profile.freelance,
    recommenderRole: text.profile.recommenderRole,
    recommendation: text.profile.recommendation,
    recommendationTranslationNote: messages.about.recommendationTranslationNote,
    languages: [
      {
        code: "fi",
        name: text.languages.finnish,
        level: text.languages.fluent,
      },
      {
        code: "en",
        name: text.languages.english,
        level: text.languages.excellent,
      },
      {
        code: "am",
        name: text.languages.amharic,
        level: text.languages.native,
      },
    ],
  };

  const projects: Project[] = [
    {
      id: "keiju-website",
      ...text.projects.keijuWebsite,
      technologies: ["React", "TypeScript"],
      image: assets.keijuWebsite,
      liveUrl: "https://keiju.club",
    },
    {
      id: "library",
      ...text.projects.library,
      technologies: ["React", "TypeScript", "Node.js", "Express", "MySQL"],
      image: assets.library,
      sourceUrl: "https://github.com/natnael299/library",
      liveUrl: "https://library-xi-jet.vercel.app",
      ...(libraryDemoAccess ? { demoAccess: libraryDemoAccess } : {}),
    },
    {
      id: "keiju-care",
      ...text.projects.keijuCare,
      technologies: ["React", "TypeScript", "Express", "CouchDB"],
      image: assets.keijuCare,
    },
  ];

  const internships: Internship[] = [
    {
      title: text.internship.title,
      organization: "Benete",
      period: text.internship.period,
      responsibilities: [...text.internship.responsibilities],
    },
  ];

  const certificates: Certificate[] = [
    {
      name: text.certificate.name,
      issuer: contactDetails.school,
      date: text.certificate.date,
    },
  ];

  return {
    language: locale,
    profile,
    projects,
    internships,
    certificates,
    skills,
    skillGroups,
  };
}
export const { profile, projects, internships, certificates } =
  getPortfolioContent("fi");
