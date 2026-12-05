import { Navbar } from "@/components/Navbar";
import { HeroSlider } from "@/components/HeroSlider";
import { AboutSection } from "@/components/AboutSection";
import { LandingProductShowcase } from "@/components/LandingProductShowcase";
import { WhyChooseAndIndustries } from "@/components/WhyChooseAndIndustries";
import { ContactAndFooter } from "@/components/ContactAndFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSlider />
        <AboutSection />
        <LandingProductShowcase />
        <WhyChooseAndIndustries />
        <ContactAndFooter />
      </main>
    </div>
  );
}
