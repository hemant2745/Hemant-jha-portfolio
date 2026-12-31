import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { CompletedProjectsSection } from "@/components/CompletedProjectsSection";
import { UpcomingProjectsSection } from "@/components/UpcomingProjectsSection";
import { MentorshipSection } from "@/components/MentorshipSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-white text-slate-900 transition-colors duration-200 dark:bg-[#06090F] dark:text-slate-100">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <CompletedProjectsSection />
        <UpcomingProjectsSection />
        <MentorshipSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
