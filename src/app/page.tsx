import { Navbar } from "@/components/Navbar";
import { HeroSlider } from "@/components/HeroSlider";
import { AboutSection } from "@/components/AboutSection";
import { ProductsSection } from "@/components/ProductsSection";
import { WhyChooseAndIndustries } from "@/components/WhyChooseAndIndustries";
import { ContactAndFooter } from "@/components/ContactAndFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSlider />
        <AboutSection />
        <ProductsSection />
        <WhyChooseAndIndustries />
        <ContactAndFooter />
      </main>
    </div>
  );
}