import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

import { FadeIn, LiveProjectButton } from "./primitives";
import { projects, type Project } from "./data";

const imageRadius = "rounded-[40px] sm:rounded-[50px] md:rounded-[60px]";

function ProjectCard({
  project,
  index,
  progress,
  range,
  targetScale,
  onWatch,
}: {
  project: Project;
  index: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  onWatch: () => void;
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
                {project.category}
              </p>
              <h3
                className="mt-1 font-medium uppercase leading-tight text-[#D7E2EA]"
                style={{ fontSize: "clamp(1.1rem, 2.4vw, 2.2rem)" }}
              >
                {project.name}
              </h3>
            </div>
          </div>
          <LiveProjectButton label="Watch Reel" onClick={onWatch} />
        </div>

        {/* Fixed, viewport-relative height so the whole card always fits on
            screen while it is stuck. Without it the 9:16 key frame stretches
            the row to its natural height and the card overflows the viewport. */}
        <div
          className="mt-4 flex gap-3 sm:mt-6 sm:gap-4"
          style={{ height: "clamp(240px, 42vh, 460px)" }}
        >
          <div className="flex w-[40%] flex-col gap-3 sm:gap-4">
            <img
              src={project.images.top}
              alt={`${project.name}, still one`}
              loading="lazy"
              className={`min-h-0 w-full flex-[2] object-cover ${imageRadius}`}
            />
            <img
              src={project.images.bottom}
              alt={`${project.name}, still two`}
              loading="lazy"
              className={`min-h-0 w-full flex-[3] object-cover ${imageRadius}`}
            />
          </div>
          <div className="w-[60%]">
            <img
              src={project.images.main}
              alt={`${project.name}, key frame`}
              loading="lazy"
              className={`size-full object-cover ${imageRadius}`}
            />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection({ onWatchReel }: { onWatchReel: (index: number) => void }) {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-24 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <FadeIn>
        <h2
          className="hero-heading mb-12 text-center font-black uppercase leading-none tracking-tight sm:mb-16"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          Projects
        </h2>
      </FadeIn>

      <div ref={listRef} className="mx-auto max-w-6xl">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.name}
            project={project}
            index={i}
            progress={scrollYProgress}
            range={[i / projects.length, 1]}
            targetScale={1 - (projects.length - 1 - i) * 0.03}
            onWatch={() => onWatchReel(project.reelIndex)}
          />
        ))}
      </div>
    </section>
  );
}
