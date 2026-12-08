import { createFileRoute } from "@tanstack/react-router";

import { IntroHero } from "../components/site/video-portfolio/IntroHero";
import { BrandMarquee } from "../components/site/video-portfolio/BrandMarquee";
import { AboutSection } from "../components/site/video-portfolio/AboutSection";
import { ServicesSection } from "../components/site/video-portfolio/ServicesSection";
import { FeatureStack } from "../components/site/video-portfolio/FeatureCard";
import { ClosingSection } from "../components/site/video-portfolio/ClosingSection";
import { techLogos } from "../components/site/techLogos";
import {
  CONSULT_URL,
  aboutText,
  closingText,
  heroIntro,
  heroTagline,
  platforms,
  services,
} from "../components/site/seo-portfolio/data";

const heroLinks = [
  { label: "About", target: "about" },
  { label: "Services", target: "services" },
  { label: "Platforms", target: "platforms" },
];

export const Route = createFileRoute("/seo-social-media-growth-portfolio")({
  head: () => ({
    meta: [
      { title: "SEO & Social Media Growth Portfolio | BlendSkills" },
      {
        name: "description",
        content:
          "SEO, local SEO, social media, content, email and WhatsApp marketing by BlendSkills, across Google, Instagram, Facebook, LinkedIn and YouTube. The portfolio behind our SEO & Social Media Growth service.",
      },
      { property: "og:title", content: "SEO & Social Media Growth Portfolio | BlendSkills" },
      {
        property: "og:description",
        content:
          "Search and social growth that helps the right audience discover and choose your brand.",
      },
      { property: "og:url", content: "/seo-social-media-growth-portfolio" },
    ],
    links: [
      { rel: "canonical", href: "/seo-social-media-growth-portfolio" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800;900&display=swap",
      },
    ],
  }),
  component: SeoSocialMediaGrowthPortfolioPage,
});

function SeoSocialMediaGrowthPortfolioPage() {
  return (
    <div className="kanit-portfolio" style={{ backgroundColor: "#0C0C0C", overflowX: "clip" }}>
      <IntroHero links={heroLinks} intro={heroIntro} tagline={heroTagline} />
      <BrandMarquee logos={techLogos} label="Powered by Advance Technologies" whiteOnDark />
      <AboutSection text={aboutText} />
      <ServicesSection services={services} />
      <FeatureStack id="platforms" heading="Platforms" cards={platforms} />
      <ClosingSection
        heading="Let's grow"
        text={closingText}
        href={CONSULT_URL}
        label="Get a Free Consultation"
      />
    </div>
  );
}
