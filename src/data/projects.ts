export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  color: string;
  link?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    id: "01",
    title: "Volisify",
    category: "Agency / Founder & Dev",
    year: "2024",
    description: "Creative technology studio & digital agency founded and engineered to build high-impact web systems and bespoke software.",
    color: "#0a192f",
    link: "https://volisify.com",
    image: "/projects/volisify.png"
  },
  {
    id: "02",
    title: "Skiller Indonesia",
    category: "Web App / Marketplace",
    year: "2025",
    description: "Digital vocational services marketplace & talent ecosystem connecting skilled SMK champions with real industry clients.",
    color: "#0d2038",
    link: "https://skiller-and.vercel.app/",
    image: "/projects/skiller.png"
  },
  {
    id: "03",
    title: "Four.a Coffee",
    category: "Brand / Web Experience",
    year: "2025",
    description: "Interactive digital storefront & coffee roastery showcase with curated online menu and seamless customer experience.",
    color: "#2a1810",
    link: "https://harysm.github.io/Four.a/",
    image: "/projects/four-a.png"
  }
];
