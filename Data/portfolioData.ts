import { Bug, Code2, Figma, Github, Layers3, Linkedin, Plug, Workflow } from "lucide-react";

export const phone_number = "+923360011676";
export const email = "itsjackabdullah25@gmail.com";

export const github_link = "https://github.com/abdullah12ka4";
export const linkedin_link = "https://www.linkedin.com/in/abdullah-malik-769770309";

export const navigation = [
    { title: "Home", value: "#home" },
    { title: "About", value: "#about" },
    { title: "Experience", value: "#experience" },    
    { title: "Projects", value: "#projects" },  
    { title: "Skills", value: "#skills" },
    { title: "Services", value: "#services" },
    { title: "Contact", value: "#contact" },
  ];

export const skills = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Redux Toolkit",
  "API Integration",
];

export const experiences = [
  {
    company: "SkilTrak",
    role: "Frontend Developer",
    period: "1+ Year",
    location: "Near Chan Plaza Supply Abbottabad",
    type: "Professional Experience",
    description:
      "Working on a multi-portal platform, developing and maintaining responsive web interfaces using React.js, Next.js, and TypeScript.",
    responsibilities: [
      "Developing and maintaining interfaces across Admin, Student, and RTO portals.",
      "Building reusable UI components with React.js, Next.js, and Tailwind CSS.",
      "Integrating REST APIs and managing application state using Redux Toolkit and RTK Query.",
      "Fixing frontend bugs and improving UI consistency across different modules.",
      "Collaborating with the team to implement features and maintain existing functionality.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "RTK Query",
      "REST APIs",
    ],
  },
];

export const highlights = [
  {
    icon: Layers3,
    title: "Multi-Portal Development",
    description: "Working across multiple role-based portals and application modules.",
  },
  {
    icon: Code2,
    title: "Frontend Development",
    description: "Building responsive interfaces with reusable React components.",
  },
  {
    icon: Workflow,
    title: "API & State Management",
    description: "Integrating APIs and managing application data with RTK Query.",
  },
];

export const services = [
  {
    icon: Code2,
    title: "Frontend Web Development",
    description:
      "Building responsive, modern and user-friendly web applications using React.js, Next.js and TypeScript with clean, maintainable code.",
    tags: ["React.js", "Next.js", "TypeScript"],
  },
  {
    icon: Figma,
    title: "Figma to Responsive UI",
    description:
      "Transforming Figma designs into responsive web interfaces with attention to layout, spacing, visual consistency and user experience.",
    tags: ["Tailwind CSS", "Responsive UI", "Pixel-conscious"],
  },
  {
    icon: Plug,
    title: "API Integration & State",
    description:
      "Integrating REST APIs, handling dynamic data, managing application state and building interactive frontend functionality.",
    tags: ["REST APIs", "Redux Toolkit", "RTK Query"],
  },
  {
    icon: Bug,
    title: "Frontend Bug Fixing",
    description:
      "Identifying and fixing frontend issues, improving existing interfaces, resolving responsive problems and debugging React applications.",
    tags: ["Debugging", "UI Fixes", "Optimization"],
  },
  {
    icon: Layers3,
    title: "Multi-Portal UI Development",
    description:
      "Working on multi-portal applications with role-based interfaces, reusable components, dashboard layouts and structured frontend workflows.",
    tags: ["Portal Systems", "Reusable UI", "Dashboards"],
  },
];

export const socials = [
  {
    icon: Github,
    href: github_link,
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: linkedin_link,
    label: "LinkedIn",
  },
];
