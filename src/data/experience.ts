export interface ExperienceItem {
  year: string;
  role: string;
  company: string;
  description?: string;
}

export const experience: ExperienceItem[] = [
  {
    year: "2026",
    role: "Frontend Developer",
    company: "Current"
  },
  {
    year: "2025",
    role: "Junior Frontend Developer",
    company: "Previous"
  },
  {
    year: "2024",
    role: "Web Developer Intern",
    company: "Starting"
  }
];
