import {
  BarChart3,
  BellRing,
  CalendarClock,
  FileSearch,
  MessageCircle,
  Users,
  Workflow,
} from "lucide-react";

import hypevaultShot from "../../../assets/portfolio/screenshots/hypevault.jpg";

import type { CardStatus, Feature } from "../video-portfolio/FeatureCard";
import type { ServiceItem } from "../video-portfolio/ServicesSection";

// Copy for the Website & App Development portfolio, taken from the service
// card on the Services page and from the original portfolio page.

export const heroIntro =
  "We design and build corporate websites, e-commerce platforms, booking systems, and custom web portals, alongside native Android, iOS, and cross-platform mobile apps. Every build is judged on responsiveness, performance, search visibility, and conversion, connected to the APIs, databases, and cloud services your business already runs on.";

export const heroTagline = "A web and app studio building fast products that run your business";

export const aboutText =
  "A look at the brands we've partnered with, from corporate websites and booking systems to full product builds. Each one started the same way every project does: a conversation about the goal, not just the deliverable.";

export const services: ServiceItem[] = [
  {
    name: "Corporate & Business Websites",
    description:
      "Fast, responsive websites that represent your brand, show up in search and turn visitors into enquiries.",
  },
  {
    name: "Online Stores & Marketplaces",
    description:
      "Online stores and marketplaces with smooth checkout, product management and payment integrations, built to sell.",
  },
  {
    name: "Web Applications & Custom Portals",
    description:
      "Web apps, custom portals and CMS builds, connected to the APIs, databases and cloud services your business already runs on.",
  },
  {
    name: "Android & iOS Apps",
    description:
      "Native and cross platform mobile apps designed for speed and a smooth experience on every device.",
  },
  {
    name: "Booking Systems & Enterprise Mobility",
    description:
      "Booking systems and enterprise mobility tools that take everyday operations off your team's plate.",
  },
];

export type WebProject = {
  title: string;
  category: string;
  description: string;
  highlights: string[];
  /** Live site, for shipped work. */
  url?: string;
  /** Mobile screenshot, shown in a phone frame. */
  screenshot?: string;
  /** Defaults to a green "Live". */
  status?: CardStatus;
  /** What the product does, for cards without a screenshot. */
  features?: readonly Feature[];
};

const inDevelopment: CardStatus = { label: "In Development", live: false };

export const hypeVault: WebProject = {
  title: "HypeVault",
  category: "Sneaker Marketplace · Live Site",
  description:
    "Authentic sneakers & preowned luxury resale marketplace for Gen Z. A fast, mobile first storefront built to browse, list, and buy verified pieces with confidence.",
  highlights: ["Sneaker Marketplace", "Verified Resale", "Mobile First"],
  url: "https://aa-one-silk.vercel.app/",
  screenshot: hypevaultShot,
};

export const whatsappCrm: WebProject = {
  title: "WhatsApp CRM",
  category: "Sales CRM · In Development",
  description:
    "A WhatsApp native CRM built to manage leads, conversations and follow ups without ever leaving the chat window. Currently in active development for teams that run their sales process over WhatsApp.",
  highlights: ["WhatsApp Native", "Lead Management", "In Chat Follow Ups"],
  status: inDevelopment,
  features: [
    {
      icon: MessageCircle,
      title: "Lives in WhatsApp",
      text: "Every conversation handled without leaving the chat window.",
    },
    {
      icon: Users,
      title: "Lead management",
      text: "Leads and where each one stands, kept in one place.",
    },
    {
      icon: BellRing,
      title: "Follow ups in chat",
      text: "Reminders that keep every deal moving.",
    },
  ],
};

export const talentForge: WebProject = {
  title: "TalentForge AI",
  category: "AI Recruitment · In Development",
  description:
    "A multi agent AI recruitment platform that automates resume screening, candidate and job matching, interview scheduling and hiring analytics using NLP, LLMs and RAG. An in house research build exploring what agentic AI can do for hiring.",
  highlights: ["Multi Agent AI", "Resume Screening", "Hiring Analytics"],
  status: inDevelopment,
  features: [
    {
      icon: FileSearch,
      title: "Resume screening",
      text: "Agents read and shortlist applications automatically.",
    },
    {
      icon: Workflow,
      title: "Candidate matching",
      text: "NLP, LLMs and RAG pair the right people with the right roles.",
    },
    {
      icon: CalendarClock,
      title: "Interview scheduling",
      text: "Slots booked without the back and forth.",
    },
    {
      icon: BarChart3,
      title: "Hiring analytics",
      text: "A clear view of the whole hiring funnel.",
    },
  ],
};

export const projects: WebProject[] = [hypeVault, whatsappCrm, talentForge];

export const whatsappHref = (project: string) =>
  `https://wa.me/919175789966?text=${encodeURIComponent(
    `Hi BlendSkills! I'd like to know more about ${project}.`,
  )}`;

export const CONSULT_URL =
  "https://wa.me/919175789966?text=Hi%20BlendSkills!%20I%27d%20like%20to%20discuss%20a%20website%20or%20app%20project.";

export const closingText =
  "Want your site on this page next? Tell us what you're building and we'll show you how we'd approach it.";
