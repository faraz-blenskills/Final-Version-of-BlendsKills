import { brandLogos, type BrandLogo } from "../brandLogos";
import { DriftMarquee } from "../video-portfolio/primitives";

const TILE_WIDTH = 420;
const TILE_GAP = 12;

const darkBrands = brandLogos.filter((b) => b.tone === "dark");
const lightBrands = brandLogos.filter((b) => b.tone === "light");

/**
 * A row that strictly alternates dark and light tiles. It holds an equal
 * number of each, so the pattern also holds where the row loops back on
 * itself. With uneven counts a row leaves out a few of the larger group;
 * the offsets let row two pick up the brands row one left out.
 */
function alternatingRow(darkOffset: number, lightOffset: number): BrandLogo[] {
  const count = Math.min(darkBrands.length, lightBrands.length);
  if (count === 0) return brandLogos;
  return Array.from({ length: count }).flatMap((_, i) => [
    darkBrands[(i + darkOffset) % darkBrands.length]!,
    lightBrands[(i + lightOffset) % lightBrands.length]!,
  ]);
}

const pairs = Math.min(darkBrands.length, lightBrands.length);
const rowOne = alternatingRow(0, 0);
// Starts on a different pair, and takes the light brands from the end of
// the list so every brand appears in at least one row.
const rowTwo = alternatingRow(Math.floor(pairs / 2), lightBrands.length - pairs);

function BrandTile({ brand, hidden }: { brand: BrandLogo; hidden: boolean }) {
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

export function BrandMarquee() {
  return (
    <DriftMarquee
      label="Brands we've helped to grow"
      rows={[rowOne, rowTwo]}
      tileWidth={TILE_WIDTH}
      gap={TILE_GAP}
      className="flex flex-col gap-3 bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40"
      renderItem={(brand, focusable) => <BrandTile brand={brand} hidden={!focusable} />}
    />
  );
}
