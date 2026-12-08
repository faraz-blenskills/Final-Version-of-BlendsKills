import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const EASE = [0.25, 0.1, 0.25, 1];

// motion.create() builds a new component type, so cache one per tag: creating
// it during render would remount the element on every render.
const motionByTag = new Map<ElementType, ElementType>();
function motionFor(tag: ElementType): ElementType {
  let component = motionByTag.get(tag);
  if (!component) {
    component = motion.create(tag as never) as ElementType;
    motionByTag.set(tag, component);
  }
  return component;
}

export function FadeIn({
  as = "div",
  children,
  className,
  style,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
}: {
  as?: ElementType;
  children?: ReactNode;
  className?: string | undefined;
  style?: CSSProperties | undefined;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
}) {
  const Component = motionFor(as);
  return (
    <Component
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </Component>
  );
}

export function Magnet({
  children,
  padding = 100,
  strength = 2,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
  className,
}: {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      // Measured on the untransformed wrapper, so the pull doesn't feed back
      // into its own hit area.
      const { left, top, width, height } = el.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const within =
        Math.abs(e.clientX - centerX) < width / 2 + padding &&
        Math.abs(e.clientY - centerY) < height / 2 + padding;
      if (within) {
        setActive(true);
        setOffset({ x: (e.clientX - centerX) / strength, y: (e.clientY - centerY) / strength });
      } else {
        setActive(false);
        setOffset((prev) => (prev.x === 0 && prev.y === 0 ? prev : { x: 0, y: 0 }));
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [padding, strength]);

  return (
    <div ref={ref} className={className}>
      <div
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          transition: active ? activeTransition : inactiveTransition,
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function AnimatedChar({
  char,
  progress,
  range,
}: {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative">
      <span className="opacity-0">{char}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {char}
      </motion.span>
    </span>
  );
}

export function AnimatedText({
  text,
  className,
  style,
}: {
  text: string;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.2"] });
  const words = text.split(" ");
  const total = text.length;

  let cursor = 0;
  return (
    <p ref={ref} className={className} style={style} aria-label={text}>
      {words.map((word, wordIndex) => {
        const start = cursor;
        cursor += word.length + 1;
        return (
          <span key={wordIndex} aria-hidden="true">
            {/* Each word stays whole so lines only wrap at spaces. */}
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((char, charIndex) => {
                const i = start + charIndex;
                return (
                  <AnimatedChar
                    key={charIndex}
                    char={char}
                    progress={scrollYProgress}
                    range={[i / total, (i + 1) / total]}
                  />
                );
              })}
            </span>
            {wordIndex < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </p>
  );
}

/** The glowing gradient pill used for the page's main call to action. */
export const gradientPillClass =
  "cursor-hover-target inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white transition-transform hover:scale-[1.03] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base";
export const gradientPillStyle: CSSProperties = {
  background: "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
  boxShadow: "0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset",
  outline: "2px solid white",
  outlineOffset: "-3px",
};

export function ContactButton() {
  return (
    <Link to="/contact-us" className={gradientPillClass} style={gradientPillStyle}>
      Contact Us
    </Link>
  );
}

/** The outlined pill used on project cards (as a button or a link). */
export const outlinePillClass =
  "cursor-hover-target inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base";

export function LiveProjectButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={outlinePillClass}>
      {label}
    </button>
  );
}

/**
 * Two rows of tiles that drift on their own, row one to the left and row two
 * to the right, forever. Each row is rendered three times over; sliding it by
 * exactly one copy's width and looping makes the motion seamless. Only the
 * middle copy is exposed to keyboards and screen readers (`focusable`).
 */
export function DriftMarquee<T>({
  label,
  rows,
  tileWidth,
  gap,
  speed = 45,
  className,
  renderItem,
}: {
  label: string;
  rows: readonly [readonly T[], readonly T[]];
  /** Fixed tile width in px; every tile must render at exactly this width. */
  tileWidth: number;
  gap: number;
  /** Pixels per second. */
  speed?: number;
  className?: string;
  renderItem: (item: T, focusable: boolean) => ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const countOne = rows[0].length;
  const countTwo = rows[1].length;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const step = tileWidth + gap;
    const animations = [countOne, countTwo].flatMap((count, r) => {
      const row = rowRefs.current[r];
      if (!row) return [];
      const distance = count * step;
      const [from, to] = r === 0 ? [0, -distance] : [-distance, 0];
      return [
        row.animate(
          [
            { transform: `translate3d(${from}px, 0, 0)` },
            { transform: `translate3d(${to}px, 0, 0)` },
          ],
          { duration: (distance / speed) * 1000, iterations: Infinity, easing: "linear" },
        ),
      ];
    });

    // Rest while the section is off screen so it costs nothing elsewhere.
    const observer = new IntersectionObserver(([entry]) => {
      animations.forEach((animation) =>
        entry?.isIntersecting ? animation.play() : animation.pause(),
      );
    });
    observer.observe(section);

    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [countOne, countTwo, tileWidth, gap, speed]);

  return (
    <section ref={sectionRef} aria-label={label} className={className}>
      {rows.map((items, r) => (
        <div
          key={r}
          ref={(el) => {
            rowRefs.current[r] = el;
          }}
          className="flex w-max"
          style={{ gap, willChange: "transform" }}
        >
          {[0, 1, 2].flatMap((copy) =>
            items.map((item, i) => (
              <Fragment key={`${copy}-${i}`}>{renderItem(item, copy === 1)}</Fragment>
            )),
          )}
        </div>
      ))}
    </section>
  );
}
