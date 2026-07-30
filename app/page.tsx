import Hero from "@/components/Hero";
import About from "@/components/About";
import ProjectGrid from "@/components/Projects/ProjectGrid";
import AchievementGrid from "@/components/Achievements/AchievementGrid";
import Goals from "@/components/Goals";
import Timeline from "@/components/Timeline/Timeline";
import Contact from "@/components/Contact";
import PageMotion from "@/components/PageMotion";

export default function Home() {
  return (
    <>
      <PageMotion />
      <Hero />
      <About />
      <ProjectGrid />
      <AchievementGrid />
      <Goals />
      <Timeline />
      <Contact />
    </>
  );
}
