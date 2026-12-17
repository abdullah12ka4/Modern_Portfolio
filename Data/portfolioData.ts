import { Bug, Code2, Database, Figma, Github, Layers3, LayoutDashboard, Linkedin, Plug, Workflow, Wrench } from "lucide-react";

export const phone_number = "+923360011676";
export const email = "itsjackabdullah25@gmail.com";

export const github_link = "https://github.com/abdullah12ka4";
export const linkedin_link = "https://www.linkedin.com/in/abdullah-malik-769770309";

export const navigation = [
  { title: "Home", value: "#home" },
  { title: "About Me", value: "#about" },
  { title: "Experience", value: "#experience" },
  { title: "Projects", value: "#projects" },
  { title: "Skills & Services", value: "#skills" },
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


export const servicesExpertise = [
  {
    name: 'React.js & Next.js Development',
    icon: Code2,
    description:
      'Building modern, scalable web applications with reusable components and clean architecture.',
    technologies: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    deliverables: [
      'Reusable and maintainable components',
      'Responsive web applications',
      'SEO-friendly page structures',
      'Clean and organized code',
    ],
  },
  {
    name: 'Figma to Responsive Website',
    icon: Figma,
    description:
      'Converting Figma designs into pixel-conscious, responsive websites with attention to detail.',
    technologies: ['Figma', 'React.js', 'Next.js', 'Tailwind CSS'],
    deliverables: [
      'Pixel-conscious implementation',
      'Mobile, tablet and desktop layouts',
      'Reusable UI components',
      'Clean and maintainable code',
    ],
  },
  {
    name: 'API Integration & State Management',
    icon: Workflow,
    description:
      'Connecting frontend applications with REST APIs and managing application data efficiently.',
    technologies: ['REST APIs', 'Redux Toolkit', 'RTK Query', 'Axios'],
    deliverables: [
      'REST API integration',
      'Efficient state management',
      'Loading and error handling',
      'Data fetching and caching',
    ],
  },
  {
    name: 'Dashboard & Multi-Portal Development',
    icon: LayoutDashboard,
    description:
      'Developing structured dashboards and role-based interfaces for multiple user types and workflows.',
    technologies: ['React.js', 'Next.js', 'TypeScript', 'Redux Toolkit'],
    deliverables: [
      'Admin and user dashboards',
      'Reusable portal components',
      'Role-based UI implementation',
      'API-driven portal workflows',
    ],
  },
  {
    name: 'Frontend Bug Fixing & Optimization',
    icon: Bug,
    description:
      'Identifying and resolving frontend issues while improving usability, responsiveness and performance.',
    technologies: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    deliverables: [
      'UI and layout bug fixes',
      'Responsive design improvements',
      'Component optimization',
      'Cross-device compatibility',
    ],
  },
]

export const highlights = [
  {
    icon: Layers3,
    title: "Multi-Portal Development",
    description: "Working across Admin, Student and RTO portal interfaces.",
  },
  {
    icon: Code2,
    title: "Modern Frontend",
    description: "Building responsive interfaces with React, Next.js and TypeScript.",
  },
  {
    icon: Workflow,
    title: "API & State Management",
    description: "Integrating APIs and managing application state with Redux Toolkit.",
  },
];

export const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};


export const responsibilityGroups = [
  {
    title: "Portal Development",
    description: "Developing and maintaining role-based interfaces across Admin, Student, and RTO portals.",
    icon: Layers3,
  },
  {
    title: "UI Development",
    description: "Building reusable React components and responsive layouts for consistent user experiences.",
    icon: Code2,
  },
  {
    title: "API Integration",
    description: "Integrating REST APIs and managing server data using RTK Query.",
    icon: Database,
  },
  {
    title: "Maintenance & Debugging",
    description: "Identifying and resolving frontend bugs while maintaining UI consistency across modules.",
    icon: Wrench,
  },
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

export const projects = [
    {
      title: "AI-Tech Smart Technology Solutions",
      description:
        "Security company supplying and installing CCTV systems for homes, offices, schools, shops, warehouses and factories.",
      tech: ["NextJs", "Framer motion","ShadCn/Ui", "TypeScript", "Tailwind CSS","Lucide React", "Next Theme","Sooner", "Zod","React Hook Form"],
      live: "https://smart-tech-solution.vercel.app/",
      github: "https://github.com/abdullah12ka4/cctv_site",
    },
    {
      title: "PassOP - Password Manager",
      description:
        "A secure password manager built with React and localStorage. Easily store, view, copy, edit and delete accounts info",
      tech: ["ReactJS", "Local Storage","React Toaster"],
      live: "https://pass-op-git-main-abdullah12ka4s-projects.vercel.app/",
      github: "https://github.com/abdullah12ka4/PassOP",
    },
    {
      title: "LinkSnap - Link Shorten",
      description:
        "Linksnap is a web application where your long and complicated url into small and smart url that access everywhere",
      tech: ["NextJS", "Supabase","ShadCN", "TypeScript", "Nodemailer"],
      live: "https://linksnap-1wpiiih5h-abdullah12ka4s-projects.vercel.app/",
      github: "https://github.com/abdullah12ka4/linksnap",
    },
  ]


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
