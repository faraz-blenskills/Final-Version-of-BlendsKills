import { createFileRoute } from "@tanstack/react-router";

import { IntroHero } from "../components/site/video-portfolio/IntroHero";
import { BrandMarquee } from "../components/site/video-portfolio/BrandMarquee";
import { AboutSection } from "../components/site/video-portfolio/AboutSection";
import { ServicesSection } from "../components/site/video-portfolio/ServicesSection";
import { ClosingSection } from "../components/site/video-portfolio/ClosingSection";
import { ProjectsSection } from "../components/site/web-portfolio/ProjectsSection";
import {
  CONSULT_URL,
  aboutText,
  closingText,
  heroIntro,
  heroTagline,
  services,
} from "../components/site/web-portfolio/data";

const heroLinks = [
  { label: "About", target: "about" },
  { label: "Services", target: "services" },
  { label: "Projects", target: "projects" },
];

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio: Websites & Apps We've Built | BlendSkills" },
      {
        name: "description",
        content:
          "A showcase of websites and apps BlendSkills has built for brands across Pune, Gaya, and beyond.",
      },
      { property: "og:title", content: "Portfolio | BlendSkills" },
      {
        property: "og:description",
        content: "A showcase of websites and apps BlendSkills has built for growing brands.",
      },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [
      { rel: "canonical", href: "/portfolio" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800;900&display=swap",
      },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <div className="kanit-portfolio" style={{ backgroundColor: "#0C0C0C", overflowX: "clip" }}>
      <IntroHero links={heroLinks} intro={heroIntro} tagline={heroTagline} />
      <BrandMarquee />
      <AboutSection text={aboutText} />
      <ServicesSection services={services} />
      <ProjectsSection />
      <ClosingSection
        heading="Let's build"
        text={closingText}
        href={CONSULT_URL}
        label="Get a Free Consultation"
      />
    </div>
  );
}
