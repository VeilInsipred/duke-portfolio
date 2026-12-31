import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import Process from "@/components/Process";
import ExperienceSection from "@/components/ExperienceSection";
import BlogPreview from "@/components/BlogPreview";
import Contact from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Skills />
      <ProjectsShowcase />
      <Process />
      <ExperienceSection />
      <BlogPreview />
      <Contact />
    </>
  );
}
