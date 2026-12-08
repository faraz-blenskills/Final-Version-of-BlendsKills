import canvaLogo from "../../assets/logo-rail/canva.png";
import reactLogo from "../../assets/logo-rail/react.png";
import nodejsLogo from "../../assets/logo-rail/nodejs.png";
import wordpressLogo from "../../assets/logo-rail/wordpress.png";
import hubspotLogo from "../../assets/logo-rail/hubspot.png";
import hostingerLogo from "../../assets/logo-rail/hostinger.png";
import googleAdsLogo from "../../assets/logo-rail/google-ads.png";
import zapierLogo from "../../assets/logo-rail/zapier.png";
import cloudflareLogo from "../../assets/logo-rail/cloudflare.png";
import openaiLogo from "../../assets/logo-rail/openai.png";
import claudeLogo from "../../assets/logo-rail/claude.png";
import googleAnalyticsLogo from "../../assets/logo-rail/google-analytics.png";
import metaLogo from "../../assets/logo-rail/meta.png";

import type { BrandLogo } from "./brandLogos";

/**
 * The tools behind our work, shown in the home page's "Powered by Advance
 * Technologies" rail and in the carousels of the SEO & Social Media Growth
 * and AI & Business Automation portfolios.
 *
 * Every file is full colour artwork for light backgrounds. `tone` is the
 * portfolio carousel tile each logo sits on: dark tiles show it in white, so
 * "dark" goes only to logos with no white shapes inside them (React,
 * WordPress and Cloudflare have some) and with a one colour version of
 * their own.
 */
export const techLogos: BrandLogo[] = [
  { title: "Canva", logo: canvaLogo, tone: "light" },
  { title: "React", logo: reactLogo, tone: "light" },
  { title: "Node.js", logo: nodejsLogo, tone: "light" },
  { title: "WordPress", logo: wordpressLogo, tone: "light" },
  { title: "HubSpot", logo: hubspotLogo, tone: "dark" },
  { title: "Hostinger", logo: hostingerLogo, tone: "dark" },
  { title: "Google Ads", logo: googleAdsLogo, tone: "light" },
  { title: "Zapier", logo: zapierLogo, tone: "dark" },
  { title: "Cloudflare", logo: cloudflareLogo, tone: "light" },
  { title: "OpenAI", logo: openaiLogo, tone: "dark" },
  { title: "Claude", logo: claudeLogo, tone: "dark" },
  { title: "Google Analytics", logo: googleAnalyticsLogo, tone: "light" },
  { title: "Meta", logo: metaLogo, tone: "dark" },
];
