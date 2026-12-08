import type { ReactNode } from "react";

import { outlinePillClass } from "../video-portfolio/primitives";
import { FeatureCardBody, InfoPanel } from "../video-portfolio/FeatureCard";
import {
  STACK_BODY_HEIGHT,
  StackedCards,
  type StackedCardItem,
} from "../video-portfolio/StackedCards";
import { projects as webProjects, whatsappHref, type WebProject } from "./data";

/**
 * A phone frame around the live site's mobile screenshot (tablet and up).
 * Its width is set from the body height: a percentage height alone lets the
 * screenshot's own pixel width size the grid column instead.
 */
function PhoneShot({ project }: { project: WebProject }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open the ${project.title} site`}
      className="cursor-hover-target group relative hidden h-full overflow-hidden rounded-[34px] border-[7px] border-[#2A2A2A] bg-black shadow-[0_30px_80px_-30px_rgba(182,0,168,0.6)] sm:block"
      style={{ width: `calc(${STACK_BODY_HEIGHT} * 9 / 19)` }}
    >
      <img
        src={project.screenshot}
        alt={`${project.title} on a phone`}
        loading="lazy"
        className="absolute inset-0 size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    </a>
  );
}

/** On phones the screenshot sits above the text as a short banner instead. */
function ShotBanner({ project }: { project: WebProject }) {
  return (
    <img
      src={project.screenshot}
      alt={`${project.title} home screen`}
      loading="lazy"
      className="mb-3 h-[120px] w-full rounded-2xl object-cover object-top sm:hidden"
    />
  );
}

function projectBody(project: WebProject): ReactNode {
  const status = project.status ?? { label: "Live", live: true };

  if (project.screenshot) {
    return (
      <div
        className="grid gap-3 sm:grid-cols-[1fr_auto] sm:gap-6"
        style={{ minHeight: STACK_BODY_HEIGHT }}
      >
        <InfoPanel
          status={status}
          text={project.description}
          chips={project.highlights}
          media={<ShotBanner project={project} />}
        />
        <PhoneShot project={project} />
      </div>
    );
  }
  return (
    <FeatureCardBody
      info={<InfoPanel status={status} text={project.description} chips={project.highlights} />}
      features={project.features ?? []}
    />
  );
}

export function ProjectsSection({ projects = webProjects }: { projects?: readonly WebProject[] }) {
  const cards: StackedCardItem[] = projects.map((project) => ({
    category: project.category,
    title: project.title,
    action: project.url ? (
      <a href={project.url} target="_blank" rel="noopener noreferrer" className={outlinePillClass}>
        Visit Site
      </a>
    ) : (
      <a
        href={whatsappHref(project.title)}
        target="_blank"
        rel="noopener noreferrer"
        className={outlinePillClass}
      >
        Ask on WhatsApp
      </a>
    ),
    body: projectBody(project),
  }));

  return <StackedCards id="projects" heading="Projects" cards={cards} />;
}
