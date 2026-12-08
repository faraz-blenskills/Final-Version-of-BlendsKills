import type { MouseEvent } from "react";
import { Link } from "@tanstack/react-router";

import { ContactButton, FadeIn } from "../video-portfolio/primitives";
import { scrollToSection } from "../video-portfolio/HeroSection";

const sectionLinks = [
  { label: "About", target: "about" },
  { label: "Services", target: "services" },
  { label: "Results", target: "results" },
] as const;

const navLinkClass =
  "cursor-hover-target text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]";

export function HeroSection() {
  return (
    // min-h rather than h: on short phones the intro paragraph can need more
    // room than one screen.
    <section className="relative flex min-h-screen flex-col" style={{ overflowX: "clip" }}>
      {/* Sits below the site's own fixed nav pill and logo. */}
      <FadeIn
        as="nav"
        delay={0}
        y={-20}
        className="relative z-20 flex items-center justify-between px-6 pt-28 md:px-10 md:pt-32"
      >
        {sectionLinks.map((link) => (
          <a
            key={link.target}
            href={`#${link.target}`}
            onClick={(e: MouseEvent<HTMLAnchorElement>) => {
              e.preventDefault();
              scrollToSection(link.target);
            }}
            className={navLinkClass}
          >
            {link.label}
          </a>
        ))}
        <Link to="/contact-us" className={navLinkClass}>
          Contact
        </Link>
      </FadeIn>

      <div className="mt-6 overflow-hidden sm:mt-4 md:-mt-2">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading w-full whitespace-nowrap text-center text-[15.2vw] font-black uppercase leading-none tracking-tight">
            BlendSkills
          </h1>
        </FadeIn>
      </div>

      <FadeIn delay={0.25} y={24} className="px-6 md:px-10">
        <p
          className="mx-auto mt-6 max-w-[900px] text-center font-light leading-relaxed text-[#D7E2EA]/85 md:mt-8"
          style={{ fontSize: "clamp(0.9rem, 1.4vw, 1.35rem)" }}
        >
          We manage the complete performance marketing journey: audience research, campaign
          strategy, lead generation, conversion optimization, retargeting, and scaling, across
          search, social, video, and marketplace platforms. Every campaign is measured against
          acquisition cost, conversion rate, ROAS, and ROI, so budget goes toward what's actually
          working.
        </p>
      </FadeIn>

      <div className="mt-auto flex items-end justify-between gap-6 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.5rem)" }}
          >
            A performance marketing team turning ad spend into measurable revenue
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
