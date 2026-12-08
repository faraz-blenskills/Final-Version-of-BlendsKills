import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

import { FadeIn } from "./primitives";

/** Inner panel used inside the cards. */
export const panelClass =
  "rounded-[28px] border border-white/10 bg-[#141414] sm:rounded-[36px] md:rounded-[44px]";

/** Body height that keeps a whole card on screen while it is stuck. */
export const STACK_BODY_HEIGHT = "clamp(240px, 40vh, 440px)";

export type StackedCardItem = {
  category: string;
  title: string;
  action: ReactNode;
  body: ReactNode;
};

function StackCard({
  index,
  item,
  progress,
  range,
  targetScale,
}: {
  index: number;
  item: StackedCardItem;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}) {
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div className="sticky top-24 h-[85vh] md:top-32">
      <motion.article
        style={{ scale, top: `${index * 28}px` }}
        className="relative origin-top rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 sm:gap-6">
          <div className="flex min-w-0 items-center gap-4 sm:gap-6 md:gap-8">
            <span
              className="hero-heading shrink-0 font-black leading-none"
              style={{ fontSize: "clamp(3rem, 10vw, 140px)" }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 sm:text-sm">
                {item.category}
              </p>
              <h3
                className="mt-1 font-medium uppercase leading-tight text-[#D7E2EA]"
                style={{ fontSize: "clamp(1.1rem, 2.4vw, 2.2rem)" }}
              >
                {item.title}
              </h3>
            </div>
          </div>
          {item.action}
        </div>
        <div className="mt-4 sm:mt-6">{item.body}</div>
      </motion.article>
    </div>
  );
}

/**
 * A section of cards that stick and stack as you scroll, each earlier card
 * shrinking slightly as the next one slides over it.
 */
export function StackedCards({
  id,
  heading,
  cards,
}: {
  id: string;
  heading: string;
  cards: StackedCardItem[];
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });

  return (
    <section
      id={id}
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-24 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <FadeIn>
        <h2
          className="hero-heading mb-12 text-center font-black uppercase leading-none tracking-tight sm:mb-16"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          {heading}
        </h2>
      </FadeIn>

      <div ref={listRef} className="mx-auto max-w-6xl">
        {cards.map((item, i) => (
          <StackCard
            key={item.title}
            index={i}
            item={item}
            progress={scrollYProgress}
            range={[i / cards.length, 1]}
            targetScale={1 - (cards.length - 1 - i) * 0.03}
          />
        ))}
      </div>
    </section>
  );
}
