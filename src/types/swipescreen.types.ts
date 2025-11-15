// src/types/swipescreen.types.ts

// Project Card Types

export interface ClientDetails {
  name: string;
  category: string;
  reviewCount: number;
  rating: number;
  location: string;
  whywork: string[];
}

export interface ProjectDetails {
  description: string;
  perks: string[];
  deliverables: string[];
}

export interface ProjectCardSchema {
  id: string;
  applicants: number;
  date_posted: Date;
  title: string;
  price: number;
  duration: string;
  topics: string[];
  details: ProjectDetails;
  client: ClientDetails;
}


// Student Card Types

export interface StudentCardSchema {
  id: string;
  name: string;
  primarySkill: string;
  rating: number;
  socials: SocialLink[];
  qualification: string;
  skills: string[];
  description: string;
  projects: StudentProject[];
  experience: StudentExperience[];
  awards: string[];
}

export interface SocialLink {
  brandName: string;
  link: string;
}

export interface StudentProject {
  title: string;
  topics: string[];
  description: string;
}

export interface StudentExperience {
  title: string;
  skills: string[];
  description: string;
}

export const projectCardsExample: ProjectCardSchema[] = [
  {
    id: "123456",
    applicants: 10,
    date_posted: new Date("2025-07-06"), // "Posted 1d ago"
    title: "develop fitness mobile app",
    price: 15000,
    duration: "4 week",
    topics: ["React Native", "Firebase", "UI/UX"],
    details: {
      description:
        "We’re a startup building a next gen fitness app and need a developer to create an MVP. The app will include basic user authentication, workout tracking, and a sleek UI.",
      perks: [
        "Recommendation letter upon completion",
        "Opportunities for repeat gigs",
      ],
      deliverables: [
        "authentication",
        "user tracking",
        "workout interface",
        "backend development",
        "basic UI",
      ],
    },
    client: {
      name: "fitgen startup",
      category: "Personal Health",
      reviewCount: 5000,
      rating: 4.9,
      location: "Bangalore, India",
      whywork: [
        "Clear vision and detailed project requirements",
        "Open to collaborative input and innovative solutions",
        "Startup culture—fast-paced, supportive, and flexible",
      ],
    },
  },
];

export const studentCardsExample: StudentCardSchema[] = [
  {
    id: "1",
    name: "Ahaan",
    rating: 4.5,
    primarySkill: "Web Developer",
    socials: [
      {
        brandName: "LinkedIn",
        link: "https://linkedin.com/in/ahaan",
      },
      {
        brandName: "Github",
        link: "https://github.com/ahaan",
      },
    ],
    qualification: "CSE, IIIT Hyderabad",
    skills: ["JavaScript", "React", "Node.js", "API Integration"],
    description:
      "Hi, I'm Ahaan! I'm a full-stack developer specializing in crafting modern, responsive websites. Whether it's e-commerce or portfolio sites, I'll ensure it's fast, functional, and visually stunning.",
    projects: [
      {
        title: "Personal Finance Dashboard",
        topics: ["JavaScript", "React", "Node.js"],
        description:
          "Developed a scalable web platform for college clubs to list, manage, and promote campus events. Includes user authentication, RSVP system, and admin dashboard with analytics. Used server side rendering for SEO optimization.",
      },
    ],
    experience: [
      {
        title: "Google, Software Developer",
        skills: ["Redux", "React", "Node.js", "Google Cloud Platform"],
        description:
          "Worked on optimizing internal dashboard tools used by the Ads team, improving frontend performance by 30 percent using React and Redux.",
      },
    ],
    awards: [
      "Winner, Goldman Sachs India Hackathon 2025",
      "Dean’s List, IIIT Hyderabad",
    ],
  },
];