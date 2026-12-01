export interface NavSection {
  id: string;
  label: string;
  shortLabel: string;
  roman: string;
}

export interface ExperienceBullet {
  title: string;
  detail: string;
}

export interface ExperienceItem {
  organization: string;
  subtitle?: string;
  location: string;
  role: string;
  period: string;
  highlights: ExperienceBullet[];
}

export const NAV_SECTIONS: readonly NavSection[] = [
  { id: "about", label: "About Me", shortLabel: "About Me", roman: "I" },
  { id: "work-experience", label: "Work Experience", shortLabel: "Work", roman: "II" },
  { id: "organization-experience", label: "Organization Experience", shortLabel: "Organization", roman: "III" },
  { id: "skills", label: "Skills", shortLabel: "Skills", roman: "IV" },
  { id: "achievements", label: "Achievement & Certification", shortLabel: "Achievements", roman: "V" },
] as const;

export const PROFILE = {
  firstName: "Dimas",
  lastName: "Herdiansyah",
  fullName: "Dimas Herdiansyah",
  heroRole: "Fullstack Developer",
  specialty: "Frontend Developer | Web Architecture & Headless CMS Specialist",
  location: "Depok, IDN",
  phone: "+62 895-2870-1002",
  email: "thatdimasherdiansyah@gmail.com",
  linkedinHandle: "dimasherdiansyah",
  linkedinUrl: "https://www.linkedin.com/in/dimasherdiansyah/",
  githubHandle: "dimasherdian",
  githubUrl: "https://github.com/dimasherdian",
  edition: "v. I",
  summary:
    "Dimas is a Computer Science undergraduate with ± 1 year of hands-on experience in Software Engineering and Web Development, specializing in Front-End Architecture, Headless CMS Integration, Modern JavaScript Ecosystems, and Fault-Tolerant Web Applications. Excels in system abstraction, type-safe development, first principles thinking, and cross-functional leadership, and has consistently delivered measurable impact across institutional and product-based platforms, including reducing content-update engineering intervention by ± 80%. Passionate about front-end engineering, game development, and digital art.",
} as const;

export const EDUCATION = {
  institution: "Cakrawala University",
  location: "Jakarta, Indonesia",
  period: "Sep 2024 – Sep 2028 (Expected)",
  degree: "Bachelor of Computer Science",
  gpa: "Cumulative GPA: 3.81/4.00",
  note: "Maintained top academic standing (3.81/4.00 GPA) with specialization in Scalable Front-End Architecture, Web Engineering, and Database Systems.",
} as const;

export const WORK_EXPERIENCES: readonly ExperienceItem[] = [
  {
    organization: "DIBIMBING",
    location: "Depok, Indonesia",
    role: "Frontend Developer Intern",
    period: "Nov 2025 – Mar 2026",
    highlights: [
      {
        title: "Web Architecture",
        detail:
          "Architected a hybrid rendering solution (Island Architecture) for the Cakrawala University institutional website, involving 2 distinct rendering layers (SEO-optimized Server-Side Rendering and selective client-side hydration) across desktop and mobile viewports. Utilized Astro.js and React.js to isolate interactive JavaScript execution to essential UI islands and optimize page load performance.",
      },
      {
        title: "CMS & API Integration",
        detail:
          "Migrated the institutional platform from a rigid static codebase to a scalable database-driven architecture, involving 100% of dynamic website content modules and GraphQL queries. Utilized Strapi Headless CMS and strict TypeScript interfaces to achieve 100% end-to-end type safety, eliminate runtime schema mismatches, and reduce engineering intervention time for content updates by ± 80%.",
      },
      {
        title: "System Reliability",
        detail:
          "Engineered automated client-side fallback mechanisms and graceful degradation protocols, involving 100% of API-dependent UI components across the production platform. Utilized defensive programming principles to maintain continuous UI availability and achieve 0 application crashes during unexpected API downtimes.",
      },
    ],
  },
] as const;

export const ORGANIZATION_EXPERIENCES: readonly ExperienceItem[] = [
  {
    organization: "PILAH PRAKTIS",
    subtitle: "Waste Management Platform Project",
    location: "Jakarta, Indonesia",
    role: "Team Leader & Front-End Developer",
    period: "Apr 2025 – Jul 2025",
    highlights: [
      {
        title: "Project Leadership",
        detail:
          "Spearheaded the end-to-end software development lifecycle (SDLC) of a waste management web platform connecting households with local waste banks, involving a cross-functional team of 3 engineering students over a 4-month delivery timeline. Utilized structured task delegation and code reviews to achieve 100% on-time completion of all project milestones.",
      },
      {
        title: "UI/UX Engineering",
        detail:
          "Engineered a complete responsive user interface from scratch, involving 3 core user-facing workflows across mobile and desktop viewports. Utilized Figma, React.js, and Tailwind CSS to deliver 100% cross-device visual consistency and interactive responsiveness.",
      },
      {
        title: "Core Feature Development",
        detail:
          "Delivered 3 core client-side business modules, involving user registration, dynamic pickup scheduling, and real-time order status tracking. Utilized centralized state management and RESTful API integration to automate 100% of manual household waste-pickup coordination workflows.",
      },
    ],
  },
] as const;

export const SKILLS = {
  soft: [
    "Leadership",
    "Problem-Solving",
    "Analytical Thinking",
    "First Principles Thinking",
    "Cross-Functional Collaboration",
    "Adaptability",
    "Communication",
    "Planning & Organizing",
  ],
  hard: [
    "JavaScript",
    "TypeScript",
    "Python",
    "HTML5/CSS3",
    "React.js",
    "Astro.js",
    "Next.js",
    "React Native",
    "Tailwind CSS",
    "GraphQL",
    "REST APIs",
    "Strapi (Headless CMS)",
  ],
  tools: [
    "Git",
    "GitHub",
    "Docker",
    "Figma",
    "PostgreSQL",
    "MongoDB",
    "Vite",
  ],
} as const;

export const ACHIEVEMENTS_AND_CERTIFICATIONS = [
  {
    category: "Achievement",
    title: "Academic Excellence Recognition",
    detail: "3.81/4.00 Cumulative GPA in Computer Science, Cakrawala University",
    period: "2024 – 2026",
  },
  {
    category: "Training & Certification",
    title: "Frontend Developer Internship Program",
    detail: "Dibimbing",
    period: "2025 – 2026",
  },
] as const;

