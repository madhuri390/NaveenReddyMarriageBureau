import { Hero } from "@/components/home/Hero";
import { StatsBar } from "@/components/home/StatsBar";
import { ProcessSection } from "@/components/home/ProcessSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { CTABand } from "@/components/home/CTABand";
import { StoriesPreview } from "@/components/home/StoriesPreview";
import { AboutSection } from "@/components/home/AboutSection";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <StatsBar />
        <FeaturesSection />
        <ProcessSection />
        <StoriesPreview />
        <CTABand />

        {/* <AboutSection /> */}
      </main>
      <SiteFooter />
    </>
  );
}
