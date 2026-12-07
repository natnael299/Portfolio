export const skills = [
  "React",
  "TypeScript",
  "Express",
  "MySQL",
  "PHP",
] as const;

export type Project = {
  title: string;
  description: string;
  image?: string;
  technologies: string[];
  sourceUrl?: string;
  liveUrl?: string;
  demoAccess?: {
    email: string;
    password: string;
  };
};

export const profile = {
  fullName: "Natnael Beyene",
  email: "natnael.beyene19@gmail.com",
  phone: "+351452637255",
  githubUrl: "https://github.com/natnael299",
  linkedInUrl: "https://www.linkedin.com/in/natnael-beyene-b253413a4",
  finnishCvUrl: "/cv/Natnael_Beyene_IT_CV_FI.pdf",
  englishCvUrl: "/cv/Natnael_Beyene_IT_CV_EN.pdf",
  instaURL: "https://www.instagram.com/na7nael2121?evlk=bDEwbnN1NXliMHA3",
  recommenderName: "Kari Backmän",
  recommenderRole: "Benete oy - CEO",
  recommendation: "The kid is good man.",
  recommenderPhoto: "/kari.png",
};

export const projects: Project[] = [
  {
    title: "Dummy project Name 1",
    description:
      "Write one or two sentences explaining what your project does.",
    technologies: ["Add", "the", "technologies", "used"],
    image: "/hero-landscape.png",
    sourceUrl: "/hero-landscape.png",
    liveUrl: "https://your-live-project.example",
    demoAccess: {
      email: "kevin_land@123.com",
      password: "password123",
    },
  },
  {
    title: "Dummy project Name 2",
    description:
      "Write one or two sentences explaining what your project does.",
    technologies: ["Add", "the", "technologies", "used"],
    image: "/avatar.png",
    sourceUrl: "/hero-landscape.png",
    liveUrl: "https://your-live-project.example",
    demoAccess: {
      email: "kevin_land@123.com",
      password: "password123",
    },
  },
];

//internships
export type Internship = {
  title: string;
  organization: string;
  period: string;
  responsibilities: string[];
};

export const internships: Internship[] = [
  {
    title: "ICT internship — replace with your actual title",
    organization: "[Add organization]",
    period: "[Add period]",
    responsibilities: ["[Add a real responsibility]"],
  },
];

//Certificates
export type Certificate = {
  name: string;
  issuer: string;
  date: string;
  url?: string;
};

export const certificates: Certificate[] = [
  {
    name: "[Add certificate name]",
    issuer: "[Add issuing organization]",
    date: "[Add date]",
    // Add url only if you have a shareable certificate link.
  },
];
