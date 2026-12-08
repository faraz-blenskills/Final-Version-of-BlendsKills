import { createFileRoute } from "@tanstack/react-router";

import { IntroHero } from "../components/site/video-portfolio/IntroHero";
import { BrandMarquee } from "../components/site/video-portfolio/BrandMarquee";
import { AboutSection } from "../components/site/video-portfolio/AboutSection";
import { ServicesSection } from "../components/site/video-portfolio/ServicesSection";
import { ClosingSection } from "../components/site/video-portfolio/ClosingSection";
import { ProjectsSection } from "../components/site/web-portfolio/ProjectsSection";
import { techLogos } from "../components/site/techLogos";
import {
  CONSULT_URL,
  aboutText,
  closingText,
  heroIntro,
  heroTagline,
  projects,
  services,
} from "../components/site/ai-portfolio/data";

const heroLinks = [
  { label: "About", target: "about" },
  { label: "Services", target: "services" },
  { label: "Projects", target: "projects" },
];

export const Route = createFileRoute("/technology-software-portfolio")({
  head: () => ({
    meta: [
      { title: "AI & Business Automation Portfolio | BlendSkills" },
      {
        name: "description",
        content:
          "Custom software, CRM, ERP, workflow automation and AI systems built by BlendSkills, including WorkPilot, our own in house platform. The portfolio behind our AI & Business Automation service.",
      },
      { property: "og:title", content: "AI & Business Automation Portfolio | BlendSkills" },
      {
        property: "og:description",
        content:
          "Custom software, automation and AI built to take repetitive work off your team's plate.",
      },
      { property: "og:url", content: "/technology-software-portfolio" },
    ],
    links: [
      { rel: "canonical", href: "/technology-software-portfolio" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800;900&display=swap",
      },
    ],
  }),
  component: TechnologySoftwarePortfolioPage,
});

function TechnologySoftwarePortfolioPage() {
  return (
    <div className="kanit-portfolio" style={{ backgroundColor: "#0C0C0C", overflowX: "clip" }}>
      <IntroHero links={heroLinks} intro={heroIntro} tagline={heroTagline} />
      <BrandMarquee logos={techLogos} label="Powered by Advance Technologies" whiteOnDark />
      <AboutSection text={aboutText} />
      <ServicesSection services={services} />
      <ProjectsSection projects={projects} />
      <ClosingSection
        heading="Let's automate"
        text={closingText}
        href={CONSULT_URL}
        label="Get a Free Consultation"
      />
    </div>
  );
}
