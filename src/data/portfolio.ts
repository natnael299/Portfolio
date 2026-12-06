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
};

// Add your real projects here when ready.
export const projects: Project[] = [];

export const profile = {
  fullName: "",
  email: "",
  githubUrl: "",
  linkedInUrl: "",
  finnishCvUrl: "",
  englishCvUrl: "",
  recommenderName: "",
  recommenderRole: "",
  recommendation: "",
  recommenderPhoto: "",
};
