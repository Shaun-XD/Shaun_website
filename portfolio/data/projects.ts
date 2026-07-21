export interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
}

export const projects: Project[] = [
  {
    title: "AI Flight Controller",
    description:
      "Year 11 personal project exploring autonomous flight control logic.",
    tags: ["Python", "AI", "Aerospace"],
    image: "/images/flight-controller.jpg", // PLACEHOLDER
    link: "https://github.com/yourusername/flight-controller", // PLACEHOLDER
  },
  {
    title: "AI Navigation Aid for the Visually Impaired",
    description:
      "Camera + AI system built during HKAGE Micro-electronics course to assist safe navigation.",
    tags: ["AI", "Electronics", "Accessibility"],
    image: "/images/nav-aid.jpg",
    link: "#", // PLACEHOLDER
  },
  {
    title: "Underwater Robot",
    description:
      "Programmed and wired a submarine for an inter-school robotics competition (6th overall).",
    tags: ["C++", "Electronics", "Robotics"],
    image: "/images/underwater-robot.jpg",
    link: "#",
  },
  {
    title: "Surplus Food App",
    description:
      "Beta-tested app connecting surplus restaurant food to those in need — 2nd place, JPMorgan GenerationTech.",
    tags: ["App Dev", "Sustainability"],
    image: "/images/food-app.jpg",
    link: "#",
  },
];
