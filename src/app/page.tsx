import { Header } from "@/src/components/header";
import { Hero } from "@/src/components/hero";
import { AboutSection } from "@/src/components/about-section";
import { TechBento } from "@/src/components/tech-bento";
import { ProjectsSection } from "@/src/components/projects-section";
import { ProcessSection } from "@/src/components/process-section";
import { RecommendationsSection } from "@/src/components/recommendations-section";
import { ContactSection } from "@/src/components/contact-section";
import { Footer } from "@/src/components/footer";
import { ServicesSection } from "@/src/components/services-section";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <ServicesSection />
        <ProjectsSection />
        <ProcessSection />
        <RecommendationsSection />
        <AboutSection />
        <TechBento />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}