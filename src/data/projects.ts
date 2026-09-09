export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  color: string;
}

export const projects: Project[] = [
  {
    id: "01",
    title: "Nasi Gerilya",
    category: "Brand / Web Design",
    year: "2025",
    description: "Brand identity and web platform for an Indonesian street food chain.",
    color: "#1a1a2e"
  },
  {
    id: "02",
    title: "Lumina Dashboard",
    category: "UI/UX / Frontend",
    year: "2025",
    description: "Real-time analytics dashboard with dark theme and data visualization.",
    color: "#1a2e1a"
  },
  {
    id: "03",
    title: "Wanderlust",
    category: "Web App / Frontend",
    year: "2024",
    description: "Travel planning app with interactive maps and itinerary builder.",
    color: "#2e1a1a"
  },
  {
    id: "04",
    title: "Soundscape",
    category: "Creative / Web",
    year: "2024",
    description: "Immersive audio-visual web experience for a music label.",
    color: "#1a1a1a"
  }
];
