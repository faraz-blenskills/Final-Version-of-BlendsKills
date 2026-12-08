import {
  Briefcase,
  Clapperboard,
  Heart,
  Lightbulb,
  MapPin,
  Search,
  SquarePlay,
  Timer,
  TrendingUp,
  Type,
  UserRound,
  Wrench,
} from "lucide-react";

import type { FeatureStackCard } from "../video-portfolio/FeatureCard";
import type { ServiceItem } from "../video-portfolio/ServicesSection";

// Copy for the SEO & Social Media Growth portfolio, taken from the service
// card on the Services page and from the original Branding, Content &
// Growth page.

export const heroIntro =
  "Our SEO, local SEO, social media marketing, content marketing, email and WhatsApp marketing services are built around one goal: helping the right audience discover, trust, and choose your brand. We pair organic growth with analytics and continuous optimization to compound results over time.";

export const heroTagline =
  "A growth team turning search and social into a steady flow of enquiries";

export const aboutText =
  "Organic growth compounds. We audit where your brand stands today, plan what will actually move the needle, then create, publish, analyse and optimize month over month, so reach turns into engagement, trust and enquiries.";

export const services: ServiceItem[] = [
  {
    name: "SEO & Local SEO",
    description:
      "Keyword research, on page and technical SEO, Google Business Profile optimization and Maps visibility that help the right people find you.",
  },
  {
    name: "Social Media Marketing",
    description:
      "Content calendars, reels, carousels and stories, community engagement and profile optimization, planned around what your audience responds to.",
  },
  {
    name: "Content Marketing",
    description:
      "Content pillars and a content strategy built from audience research and competitor gaps, so every post has a job to do.",
  },
  {
    name: "Email & WhatsApp Marketing",
    description:
      "Email campaigns and WhatsApp marketing that nurture leads and keep your brand in front of people who already know you.",
  },
  {
    name: "Influencer & Reputation Management",
    description:
      "Influencer collaborations and online reputation management that build trust, tracked with marketing analytics that show what's working.",
  },
];

export const platforms: FeatureStackCard[] = [
  {
    category: "SEO & Local SEO",
    title: "Google Search & Maps",
    text: "Keyword research built around search intent, on page and technical SEO, and a Google Business Profile that puts you on the map for local customers.",
    chips: ["Keyword Research", "Technical SEO", "Local SEO"],
    features: [
      {
        icon: Search,
        title: "Search intent",
        text: "Keywords chosen for what people actually look for.",
      },
      {
        icon: Wrench,
        title: "On page & technical",
        text: "Pages and site structure that search engines can read.",
      },
      {
        icon: MapPin,
        title: "Maps visibility",
        text: "A Google Business Profile that brings in nearby customers.",
      },
    ],
  },
  {
    category: "Reels, Stories & Community",
    title: "Instagram & Facebook",
    text: "Reels, stories and carousels planned around trends and your content pillars, with page management and community engagement that turn followers into customers.",
    chips: ["Reels", "Carousels", "Community"],
    features: [
      {
        icon: Clapperboard,
        title: "Reels & stories",
        text: "Short video and stories made for each platform.",
      },
      {
        icon: TrendingUp,
        title: "Trend based content",
        text: "Ideas that ride what's working right now.",
      },
      {
        icon: Heart,
        title: "Community",
        text: "Replies and engagement that build loyalty.",
      },
    ],
  },
  {
    category: "B2B & Thought Leadership",
    title: "LinkedIn",
    text: "Personal branding and founder content that position you and your leadership as the people to trust in your industry, built for B2B reach and enquiries.",
    chips: ["Personal Branding", "Founder Content", "B2B"],
    features: [
      {
        icon: UserRound,
        title: "Personal branding",
        text: "Profiles that show your expertise at a glance.",
      },
      {
        icon: Lightbulb,
        title: "Thought leadership",
        text: "Posts that share what you know, consistently.",
      },
      {
        icon: Briefcase,
        title: "B2B enquiries",
        text: "Content that starts real business conversations.",
      },
    ],
  },
  {
    category: "Shorts, Search & Retention",
    title: "YouTube",
    text: "Channel strategy, topic research, titles and thumbnails, with Shorts and long form videos built to hold attention and keep viewers coming back.",
    chips: ["Channel Strategy", "Shorts", "Thumbnails"],
    features: [
      {
        icon: SquarePlay,
        title: "Channel strategy",
        text: "Topics researched around what your audience searches for.",
      },
      {
        icon: Type,
        title: "Titles & thumbnails",
        text: "Packaging that earns the click.",
      },
      {
        icon: Timer,
        title: "Retention",
        text: "Videos structured to keep people watching.",
      },
    ],
  },
];

export const CONSULT_URL =
  "https://wa.me/919175789966?text=Hi%20BlendSkills!%20I%27d%20like%20to%20discuss%20SEO%20and%20social%20media%20growth%20for%20my%20business.";

export const closingText =
  "Want more of the right people finding your brand? Tell us where you stand today and we'll show you what a connected search and social plan could look like.";
