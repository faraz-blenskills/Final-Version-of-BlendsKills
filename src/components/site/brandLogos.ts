import adypuCommunity from "../../assets/portfolio/adypu-community.png";
import vibrantHr from "../../assets/portfolio/vibrant-hr.png";
import communityStay from "../../assets/portfolio/community-stay.png";
import jobizza from "../../assets/portfolio/jobizza.png";
import zyphers from "../../assets/portfolio/zyphers.png";
import toyworldHotwheels from "../../assets/portfolio/toyworld-hotwheels.png";
import diamondWaterPark from "../../assets/portfolio/diamond-water-park.png";
import imagicaa from "../../assets/portfolio/imagicaa.png";
import digiGrowHub from "../../assets/portfolio/digi-grow-hub.png";

/**
 * The brands we've helped to grow, shown on the home page and on the
 * Performance Marketing portfolio. `tone` is the background each logo reads
 * best on: some use white lettering, others dark. `zoom` enlarges a logo
 * whose file has wide empty margins around the artwork.
 */
export type BrandLogo = { title: string; logo: string; tone: "light" | "dark"; zoom?: number };

export const brandLogos: BrandLogo[] = [
  { title: "ADYPU Community", logo: adypuCommunity, tone: "dark" },
  // The artwork fills only about a third of this square file.
  { title: "Vibrant HR", logo: vibrantHr, tone: "light", zoom: 2.2 },
  { title: "Community Stay", logo: communityStay, tone: "light" },
  { title: "Jobizza", logo: jobizza, tone: "light" },
  { title: "Zypher's", logo: zyphers, tone: "dark" },
  { title: "Toyworld Hot Wheels", logo: toyworldHotwheels, tone: "dark" },
  { title: "Diamond Water Park", logo: diamondWaterPark, tone: "dark" },
  { title: "Imagicaa", logo: imagicaa, tone: "light" },
  { title: "Digi Grow Hub", logo: digiGrowHub, tone: "light" },
];
