import { Clock, MessagesSquare, ShieldCheck, SquareKanban } from "lucide-react";

import type { ServiceItem } from "../video-portfolio/ServicesSection";
import { talentForge, whatsappCrm, type WebProject } from "../web-portfolio/data";

// Copy for the AI & Business Automation portfolio, taken from the service
// card on the Services page and from the original Technology & Software page.

export const heroIntro =
  "We build the software layer behind day-to-day operations: custom business software, CRM and ERP systems, internal portals and dashboards, workflow automation, and AI chatbots, generative AI and computer vision integrations, then connect them into your website, marketing, and support workflows so AI and automation reduce real repetitive work instead of sitting as a standalone gimmick.";

export const heroTagline =
  "A technology team building software and automation that help businesses scale";

export const aboutText =
  "A website can create a presence. A powerful software system can transform an entire business. We design and build digital products that solve real business problems, from custom software and CRM to automation and AI, and we prove them on our own operations first.";

export const services: ServiceItem[] = [
  {
    name: "Custom Business Software",
    description:
      "Enterprise applications, internal portals and dashboards built around how your team actually works, not the other way around.",
  },
  {
    name: "CRM & ERP Systems",
    description:
      "From lead to customer in one system, with sales pipelines, inventory, operations and reporting connected together.",
  },
  {
    name: "Workflow Automation",
    description:
      "Lead routing, automated follow ups, customer notifications and reports that stop your team repeating what technology can do.",
  },
  {
    name: "AI Chatbots & Assistants",
    description:
      "Assistants that answer customers and support your team, connected to the website, WhatsApp and CRM you already use.",
  },
  {
    name: "Generative AI & Computer Vision",
    description:
      "Generative AI integration, document processing and OCR, computer vision and AI powered dashboards, used where they create real business value.",
  },
];

const workPilot: WebProject = {
  title: "WorkPilot",
  category: "Work Management · Built In House",
  description:
    "A unified project management, time and attendance, leave and team chat platform, built end to end and fully owned, not stitched together from rented SaaS seats. It's the same kind of custom software, workflow automation and role based system we build for clients, proven on our own operations first.",
  highlights: ["Built In House", "Workflow Automation", "Role Based Access"],
  status: { label: "Available", live: true },
  features: [
    {
      icon: SquareKanban,
      title: "Task boards",
      text: "Kanban boards and task management for every project.",
    },
    {
      icon: Clock,
      title: "Time & attendance",
      text: "Attendance and leave tracked in the same place as the work.",
    },
    {
      icon: MessagesSquare,
      title: "Team chat",
      text: "Conversations right next to the tasks they're about.",
    },
    {
      icon: ShieldCheck,
      title: "Roles & workspaces",
      text: "Role based access across multiple workspaces.",
    },
  ],
};

export const projects: WebProject[] = [workPilot, whatsappCrm, talentForge];

export const CONSULT_URL =
  "https://wa.me/919175789966?text=Hi%20BlendSkills!%20I%27d%20like%20to%20discuss%20a%20custom%20software%20or%20automation%20project.";

export const closingText =
  "Have a problem to solve or need a system that doesn't exist yet? Tell us what you're building and we'll show you what the technology behind it could look like.";
