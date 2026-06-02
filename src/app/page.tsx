import { Header } from "@/src/components/header";
import { Hero } from "@/src/components/hero";
import { AboutSection } from "@/src/components/about-section";
import { TechBento } from "@/src/components/tech-bento";
import { ProjectsSection } from "@/src/components/projects-section";
import { ContactSection } from "@/src/components/contact-section";
import { Footer } from "@/src/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <TechBento />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}