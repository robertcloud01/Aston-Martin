import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ModelShowcase from "@/components/model-showcase";
import EngineeringSection from "@/components/engineering-section";
import F1Showcase from "@/components/f1-showcase";
import ContactSection from "@/components/contact-section";
import OwnerSection from "@/components/owner-section";

export default function Home() {
  return (
    <main className="relative bg-piano-black text-pearl-white">
      <HeroSection />
      <AboutSection />
      <ModelShowcase />
      <EngineeringSection />
      <F1Showcase />
      <OwnerSection />
      <ContactSection />
    </main>
  );
}
