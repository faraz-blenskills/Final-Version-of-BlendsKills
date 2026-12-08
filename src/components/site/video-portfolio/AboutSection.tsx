import { AnimatedText, ContactButton, FadeIn } from "./primitives";

// Decorative 3D renders from the design template, hotlinked from its source.
const DECOR_BASE =
  "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7";

const decorations = [
  {
    src: `${DECOR_BASE}/moon_icon.11395d36.png`,
    className: "left-[1%] top-[4%] w-[120px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]",
    delay: 0.1,
    x: -80,
  },
  {
    src: `${DECOR_BASE}/p59_1.4659672e.png`,
    className:
      "bottom-[8%] left-[3%] w-[100px] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]",
    delay: 0.25,
    x: -80,
  },
  {
    src: `${DECOR_BASE}/lego_icon-1.703bb594.png`,
    className:
      "right-[1%] top-[4%] w-[120px] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]",
    delay: 0.15,
    x: 80,
  },
  {
    src: `${DECOR_BASE}/Group_134-1.2e04f3ce.png`,
    className:
      "bottom-[8%] right-[3%] w-[130px] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]",
    delay: 0.3,
    x: 80,
  },
];

const aboutText =
  "With more than eight years of experience in digital growth, we focus on video production, reels, motion graphics and content that brands can build on. We truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!";

export function AboutSection({ text = aboutText }: { text?: string }) {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center px-5 py-20 sm:px-8 md:px-10"
    >
      {decorations.map((d) => (
        <FadeIn
          key={d.src}
          delay={d.delay}
          x={d.x}
          y={0}
          duration={0.9}
          className={`pointer-events-none absolute ${d.className}`}
        >
          <img src={d.src} alt="" loading="lazy" draggable={false} className="w-full" />
        </FadeIn>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading text-center font-black uppercase leading-none tracking-tight"
              style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
            >
              About us
            </h2>
          </FadeIn>
          <AnimatedText
            text={text}
            className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]"
            style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}
          />
        </div>
        <FadeIn>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
