import Hero from "@/components/Hero";
import About from "@/components/About";
import ProjectGrid from "@/components/Projects/ProjectGrid";
import AchievementGrid from "@/components/Achievements/AchievementGrid";
import Resume from "@/components/Resume";
import Goals from "@/components/Goals";
import Timeline from "@/components/Timeline/Timeline";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ProjectGrid />
      <AchievementGrid />
      <Resume />
      <Goals />
      <Timeline />
      <Contact />
    </>
  );
}
