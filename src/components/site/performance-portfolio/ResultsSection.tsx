import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { FadeIn, outlinePillClass } from "../video-portfolio/primitives";
import {
  AFTER_REVENUE,
  BEFORE_REVENUE,
  WHATSAPP_URL,
  attributionNote,
  formatCr,
  metaStats,
  revenueData,
  storyText,
  useDeckViewerUrl,
} from "./data";

const BODY_HEIGHT = "clamp(240px, 40vh, 440px)";

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, inView };
}

function StackCard({
  index,
  category,
  title,
  action,
  progress,
  range,
  targetScale,
  children,
}: {
  index: number;
  category: string;
  title: string;
  action: ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  children: ReactNode;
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
                {category}
              </p>
              <h3
                className="mt-1 font-medium uppercase leading-tight text-[#D7E2EA]"
                style={{ fontSize: "clamp(1.1rem, 2.4vw, 2.2rem)" }}
              >
                {title}
              </h3>
            </div>
          </div>
          {action}
        </div>
        <div className="mt-4 sm:mt-6">{children}</div>
      </motion.article>
    </div>
  );
}

const panel =
  "rounded-[28px] border border-white/10 bg-[#141414] sm:rounded-[36px] md:rounded-[44px]";

function RevenueTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-2xl border border-white/15 bg-[#161616] px-4 py-3">
      <p className="text-xs text-[#D7E2EA]/60">{label}</p>
      <p className="mt-1 text-base font-semibold text-[#D7E2EA]">{formatCr(payload[0]!.value)}</p>
    </div>
  );
}

function RevenueCard() {
  const chart = useInView<HTMLDivElement>();
  return (
    <div ref={chart.ref} className={`${panel} p-3 sm:p-5`} style={{ height: BODY_HEIGHT }}>
      {chart.inView && (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueData} margin={{ top: 16, right: 16, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="pm-revenue-stroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#7621B0" />
                <stop offset="55%" stopColor="#E040C8" />
                <stop offset="100%" stopColor="#FF8A3D" />
              </linearGradient>
              <linearGradient id="pm-revenue-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#B600A8" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#B600A8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="rgba(215,226,234,0.08)" />
            <XAxis
              dataKey="month"
              tick={{ fill: "rgba(215,226,234,0.5)", fontSize: 11 }}
              tickLine={false}
              axisLine={{ stroke: "rgba(215,226,234,0.15)" }}
              interval="preserveStartEnd"
              minTickGap={16}
            />
            <YAxis
              domain={[
                (dataMin: number) => Math.max(0, Math.floor(dataMin * 0.9)),
                (dataMax: number) => Math.ceil(dataMax * 1.04),
              ]}
              tick={{ fill: "rgba(215,226,234,0.5)", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={formatCr}
              width={68}
            />
            <Tooltip content={<RevenueTooltip />} cursor={{ stroke: "rgba(215,226,234,0.25)" }} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="url(#pm-revenue-stroke)"
              strokeWidth={3}
              fill="url(#pm-revenue-fill)"
              dot={false}
              activeDot={{ r: 5, fill: "#FF8A3D", stroke: "#0C0C0C", strokeWidth: 2 }}
              isAnimationActive
              animationDuration={1600}
              animationEasing="ease-out"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

function RevenueTable() {
  return (
    // data-lenis-prevent lets the table scroll on its own under smooth scroll.
    <div
      data-lenis-prevent
      className={`${panel} overflow-y-auto px-5 py-3 sm:px-8`}
      style={{ height: BODY_HEIGHT }}
    >
      <table className="w-full border-collapse text-left text-sm text-[#D7E2EA] sm:text-base">
        <thead>
          <tr className="border-b border-white/15 text-xs uppercase tracking-widest text-[#D7E2EA]/50">
            <th className="py-2 pr-4 font-medium">Month</th>
            <th className="py-2 text-right font-medium">Revenue</th>
          </tr>
        </thead>
        <tbody>
          {revenueData.map((d) => (
            <tr key={d.month} className="border-b border-white/10">
              <td className="py-2 pr-4">{d.month}</td>
              <td className="py-2 text-right tabular-nums">{formatCr(d.revenue)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const beforeAfter = [
  {
    label: "Before BlendSkills",
    sub: "Organic baseline",
    value: BEFORE_REVENUE,
    background: "rgba(215,226,234,0.35)",
  },
  {
    label: "After BlendSkills",
    sub: "Managed, FY 2025 to FY 2026",
    value: AFTER_REVENUE,
    background: "linear-gradient(180deg, #FF8A3D 0%, #B600A8 55%, #7621B0 100%)",
  },
];

function BeforeAfterCard() {
  return (
    <div
      className={`${panel} grid grid-cols-[1fr_1.1fr] gap-4 p-4 sm:gap-8 sm:p-8`}
      style={{ height: BODY_HEIGHT }}
    >
      <div className="flex min-w-0 flex-col justify-between gap-3">
        {beforeAfter.map((b) => (
          <div key={b.label}>
            <p className="text-[0.65rem] uppercase tracking-widest text-[#D7E2EA]/55 sm:text-xs">
              {b.label}
            </p>
            <p
              className="mt-1 font-semibold leading-none text-[#D7E2EA]"
              style={{ fontSize: "clamp(1.4rem, 3.6vw, 3.25rem)" }}
            >
              {formatCr(b.value)}
            </p>
            <p className="mt-1 text-xs text-[#D7E2EA]/55 sm:text-sm">{b.sub}</p>
          </div>
        ))}
        <p
          className="hero-heading font-black leading-none"
          style={{ fontSize: "clamp(2.2rem, 6vw, 5.5rem)" }}
        >
          9.8×
        </p>
      </div>

      <div className="flex items-end justify-center gap-5 sm:gap-12">
        {beforeAfter.map((b, i) => {
          const share = (b.value / AFTER_REVENUE) * 100;
          const transition = {
            duration: 1.1,
            delay: 0.2 + i * 0.25,
            ease: [0.25, 0.1, 0.25, 1] as const,
          };
          return (
            <div
              key={b.label}
              className="flex h-full w-14 flex-col items-center gap-2 pt-6 sm:w-24 sm:pt-7 md:w-28"
            >
              {/* The value rides just above its own bar, however short. */}
              <div className="relative w-full flex-1">
                <motion.div
                  className="absolute inset-x-0 bottom-0 rounded-t-[14px] sm:rounded-t-[20px]"
                  style={{ height: `${share}%`, background: b.background, originY: 1 }}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={transition}
                />
                <motion.span
                  className="absolute inset-x-0 whitespace-nowrap text-center text-xs font-semibold text-[#D7E2EA] sm:text-sm"
                  style={{ bottom: `calc(${share}% + 6px)` }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ ...transition, delay: transition.delay + 0.7 }}
                >
                  {formatCr(b.value)}
                </motion.span>
              </div>
              <span className="text-center text-[0.6rem] uppercase tracking-widest text-[#D7E2EA]/55 sm:text-xs">
                {i === 0 ? "Before" : "After"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MetaSnapshotCard() {
  return (
    <div className="grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-3" style={{ height: BODY_HEIGHT }}>
      {metaStats.map((s) => (
        <div key={s.label} className={`${panel} flex flex-col justify-end p-3 sm:p-6`}>
          <p
            className="hero-heading font-black leading-none"
            style={{ fontSize: "clamp(1.25rem, 3.4vw, 3.25rem)" }}
          >
            {s.value}
          </p>
          <p className="mt-1.5 text-xs font-medium text-[#D7E2EA] sm:mt-2 sm:text-base">
            {s.label}
          </p>
          <p className="text-[0.65rem] text-[#D7E2EA]/50 sm:text-sm">{s.sub}</p>
        </div>
      ))}
    </div>
  );
}

function StoryCard() {
  return (
    <div className={`${panel} p-4 sm:p-8 md:p-10`}>
      <p
        className="font-light leading-normal text-[#D7E2EA] sm:leading-relaxed"
        style={{ fontSize: "clamp(0.8rem, 1.45vw, 1.25rem)" }}
      >
        {storyText}
      </p>
      <p className="mt-3 text-[0.65rem] leading-snug text-[#D7E2EA]/45 sm:mt-4 sm:text-xs sm:leading-relaxed">
        {attributionNote}
      </p>
    </div>
  );
}

export function ResultsSection() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });
  const deckUrl = useDeckViewerUrl();
  const [showTable, setShowTable] = useState(false);

  const cards: { category: string; title: string; action: ReactNode; body: ReactNode }[] = [
    {
      category: "Revenue Trend",
      title: "Revenue performance, FY 2025 to FY 2026",
      action: (
        <button type="button" onClick={() => setShowTable((v) => !v)} className={outlinePillClass}>
          {showTable ? "Show Chart" : "Monthly Figures"}
        </button>
      ),
      body: (
        <>
          {showTable ? <RevenueTable /> : <RevenueCard />}
          <p className="mt-3 px-2 text-[0.65rem] leading-relaxed text-[#D7E2EA]/45 sm:text-xs">
            Revenue managed across the full FY 2025 to FY 2026 window, seasonal dips and rebounds
            included. August 2026 was still in progress when these figures were taken.
          </p>
        </>
      ),
    },
    {
      category: "Before & After",
      title: "What structured management changed",
      action: (
        <a href={deckUrl} target="_blank" rel="noopener noreferrer" className={outlinePillClass}>
          View Deck
        </a>
      ),
      body: <BeforeAfterCard />,
    },
    {
      category: "Meta Performance Snapshot",
      title: "1 to 17 August 2026",
      action: (
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={outlinePillClass}
        >
          Free Consultation
        </a>
      ),
      body: <MetaSnapshotCard />,
    },
    {
      category: "The Story",
      title: "The story behind the numbers",
      action: (
        <Link to="/contact-us" className={outlinePillClass}>
          Contact Us
        </Link>
      ),
      body: <StoryCard />,
    },
  ];

  return (
    <section
      id="results"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-24 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <FadeIn>
        <h2
          className="hero-heading mb-12 text-center font-black uppercase leading-none tracking-tight sm:mb-16"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          Results
        </h2>
      </FadeIn>

      <div ref={listRef} className="mx-auto max-w-6xl">
        {cards.map((card, i) => (
          <StackCard
            key={card.category}
            index={i}
            category={card.category}
            title={card.title}
            action={card.action}
            progress={scrollYProgress}
            range={[i / cards.length, 1]}
            targetScale={1 - (cards.length - 1 - i) * 0.03}
          >
            {card.body}
          </StackCard>
        ))}
      </div>
    </section>
  );
}
