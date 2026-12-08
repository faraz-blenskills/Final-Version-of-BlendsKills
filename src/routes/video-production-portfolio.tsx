import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { ReelModal, type ReelModalSource } from "../components/site/ReelModal";
import { HeroSection } from "../components/site/video-portfolio/HeroSection";
import { MarqueeSection } from "../components/site/video-portfolio/MarqueeSection";
import { AboutSection } from "../components/site/video-portfolio/AboutSection";
import { ServicesSection } from "../components/site/video-portfolio/ServicesSection";
import { ProjectsSection } from "../components/site/video-portfolio/ProjectsSection";
import { reels } from "../components/site/video-portfolio/data";

export const Route = createFileRoute("/video-production-portfolio")({
  head: () => ({
    meta: [
      { title: "Video Production & Content Creation Portfolio | BlendSkills" },
      {
        name: "description",
        content:
          "Reels, product videos, motion graphics and content BlendSkills has produced, including work for Toy World Pune. The portfolio behind our Video Production & Content Creation service.",
      },
      { property: "og:title", content: "Video Production & Content Creation Portfolio | BlendSkills" },
      {
        property: "og:description",
        content: "Reels, product videos and motion content produced by BlendSkills.",
      },
      { property: "og:url", content: "/video-production-portfolio" },
    ],
    links: [
      { rel: "canonical", href: "/video-production-portfolio" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800;900&display=swap",
      },
    ],
  }),
  component: VideoProductionPortfolioPage,
});

function VideoProductionPortfolioPage() {
  // One player for the whole page: reels open from the hero and project
  // cards by index, carousel tiles pass their own clip (with its ratio).
  const [playing, setPlaying] = useState<ReelModalSource | null>(null);
  const playReel = (index: number) => {
    const reel = reels[index];
    if (reel) setPlaying(reel);
  };

  return (
    <div className="video-portfolio" style={{ backgroundColor: "#0C0C0C", overflowX: "clip" }}>
      <HeroSection onPlayReel={playReel} />
      <MarqueeSection onPlay={setPlaying} />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection onWatchReel={playReel} />
      {playing && <ReelModal reel={playing} onClose={() => setPlaying(null)} />}
    </div>
  );
}
