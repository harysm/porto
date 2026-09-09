export interface ExperienceItem {
  year: string;
  role: string;
  company: string;
  description?: string;
}

export const experience: ExperienceItem[] = [
  {
    year: "2017 — 2020",
    role: "Robotics & Hardware Explorer",
    company: "Arduino & Microcontroller Labs",
    description: "Sparked an early obsession with technology through robotics and Arduino programming—building foundational hardware logic, sensor integrations, and algorithmic problem-solving."
  },
  {
    year: "2021 — 2024",
    role: "Software Engineering (RPL)",
    company: "SMKN 9 Medan & Self-Taught Dev",
    description: "Graduated in Software Engineering (RPL), mastering core programming paradigms, algorithms, and web fundamentals while autodidactically building modern interactive frontend projects."
  },
  {
    year: "2025 — PRESENT",
    role: "Frontend Developer & Tech Consultant",
    company: "MSME Digital Solutions & AI",
    description: "Deepened real-world industry expertise over 9 months of architecting tailored digital systems for diverse MSMEs—adapting tech stacks to unique operational needs while actively integrating applied AI workflows."
  }
];
