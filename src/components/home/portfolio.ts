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
