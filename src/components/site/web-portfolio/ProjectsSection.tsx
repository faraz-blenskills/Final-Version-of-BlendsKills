import type { ReactNode } from "react";
import {
  BarChart3,
  BellRing,
  CalendarClock,
  FileSearch,
  MessageCircle,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import { outlinePillClass } from "../video-portfolio/primitives";
import {
  STACK_BODY_HEIGHT,
  StackedCards,
  panelClass,
  type StackedCardItem,
} from "../video-portfolio/StackedCards";
import { projects, whatsappHref, type WebProject } from "./data";

/** Left half of every card: what it is, where it stands, what it does. */
function ProjectInfo({ project, media }: { project: WebProject; media?: ReactNode }) {
  return (
    <div className={`${panelClass} flex min-w-0 flex-col justify-between gap-3 p-4 sm:p-7 md:p-8`}>
      <div>
        {media}
        <span className="inline-flex items-center gap-2 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[#D7E2EA]/70 sm:text-xs">
          <span
            className={`size-2 rounded-full ${project.status ? "animate-pulse bg-[#FF8A3D]" : "bg-[#4ADE80]"}`}
          />
          {project.status ?? "Live"}
        </span>
        <p
          className="mt-3 font-light leading-normal text-[#D7E2EA] sm:mt-4 sm:leading-relaxed"
          style={{ fontSize: "clamp(0.8rem, 1.4vw, 1.2rem)" }}
        >
          {project.description}
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {project.highlights.map((h) => (
          <span
            key={h}
            className="rounded-full border border-white/15 px-2.5 py-1 text-[0.6rem] font-medium uppercase tracking-widest text-[#D7E2EA]/75 sm:px-3 sm:text-xs"
          >
            {h}
          </span>
        ))}
      </div>
    </div>
  );
}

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

/** For products still being built: what they do, as a short list. */
function FeaturePanel({ items }: { items: { icon: LucideIcon; title: string; text: string }[] }) {
  return (
    <div
      className={`${panelClass} hidden flex-col justify-center gap-4 p-6 sm:flex md:gap-6 md:p-8`}
      style={{
        background:
          "radial-gradient(120% 90% at 100% 0%, rgba(182,0,168,0.28) 0%, transparent 60%), #141414",
      }}
    >
      {items.map(({ icon: Icon, title, text }) => (
        <div key={title} className="flex items-start gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/5 md:size-12">
            <Icon className="size-5 text-[#D7E2EA]" />
          </span>
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] md:text-base">
              {title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#D7E2EA]/60 md:text-sm">{text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// What each product in development does, drawn from its description.
const features: Record<string, { icon: LucideIcon; title: string; text: string }[]> = {
  "WhatsApp CRM": [
    {
      icon: MessageCircle,
      title: "Lives in WhatsApp",
      text: "Every conversation handled without leaving the chat window.",
    },
    {
      icon: Users,
      title: "Lead management",
      text: "Leads and where each one stands, kept in one place.",
    },
    {
      icon: BellRing,
      title: "Follow ups in chat",
      text: "Reminders that keep every deal moving.",
    },
  ],
  "TalentForge AI": [
    {
      icon: FileSearch,
      title: "Resume screening",
      text: "Agents read and shortlist applications automatically.",
    },
    {
      icon: Workflow,
      title: "Candidate matching",
      text: "NLP, LLMs and RAG pair the right people with the right roles.",
    },
    {
      icon: CalendarClock,
      title: "Interview scheduling",
      text: "Slots booked without the back and forth.",
    },
    {
      icon: BarChart3,
      title: "Hiring analytics",
      text: "A clear view of the whole hiring funnel.",
    },
  ],
};

function projectBody(project: WebProject): ReactNode {
  if (project.screenshot) {
    return (
      <div
        className="grid gap-3 sm:grid-cols-[1fr_auto] sm:gap-6"
        style={{ minHeight: STACK_BODY_HEIGHT }}
      >
        <ProjectInfo project={project} media={<ShotBanner project={project} />} />
        <PhoneShot project={project} />
      </div>
    );
  }
  return (
    <div
      className="grid gap-3 sm:grid-cols-[1.1fr_1fr] sm:gap-6"
      style={{ minHeight: STACK_BODY_HEIGHT }}
    >
      <ProjectInfo project={project} />
      <FeaturePanel items={features[project.title] ?? []} />
    </div>
  );
}

export function ProjectsSection() {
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
