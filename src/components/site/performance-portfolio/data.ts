import { useEffect, useState } from "react";

import type { ServiceItem } from "../video-portfolio/ServicesSection";

// Every figure here comes from the original Performance Marketing Results
// page: one real client engagement, with the brand name held back by request.

export const revenueData = [
  { month: "Jan 25", revenue: 34000000 },
  { month: "Feb 25", revenue: 42000000 },
  { month: "Mar 25", revenue: 35000000 },
  { month: "Apr 25", revenue: 50000000 },
  { month: "May 25", revenue: 68000000 },
  { month: "Jun 25", revenue: 56000000 },
  { month: "Jul 25", revenue: 80000000 },
  { month: "Aug 25", revenue: 97000000 },
  { month: "Sep 25", revenue: 80000000 },
  { month: "Oct 25", revenue: 115000000 },
  { month: "Nov 25", revenue: 140000000 },
  { month: "Dec 25", revenue: 116000000 },
  { month: "Jan 26", revenue: 160000000 },
  { month: "Feb 26", revenue: 195000000 },
  { month: "Mar 26", revenue: 163000000 },
  { month: "Apr 26", revenue: 220000000 },
  { month: "May 26", revenue: 265000000 },
  { month: "Jun 26", revenue: 223000000 },
  { month: "Jul 26", revenue: 285000000 },
  { month: "Aug 26", revenue: 333000000 },
];

export const BEFORE_REVENUE = 34000000;
export const AFTER_REVENUE = 333000000;

// Keeps the amount and "Cr" on one line.
const NBSP = String.fromCharCode(160);
export const formatCr = (n: number) => `₹${(n / 1e7).toFixed(1)}${NBSP}Cr`;

export const metaStats = [
  { label: "Meta ad spend", value: "₹4,56,500", sub: "1 to 17 Aug" },
  { label: "Reach", value: "1,38,490", sub: "unique people" },
  { label: "Impressions", value: "6,05,970", sub: "ad views" },
  { label: "Link clicks", value: "56,140", sub: "to the store" },
  { label: "Link CTR", value: "9.26%", sub: "click through rate" },
  { label: "Add to carts", value: "1,610", sub: "in 17 days" },
];

export const heroIntro =
  "We manage the complete performance marketing journey: audience research, campaign strategy, lead generation, conversion optimization, retargeting, and scaling, across search, social, video, and marketplace platforms. Every campaign is measured against acquisition cost, conversion rate, ROAS, and ROI, so budget goes toward what's actually working.";

export const heroTagline = "A performance marketing team turning ad spend into measurable revenue";

export const closingText =
  "Want results like these for your brand? Tell us about your business and we'll show you what a structured performance marketing engagement could look like.";

export const introText =
  "This is a real engagement from our client roster, with the brand name held back by request. It's the kind of trajectory structured social media management, content strategy and Meta advertising can produce in a matter of months. Numbers like these are what we aim for with every performance marketing client.";

export const storyText =
  "Before this client came to us, a comparable period generated around ₹3.4 Cr, mostly from organic reach. Once we took over social media management, content strategy and Meta advertising, cumulative revenue across FY 2025 to FY 2026 grew to ₹33.3 Cr, a 9.8× increase, with Instagram alone contributing over 1,250 attributed purchases across that window. In the most recent 17 day snapshot, Meta advertising reached over 1.38 lakh people and drove more than 56,000 link clicks at a 9.26% click through rate, all from a total Meta spend of about ₹4.57 lakh. Results like this are why we treat performance marketing as a system to build, not a budget to spend.";

export const attributionNote =
  "GA4 and Meta use different attribution methodologies, so figures are shown separately by source and shouldn't be added together or treated as total store revenue.";

export const services: ServiceItem[] = [
  {
    name: "Performance Advertising",
    description:
      "Data driven Meta, Google and LinkedIn campaigns across search, social, video and marketplace platforms, built for leads and ROI, not just clicks.",
  },
  {
    name: "Lead Generation & Sales Funnels",
    description:
      "Audience research and campaign strategy that bring in qualified leads, with funnels that carry them from the first click to the sale.",
  },
  {
    name: "CRO & Landing Page Optimization",
    description:
      "Conversion rate optimization and sharper landing pages, so more of the traffic you pay for turns into customers.",
  },
  {
    name: "Retargeting & E-commerce Ads",
    description:
      "Retargeting that brings interested visitors back, plus catalogue and shopping campaigns that drive store visits, add to carts and purchases.",
  },
  {
    name: "ROAS & ROI Optimization",
    description:
      "Every campaign is measured against acquisition cost, conversion rate, ROAS and ROI, then scaled, so budget goes toward what's actually working.",
  },
];

export const WHATSAPP_URL =
  "https://wa.me/919175789966?text=Hi%20BlendSkills!%20I%27d%20like%20to%20discuss%20performance%20marketing%20for%20my%20business.";

const DECK_PATH = "/downloads/BlendSkills-Performance-Marketing-Capabilities.pptx";
const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1", "0.0.0.0"]);

/** Opens the capabilities deck in Microsoft's online viewer when deployed. */
export function useDeckViewerUrl() {
  const [url, setUrl] = useState(DECK_PATH);
  useEffect(() => {
    // The viewer can only fetch a publicly reachable file, never a local dev
    // server, so locally the deck simply downloads.
    if (LOCAL_HOSTNAMES.has(window.location.hostname)) return;
    const fileUrl = `${window.location.origin}${DECK_PATH}`;
    setUrl(`https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(fileUrl)}`);
  }, []);
  return url;
}
