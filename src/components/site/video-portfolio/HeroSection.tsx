import type { MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Play } from "lucide-react";

import { ContactButton, FadeIn, Magnet } from "./primitives";
import { reels } from "./data";

const sectionLinks = [
  { label: "About", target: "about" },
  { label: "Services", target: "services" },
  { label: "Projects", target: "projects" },
] as const;

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY;
  if (window.__lenis) window.__lenis.scrollTo(top);
  else window.scrollTo({ top, behavior: "smooth" });
}

const navLinkClass =
  "cursor-hover-target text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]";

export function HeroSection({ onPlayReel }: { onPlayReel: (index: number) => void }) {
  const heroReel = reels[0]!;

  return (
    <section className="relative flex h-screen flex-col" style={{ overflowX: "clip" }}>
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

      <div className="mt-auto flex items-end justify-between gap-6 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.5rem)" }}
          >
            A video production and content studio crafting striking reels and unforgettable
            stories
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>

      <div className="absolute left-1/2 top-1/2 z-10 w-[200px] -translate-x-1/2 -translate-y-1/2 sm:bottom-8 sm:top-auto sm:w-[230px] sm:translate-y-0 md:w-[270px] lg:w-[310px]">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <button
              type="button"
              onClick={() => onPlayReel(0)}
              aria-label="Play the Toy World Pune superhero figure reel"
              className="cursor-hover-target group relative block aspect-9/16 w-full overflow-hidden rounded-[28px] border border-white/15 bg-[#161616] shadow-[0_30px_80px_-20px_rgba(182,0,168,0.55)]"
            >
              <video
                src={heroReel.preview}
                poster={heroReel.poster}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 size-full object-cover"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/25">
                <span className="flex size-12 items-center justify-center rounded-full bg-white/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Play className="size-5 translate-x-0.5 fill-[#0C0C0C] text-[#0C0C0C]" />
                </span>
              </span>
            </button>
          </Magnet>
        </FadeIn>
      </div>
    </section>
  );
}
