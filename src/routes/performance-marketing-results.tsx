import { createFileRoute } from "@tanstack/react-router";

import { AboutSection } from "../components/site/video-portfolio/AboutSection";
import { ServicesSection } from "../components/site/video-portfolio/ServicesSection";
import { IntroHero } from "../components/site/video-portfolio/IntroHero";
import { BrandMarquee } from "../components/site/video-portfolio/BrandMarquee";
import { ClosingSection } from "../components/site/video-portfolio/ClosingSection";
import { ResultsSection } from "../components/site/performance-portfolio/ResultsSection";
import {
  WHATSAPP_URL,
  closingText,
  heroIntro,
  heroTagline,
  introText,
  services,
} from "../components/site/performance-portfolio/data";

const heroLinks = [
  { label: "About", target: "about" },
  { label: "Services", target: "services" },
  { label: "Results", target: "results" },
];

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
      <IntroHero links={heroLinks} intro={heroIntro} tagline={heroTagline} />
      <BrandMarquee />
      <AboutSection text={introText} />
      <ServicesSection services={services} />
      <ResultsSection />
      <ClosingSection
        heading="Let's grow"
        text={closingText}
        href={WHATSAPP_URL}
        label="Get a Free Consultation"
      />
    </div>
  );
}
