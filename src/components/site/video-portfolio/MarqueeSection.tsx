import { useEffect, useRef } from "react";
import { Play } from "lucide-react";

import { marqueeRowOne, marqueeRowTwo, type MarqueeClip } from "./data";

const TILE_WIDTH = 420;
const TILE_GAP = 12; // gap-3
const SPEED = 45; // pixels per second, both rows

function MarqueeTile({
  clip,
  focusable,
  onPlay,
}: {
  clip: MarqueeClip;
  focusable: boolean;
  onPlay: (clip: MarqueeClip) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  // Each row is tripled, so ~36 clips exist at once. Only decode the ones
  // actually near the screen; the rest sit on their poster frame.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "200px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  // Only the middle copy of each row is reachable by keyboard and screen
  // readers; the copies either side exist purely to fill the scroll travel.
  return (
    <button
      type="button"
      onClick={() => onPlay(clip)}
      aria-label={`Play ${clip.title}`}
      aria-hidden={focusable ? undefined : true}
      tabIndex={focusable ? 0 : -1}
      className="cursor-hover-target group relative h-[270px] w-[420px] shrink-0 overflow-hidden rounded-2xl bg-[#161616] outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <video
        ref={ref}
        src={clip.src}
        poster={clip.poster}
        muted
        loop
        playsInline
        preload="none"
        className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />
      <span className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/35" />
      <span className="pointer-events-none absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 scale-75 items-center justify-center rounded-full bg-white/90 text-[#0C0C0C] opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
        <Play className="ml-1 size-6 fill-current" />
      </span>
    </button>
  );
}

export function MarqueeSection({ onPlay }: { onPlay: (clip: MarqueeClip) => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Each row holds three identical copies of its clips. Sliding a row by
    // exactly one copy's width and looping makes the motion endless: row one
    // drifts left, row two drifts right, on their own, without any scrolling.
    const section = sectionRef.current;
    const rowOne = rowOneRef.current;
    const rowTwo = rowTwoRef.current;
    if (!section || !rowOne || !rowTwo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const drift = (row: HTMLDivElement, count: number, direction: 1 | -1) => {
      const distance = count * (TILE_WIDTH + TILE_GAP);
      const from = direction === -1 ? 0 : -distance;
      const to = direction === -1 ? -distance : 0;
      return row.animate(
        [{ transform: `translate3d(${from}px, 0, 0)` }, { transform: `translate3d(${to}px, 0, 0)` }],
        { duration: (distance / SPEED) * 1000, iterations: Infinity, easing: "linear" },
      );
    };

    const animations = [drift(rowOne, marqueeRowOne.length, -1), drift(rowTwo, marqueeRowTwo.length, 1)];

    // Rest while the section is off screen so it costs nothing elsewhere.
    const observer = new IntersectionObserver(([entry]) => {
      animations.forEach((animation) => (entry?.isIntersecting ? animation.play() : animation.pause()));
    });
    observer.observe(section);

    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  const rows = [
    { ref: rowOneRef, clips: marqueeRowOne },
    { ref: rowTwoRef, clips: marqueeRowTwo },
  ];

  return (
    <section
      ref={sectionRef}
      aria-label="Video work"
      className="flex flex-col gap-3 bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40"
    >
      {rows.map(({ ref, clips }, r) => (
        <div key={r} ref={ref} className="flex w-max gap-3" style={{ willChange: "transform" }}>
          {[0, 1, 2].flatMap((copy) =>
            clips.map((clip, i) => (
              <MarqueeTile
                key={`${copy}-${i}`}
                clip={clip}
                focusable={copy === 1}
                onPlay={onPlay}
              />
            )),
          )}
        </div>
      ))}
    </section>
  );
}
