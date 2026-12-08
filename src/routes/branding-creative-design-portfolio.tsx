import { createFileRoute } from "@tanstack/react-router";

import { IntroHero } from "../components/site/video-portfolio/IntroHero";
import { BrandMarquee } from "../components/site/video-portfolio/BrandMarquee";
import { AboutSection } from "../components/site/video-portfolio/AboutSection";
import { ServicesSection } from "../components/site/video-portfolio/ServicesSection";
import { FeatureStack } from "../components/site/video-portfolio/FeatureCard";
import { ClosingSection } from "../components/site/video-portfolio/ClosingSection";
import {
  CONSULT_URL,
  aboutText,
  closingText,
  heroIntro,
  heroTagline,
  process,
  services,
} from "../components/site/branding-portfolio/data";

const heroLinks = [
  { label: "About", target: "about" },
  { label: "Services", target: "services" },
  { label: "Process", target: "process" },
];

export const Route = createFileRoute("/branding-creative-design-portfolio")({
  head: () => ({
    meta: [
      { title: "Branding & Creative Design Portfolio | BlendSkills" },
      {
        name: "description",
        content:
          "Brand identity, logo design, UI/UX, packaging and presentation design by BlendSkills, and the process behind every identity we build. The portfolio behind our Branding & Creative Design service.",
      },
      { property: "og:title", content: "Branding & Creative Design Portfolio | BlendSkills" },
      {
        property: "og:description",
        content: "Brand identities and creative design built as one cohesive visual system.",
      },
      { property: "og:url", content: "/branding-creative-design-portfolio" },
    ],
    links: [
      { rel: "canonical", href: "/branding-creative-design-portfolio" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800;900&display=swap",
      },
    ],
  }),
  component: BrandingCreativeDesignPortfolioPage,
});

function BrandingCreativeDesignPortfolioPage() {
  return (
    <div className="kanit-portfolio" style={{ backgroundColor: "#0C0C0C", overflowX: "clip" }}>
      <IntroHero links={heroLinks} intro={heroIntro} tagline={heroTagline} />
      <BrandMarquee />
      <AboutSection text={aboutText} />
      <ServicesSection services={services} />
      <FeatureStack id="process" heading="Process" cards={process} />
      <ClosingSection
        heading="Let's create"
        text={closingText}
        href={CONSULT_URL}
        label="Get a Free Consultation"
      />
    </div>
  );
}
