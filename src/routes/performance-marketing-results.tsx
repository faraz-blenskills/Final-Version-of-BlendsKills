import { createFileRoute } from "@tanstack/react-router";

import { AboutSection } from "../components/site/video-portfolio/AboutSection";
import { ServicesSection } from "../components/site/video-portfolio/ServicesSection";
import { HeroSection } from "../components/site/performance-portfolio/HeroSection";
import { BrandMarquee } from "../components/site/performance-portfolio/BrandMarquee";
import { ResultsSection } from "../components/site/performance-portfolio/ResultsSection";
import { ClosingSection } from "../components/site/performance-portfolio/ClosingSection";
import { introText, services } from "../components/site/performance-portfolio/data";

export const Route = createFileRoute("/performance-marketing-results")({
  head: () => ({
    meta: [
      { title: "Performance Marketing Results | BlendSkills" },
      {
        name: "description",
        content:
          "Real revenue and Meta advertising results delivered for a BlendSkills performance marketing client: month by month growth, spend efficiency, and funnel metrics.",
      },
      { property: "og:title", content: "Performance Marketing Results | BlendSkills" },
      {
        property: "og:description",
        content:
          "Real revenue and Meta advertising results delivered for a BlendSkills performance marketing client.",
      },
      { property: "og:url", content: "/performance-marketing-results" },
    ],
    links: [
      { rel: "canonical", href: "/performance-marketing-results" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800;900&display=swap",
      },
    ],
  }),
  component: PerformanceMarketingResultsPage,
});

function PerformanceMarketingResultsPage() {
  return (
    <div className="kanit-portfolio" style={{ backgroundColor: "#0C0C0C", overflowX: "clip" }}>
      <HeroSection />
      <BrandMarquee />
      <AboutSection text={introText} />
      <ServicesSection services={services} />
      <ResultsSection />
      <ClosingSection />
    </div>
  );
}
