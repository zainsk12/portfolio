import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/sections/HeroSection";
import AboutSection from "@/sections/AboutSection";
import SkillsSection from "@/sections/SkillsSection";
import ProjectsSection from "@/sections/ProjectsSection";
import GitHubSection from "@/sections/GitHubSection";
import LinkedInSection from "@/sections/LinkedInSection";
import CareerSection from "@/sections/CareerSection";
import ContactSection from "@/sections/ContactSection";
import { Ticker } from "@/components/ui/Ticker";

export default function HomePage() {
  return (
    <main className="relative overflow-x-hidden">

      {/* Floating sticky navbar */}
      <Navbar />

      {/* All sections */}
      <HeroSection />
      
      {/* Brutalist Marquee Ticker */}
      <Ticker />
      
      <AboutSection />
      <CareerSection />
      <SkillsSection />
      <ProjectsSection />
      <GitHubSection />
      <LinkedInSection />
      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
