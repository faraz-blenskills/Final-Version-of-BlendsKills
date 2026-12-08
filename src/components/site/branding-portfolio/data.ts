import {
  BookOpen,
  Compass,
  Eye,
  LayoutGrid,
  Megaphone,
  MessageSquareQuote,
  Package,
  Palette,
  PenTool,
  Search,
  Target,
  Users,
} from "lucide-react";

import type { FeatureStackCard } from "../video-portfolio/FeatureCard";
import type { ServiceItem } from "../video-portfolio/ServicesSection";

// Copy for the Branding & Creative Design portfolio, taken from the service
// card on the Services page and from the original Branding, Content &
// Growth page.

export const heroIntro =
  "From brand identity and logo design to UI/UX, packaging, and presentation design, we create a cohesive visual system rather than one-off assets. Every piece, digital or print, is built to strengthen recognition, communication, and how customers perceive your brand.";

export const heroTagline =
  "A branding studio building identities people recognize, trust and remember";

export const aboutText =
  "A brand is more than a logo. We build the strategy, identity and creative language behind it, so every touchpoint from your website to your packaging feels like the same brand. Strategy comes before activity, and every design decision has a business reason behind it.";

export const services: ServiceItem[] = [
  {
    name: "Brand Identity & Logo Design",
    description:
      "Logo concepts and variations, colour palettes, typography and visual systems that make your brand recognizable everywhere it appears.",
  },
  {
    name: "Graphic Design & Social Creatives",
    description:
      "Marketing creatives, campaign concepts and social media assets that look like one brand, not a collection of templates.",
  },
  {
    name: "UI/UX Design",
    description:
      "Interfaces for websites, apps, dashboards and landing pages, designed to be easy to use and true to your brand.",
  },
  {
    name: "Packaging & Labels",
    description:
      "Packaging, labels and product presentation that stand out on the shelf and on screen.",
  },
  {
    name: "Presentations & Marketing Collateral",
    description:
      "Company profiles, pitch decks, sales decks, brochures and catalogues that help your team sell with confidence.",
  },
];

export const process: FeatureStackCard[] = [
  {
    category: "Brand & Market Audit",
    title: "Discover",
    text: "Every brand starts with understanding. We look at where your business stands, who it's talking to and what competitors are already saying, so the identity is built on insight rather than taste.",
    chips: ["Brand Audit", "Audience Research", "Competitor Review"],
    features: [
      {
        icon: Search,
        title: "Brand audit",
        text: "Where your brand stands today, online and offline.",
      },
      {
        icon: Users,
        title: "Audience research",
        text: "Who you're talking to and what they care about.",
      },
      {
        icon: Eye,
        title: "Competitor review",
        text: "The gaps your competitors leave open.",
      },
    ],
  },
  {
    category: "Positioning & Personality",
    title: "Define",
    text: "We turn that insight into positioning and a personality your team can actually use: what you stand for, how you sound and the creative direction every design will follow.",
    chips: ["Positioning", "Brand Voice", "Creative Direction"],
    features: [
      {
        icon: Target,
        title: "Positioning",
        text: "A clear answer to why customers should choose you.",
      },
      {
        icon: MessageSquareQuote,
        title: "Personality & voice",
        text: "How your brand speaks, in every message.",
      },
      {
        icon: Compass,
        title: "Creative direction",
        text: "The mood, references and rules for the visual work.",
      },
    ],
  },
  {
    category: "Logo, Colour & Typography",
    title: "Design",
    text: "Logo concepts and variations, a colour palette, typography and a visual system that work as one, built to stay consistent across digital and print.",
    chips: ["Logo Design", "Colour Palette", "Typography"],
    features: [
      {
        icon: PenTool,
        title: "Logo concepts",
        text: "Primary marks and variations for every size and use.",
      },
      {
        icon: Palette,
        title: "Colour & type",
        text: "A palette and type system that feel unmistakably yours.",
      },
      {
        icon: LayoutGrid,
        title: "Visual system",
        text: "Patterns, imagery and layouts that tie it all together.",
      },
    ],
  },
  {
    category: "Guidelines & Rollout",
    title: "Deliver",
    text: "Brand guidelines and usage rules keep the identity consistent, then we roll it out across social creatives, decks, brochures, packaging and your website.",
    chips: ["Brand Guidelines", "Marketing Collateral", "Packaging"],
    features: [
      {
        icon: BookOpen,
        title: "Brand guidelines",
        text: "Usage rules your whole team can follow.",
      },
      {
        icon: Megaphone,
        title: "Campaign creatives",
        text: "Social and digital assets ready to publish.",
      },
      {
        icon: Package,
        title: "Print & packaging",
        text: "Brochures, catalogues, labels and packaging.",
      },
    ],
  },
];

export const CONSULT_URL =
  "https://wa.me/919175789966?text=Hi%20BlendSkills!%20I%27d%20like%20to%20discuss%20branding%20and%20creative%20design%20for%20my%20business.";

export const closingText =
  "Ready for a brand people remember? Tell us about your business and we'll show you how we'd shape its identity.";
