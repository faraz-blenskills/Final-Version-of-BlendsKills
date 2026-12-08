import { brandLogos, type BrandLogo } from "../brandLogos";
import { DriftMarquee } from "./primitives";

const TILE_WIDTH = 420;
const TILE_GAP = 12;

/**
 * Two rows that strictly alternate dark and light tiles. Each holds an equal
 * number of each, so the pattern also holds where a row loops back on
 * itself. With uneven counts a row leaves out a few of the larger group;
 * row two starts on a different pair and takes the light logos from the end
 * of the list, so every logo appears in at least one row.
 */
function alternatingRows(logos: readonly BrandLogo[]): [BrandLogo[], BrandLogo[]] {
  const dark = logos.filter((b) => b.tone === "dark");
  const light = logos.filter((b) => b.tone === "light");
  const pairs = Math.min(dark.length, light.length);
  if (pairs === 0) return [[...logos], [...logos]];

  const row = (darkOffset: number, lightOffset: number) =>
    Array.from({ length: pairs }).flatMap((_, i) => [
      dark[(i + darkOffset) % dark.length]!,
      light[(i + lightOffset) % light.length]!,
    ]);
  return [row(0, 0), row(Math.floor(pairs / 2), light.length - pairs)];
}

function BrandTile({
  brand,
  hidden,
  whiteOnDark,
}: {
  brand: BrandLogo;
  hidden: boolean;
  whiteOnDark: boolean;
}) {
  const dark = brand.tone === "dark";
  return (
    <div
      aria-hidden={hidden || undefined}
      className={`group relative flex h-[270px] w-[420px] shrink-0 items-center justify-center overflow-hidden rounded-2xl ${
        dark ? "border border-white/10 bg-[#161616]" : "bg-[#EEF2F5]"
      }`}
    >
      {dark && (
        <span
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #B600A8 0%, transparent 70%)" }}
        />
      )}
      <span
        className="relative"
        style={brand.zoom ? { transform: `scale(${brand.zoom})` } : undefined}
      >
        <img
          src={brand.logo}
          alt={brand.title}
          loading="lazy"
          draggable={false}
          className="block max-h-[120px] max-w-[320px] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          // Colour artwork made for light backgrounds turns solid white.
          style={dark && whiteOnDark ? { filter: "brightness(0) invert(1)" } : undefined}
        />
      </span>
      <span
        aria-hidden
        className={`absolute bottom-5 left-6 text-xs font-medium uppercase tracking-[0.18em] ${
          dark ? "text-[#D7E2EA]/50" : "text-[#0C0C0C]/45"
        }`}
      >
        {brand.title}
      </span>
    </div>
  );
}

const brandRows = alternatingRows(brandLogos);

/**
 * The drifting logo carousel under the portfolio heroes. Shows the brands
 * we've helped to grow unless given another list; `whiteOnDark` is for
 * logos that only come in colour versions for light backgrounds.
 */
export function BrandMarquee({
  logos,
  label = "Brands we've helped to grow",
  whiteOnDark = false,
}: {
  logos?: readonly BrandLogo[];
  label?: string;
  whiteOnDark?: boolean;
}) {
  const rows = logos ? alternatingRows(logos) : brandRows;
  return (
    <DriftMarquee
      label={label}
      rows={rows}
      tileWidth={TILE_WIDTH}
      gap={TILE_GAP}
      className="flex flex-col gap-3 bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40"
      renderItem={(brand, focusable) => (
        <BrandTile brand={brand} hidden={!focusable} whiteOnDark={whiteOnDark} />
      )}
    />
  );
}
