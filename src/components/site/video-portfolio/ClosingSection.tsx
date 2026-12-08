import { FadeIn, gradientPillClass, gradientPillStyle } from "./primitives";

/** Closing call to action: a giant heading, a line of copy and one button. */
export function ClosingSection({
  heading,
  text,
  href,
  label,
}: {
  heading: string;
  text: string;
  href: string;
  label: string;
}) {
  return (
    <section className="relative flex flex-col items-center gap-10 px-5 pb-28 pt-8 text-center sm:px-8 sm:pb-36 md:gap-12 md:px-10">
      <FadeIn y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          {heading}
        </h2>
      </FadeIn>
      <FadeIn delay={0.1}>
        <p
          className="mx-auto max-w-[620px] font-medium leading-relaxed text-[#D7E2EA]"
          style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}
        >
          {text}
        </p>
      </FadeIn>
      <FadeIn delay={0.2}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={gradientPillClass}
          style={gradientPillStyle}
        >
          {label}
        </a>
      </FadeIn>
    </section>
  );
}
