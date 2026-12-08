import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { STACK_BODY_HEIGHT, StackedCards, panelClass, type StackedCardItem } from "./StackedCards";

export type Feature = { icon: LucideIcon; title: string; text: string };

/** A coloured dot and label: green for working products, pulsing orange otherwise. */
export type CardStatus = { label: string; live: boolean };

/** Left half of a card: optional media and status, a short description and tags. */
export function InfoPanel({
  status,
  text,
  chips,
  media,
}: {
  status?: CardStatus;
  text: string;
  chips: readonly string[];
  media?: ReactNode;
}) {
  return (
    <div className={`${panelClass} flex min-w-0 flex-col justify-between gap-3 p-4 sm:p-7 md:p-8`}>
      <div>
        {media}
        {status && (
          <span className="mb-3 inline-flex items-center gap-2 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[#D7E2EA]/70 sm:mb-4 sm:text-xs">
            <span
              className={`size-2 rounded-full ${status.live ? "bg-[#4ADE80]" : "animate-pulse bg-[#FF8A3D]"}`}
            />
            {status.label}
          </span>
        )}
        <p
          className="font-light leading-normal text-[#D7E2EA] sm:leading-relaxed"
          style={{ fontSize: "clamp(0.8rem, 1.4vw, 1.2rem)" }}
        >
          {text}
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {chips.map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-white/15 px-2.5 py-1 text-[0.6rem] font-medium uppercase tracking-widest text-[#D7E2EA]/75 sm:px-3 sm:text-xs"
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Right half of a card: what it does, as icon rows (tablet and up). */
export function FeaturePanel({ items }: { items: readonly Feature[] }) {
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

/** Description on the left, features on the right. */
export function FeatureCardBody({
  info,
  features,
}: {
  info: ReactNode;
  features: readonly Feature[];
}) {
  return (
    <div
      className="grid gap-3 sm:grid-cols-[1.1fr_1fr] sm:gap-6"
      style={{ minHeight: STACK_BODY_HEIGHT }}
    >
      {info}
      <FeaturePanel items={features} />
    </div>
  );
}

export type FeatureStackCard = {
  category: string;
  title: string;
  text: string;
  chips: readonly string[];
  features: readonly Feature[];
};

/** Stacked cards built from copy and features alone, for steps or channels. */
export function FeatureStack({
  id,
  heading,
  cards,
}: {
  id: string;
  heading: string;
  cards: readonly FeatureStackCard[];
}) {
  const items: StackedCardItem[] = cards.map((card) => ({
    category: card.category,
    title: card.title,
    action: null,
    body: (
      <FeatureCardBody
        info={<InfoPanel text={card.text} chips={card.chips} />}
        features={card.features}
      />
    ),
  }));

  return <StackedCards id={id} heading={heading} cards={items} />;
}
