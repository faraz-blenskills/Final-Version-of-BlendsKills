import reel1 from "../../../assets/portfolio/reels/reel-1.mp4";
import reel1Poster from "../../../assets/portfolio/reels/reel-1.jpg";
import reel1Full from "../../../assets/portfolio/reels/reel-1-full.mp4";
import reel2 from "../../../assets/portfolio/reels/reel-2.mp4";
import reel2Poster from "../../../assets/portfolio/reels/reel-2.jpg";
import reel2Full from "../../../assets/portfolio/reels/reel-2-full.mp4";
import reel3 from "../../../assets/portfolio/reels/reel-3.mp4";
import reel3Poster from "../../../assets/portfolio/reels/reel-3.jpg";
import reel3Full from "../../../assets/portfolio/reels/reel-3-full.mp4";
import reel4 from "../../../assets/portfolio/reels/reel-4.mp4";
import reel4Poster from "../../../assets/portfolio/reels/reel-4.jpg";
import reel4Full from "../../../assets/portfolio/reels/reel-4-full.mp4";

import reel1Main from "../../../assets/portfolio/video-projects/reel-1-main.webp";
import reel1Top from "../../../assets/portfolio/video-projects/reel-1-top.webp";
import reel1Bottom from "../../../assets/portfolio/video-projects/reel-1-bottom.webp";
import reel2Main from "../../../assets/portfolio/video-projects/reel-2-main.webp";
import reel2Top from "../../../assets/portfolio/video-projects/reel-2-top.webp";
import reel2Bottom from "../../../assets/portfolio/video-projects/reel-2-bottom.webp";
import reel3Main from "../../../assets/portfolio/video-projects/reel-3-main.webp";
import reel3Top from "../../../assets/portfolio/video-projects/reel-3-top.webp";
import reel3Bottom from "../../../assets/portfolio/video-projects/reel-3-bottom.webp";
import reel4Main from "../../../assets/portfolio/video-projects/reel-4-main.webp";
import reel4Top from "../../../assets/portfolio/video-projects/reel-4-top.webp";
import reel4Bottom from "../../../assets/portfolio/video-projects/reel-4-bottom.webp";

// Client films. Each has a short silent loop for the carousel, a cover
// frame, and a 720p full cut with sound that opens when the tile is clicked.
import wiproOffice from "../../../assets/portfolio/films/wipro-office.mp4";
import wiproOfficePoster from "../../../assets/portfolio/films/wipro-office.jpg";
import wiproOfficeFull from "../../../assets/portfolio/films/wipro-office-full.mp4";
import mantraWanowrie from "../../../assets/portfolio/films/mantra-wanowrie.mp4";
import mantraWanowriePoster from "../../../assets/portfolio/films/mantra-wanowrie.jpg";
import mantraWanowrieFull from "../../../assets/portfolio/films/mantra-wanowrie-full.mp4";
import mantraMirari from "../../../assets/portfolio/films/mantra-mirari.mp4";
import mantraMirariPoster from "../../../assets/portfolio/films/mantra-mirari.jpg";
import mantraMirariFull from "../../../assets/portfolio/films/mantra-mirari-full.mp4";
import magarpattaPune from "../../../assets/portfolio/films/magarpatta-pune.mp4";
import magarpattaPunePoster from "../../../assets/portfolio/films/magarpatta-pune.jpg";
import magarpattaPuneFull from "../../../assets/portfolio/films/magarpatta-pune-full.mp4";
import bhagyodayaTransport from "../../../assets/portfolio/films/bhagyodaya-transport.mp4";
import bhagyodayaTransportPoster from "../../../assets/portfolio/films/bhagyodaya-transport.jpg";
import bhagyodayaTransportFull from "../../../assets/portfolio/films/bhagyodaya-transport-full.mp4";
import allFunctionReel from "../../../assets/portfolio/films/all-function-reel.mp4";
import allFunctionReelPoster from "../../../assets/portfolio/films/all-function-reel.jpg";
import allFunctionReelFull from "../../../assets/portfolio/films/all-function-reel-full.mp4";
import mediaTower from "../../../assets/portfolio/films/media-tower.mp4";
import mediaTowerPoster from "../../../assets/portfolio/films/media-tower.jpg";
import mediaTowerFull from "../../../assets/portfolio/films/media-tower-full.mp4";
import kohinoorFutura from "../../../assets/portfolio/films/kohinoor-futura.mp4";
import kohinoorFuturaPoster from "../../../assets/portfolio/films/kohinoor-futura.jpg";
import kohinoorFuturaFull from "../../../assets/portfolio/films/kohinoor-futura-full.mp4";

export type Reel = { preview: string; poster: string; full: string };

export const reels: Reel[] = [
  { preview: reel1, poster: reel1Poster, full: reel1Full },
  { preview: reel2, poster: reel2Poster, full: reel2Full },
  { preview: reel3, poster: reel3Poster, full: reel3Full },
  { preview: reel4, poster: reel4Poster, full: reel4Full },
];

/**
 * One carousel tile. `src` is the muted loop shown in the tile, `full` the
 * cut that plays with sound when it is clicked, and `aspect` (width / height)
 * the full video's own shape, so the player opens it in its original ratio.
 */
export type MarqueeClip = {
  title: string;
  src: string;
  poster: string;
  full: string;
  aspect: number;
};

const LANDSCAPE = 16 / 9;
const PORTRAIT = 9 / 16;

const reelClip = (index: number, title: string): MarqueeClip => {
  const reel = reels[index]!;
  return { title, src: reel.preview, poster: reel.poster, full: reel.full, aspect: PORTRAIT };
};

// BlendSkills' own client work: brand, real estate and event films plus the
// Toy World Pune reels. Split 6 / 6 across the two rows.
const marqueeClips: MarqueeClip[] = [
  { title: "WIPRO office tour", src: wiproOffice, poster: wiproOfficePoster, full: wiproOfficeFull, aspect: LANDSCAPE },
  reelClip(0, "Toy World Pune superhero figure reel"),
  { title: "Mantra Wanowrie route film", src: mantraWanowrie, poster: mantraWanowriePoster, full: mantraWanowrieFull, aspect: LANDSCAPE },
  { title: "All Function event reel", src: allFunctionReel, poster: allFunctionReelPoster, full: allFunctionReelFull, aspect: PORTRAIT },
  { title: "Bhagyodaya Transport Diwali event film", src: bhagyodayaTransport, poster: bhagyodayaTransportPoster, full: bhagyodayaTransportFull, aspect: LANDSCAPE },
  reelClip(1, "Toy World Pune diecast muscle car reel"),
  { title: "Kohinoor Group Futura homes film", src: kohinoorFutura, poster: kohinoorFuturaPoster, full: kohinoorFuturaFull, aspect: LANDSCAPE },
  reelClip(2, "Toy World Pune collector car showcase"),
  { title: "Media Tower Bhoomipujan ceremony film", src: mediaTower, poster: mediaTowerPoster, full: mediaTowerFull, aspect: LANDSCAPE },
  { title: "Mantra Mirari construction update", src: mantraMirari, poster: mantraMirariPoster, full: mantraMirariFull, aspect: LANDSCAPE },
  reelClip(3, "Toy World Pune store walkthrough"),
  { title: "Magarpatta Pune aerial film", src: magarpattaPune, poster: magarpattaPunePoster, full: magarpattaPuneFull, aspect: LANDSCAPE },
];

export const marqueeRowOne = marqueeClips.slice(0, 6);
export const marqueeRowTwo = marqueeClips.slice(6);

export const services = [
  {
    name: "Creative Strategy",
    description:
      "Creative strategy, trend research, storytelling, scriptwriting, storyboards and hooks, all planned before a single frame is shot.",
  },
  {
    name: "Video Production",
    description:
      "Brand films, promotional and ad films, product and corporate videos, interviews, testimonials, event coverage, photography and drone shoots.",
  },
  {
    name: "Reels & Shorts",
    description:
      "Short form content for Instagram, YouTube Shorts and Facebook, trend based, platform optimized and made to stop the scroll.",
  },
  {
    name: "Motion Graphics",
    description:
      "Motion graphics, animation and sound design that add energy and clarity to your brand's story, from social clips to ad creatives.",
  },
  {
    name: "Editing & Post Production",
    description:
      "Video editing, colour correction and grading, subtitles and platform optimization, so every cut is ready to publish.",
  },
];

export type Project = {
  name: string;
  category: string;
  reelIndex: number;
  images: { top: string; bottom: string; main: string };
};

// Real client work: each card is one Toy World Pune reel, with three stills
// taken from that same reel.
export const projects: Project[] = [
  {
    name: "Superhero Figure Reel",
    category: "Toy World Pune · Product Reel",
    reelIndex: 0,
    images: { top: reel1Top, bottom: reel1Bottom, main: reel1Main },
  },
  {
    name: "Diecast Muscle Car Reel",
    category: "Toy World Pune · Product Reel",
    reelIndex: 1,
    images: { top: reel2Top, bottom: reel2Bottom, main: reel2Main },
  },
  {
    name: "Collector Car Showcase",
    category: "Toy World Pune · Product Showcase",
    reelIndex: 2,
    images: { top: reel3Top, bottom: reel3Bottom, main: reel3Main },
  },
  {
    name: "Store Walkthrough",
    category: "Toy World Pune · Store Tour",
    reelIndex: 3,
    images: { top: reel4Top, bottom: reel4Bottom, main: reel4Main },
  },
];
