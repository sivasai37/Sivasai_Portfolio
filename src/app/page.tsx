import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import CodingProfiles from "@/components/CodingProfiles";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-black text-white">
      <Hero />
      <Projects />
      <Skills />
      <Achievements />
      <CodingProfiles />
      <Contact />
    </div>
  );
}

