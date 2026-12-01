/**
 * Horlogerie Dey's identity (docs/DESIGN.md §2), drawn from the transparent PNGs in `public/brand/`
 * that were cut from the supplied logo without redrawing it:
 *
 * - default: the lockup, the gold crown beside the "HORLOGERIE DEY" wordmark set in the display face;
 * - `mark`: the crown alone, where the lockup does not fit (collapsed admin rail);
 * - `emblem`: the full artwork (crown, "OR" band, "DEY"), for large, centred brand moments;
 * - `stacked`: the crown above the whole "HORLOGERIE DEY" wordmark (one size), about 155 px wide,
 *   for narrow places such as the admin sidebar, where crown and wordmark side by side do not fit.
 *
 * `tone` names the ground it sits on: `light` (surface, white) or `dark` (primary). The crown stays
 * gold on both; the wordmark and a light-ground emblem take the primary navy for contrast.
 * The wordmark is Latin on purpose (dir="ltr"), in French and Arabic alike.
 */
type Tone = 'light' | 'dark';
type Size = 'sm' | 'md' | 'lg';

const CROWN: Record<Size, string> = { sm: 'h-6', md: 'h-7 sm:h-8', lg: 'h-9 sm:h-10' };
const WORD: Record<Size, string> = {
  sm: 'text-[0.8125rem]',
  md: 'text-[0.875rem] sm:text-[1rem]',
  lg: 'text-[1.0625rem] sm:text-[1.25rem]',
};

export function Logo({
  tone = 'light',
  size = 'md',
  mark = false,
  emblem = false,
  stacked = false,
  className = '',
  alt = 'Horlogerie Dey',
}: {
  tone?: Tone;
  size?: Size;
  /** Only the crown. Size it with `className` (e.g. `h-8`). */
  mark?: boolean;
  /** The full artwork. Size it with `className` (e.g. `h-28`). */
  emblem?: boolean;
  /** Crown above the wordmark, for narrow places. */
  stacked?: boolean;
  className?: string;
  /** Empty when the surrounding link or heading already names the store. */
  alt?: string;
}) {
  if (mark || emblem) {
    const color = emblem && tone === 'light' ? 'primary' : 'gold';
    const [width, height] = emblem ? [336, 374] : [336, 207];
    return (
      <img
        src={`/brand/dey-${emblem ? 'emblem' : 'crown'}-${color}.png`}
        width={width}
        height={height}
        alt={alt}
        draggable={false}
        className={`block w-auto select-none ${className}`}
      />
    );
  }

  const textColor = tone === 'dark' ? 'text-surface' : 'text-primary';

  if (stacked) {
    return (
      <span
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        dir="ltr"
        className={`inline-flex flex-col items-start gap-2 select-none ${className}`}
      >
        <img
          src="/brand/dey-crown-gold.png"
          width={336}
          height={207}
          alt=""
          draggable={false}
          className="block h-6.5 w-auto"
        />
        <span
          dir="ltr"
          className={`font-display text-sm leading-none tracking-[0.2em] whitespace-nowrap uppercase ${textColor}`}
        >
          Horlogerie Dey
        </span>
      </span>
    );
  }

  return (
    <span
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      dir="ltr"
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
    >
      <img
        src="/brand/dey-crown-gold.png"
        width={336}
        height={207}
        alt=""
        draggable={false}
        className={`block w-auto ${CROWN[size]}`}
      />
      <span
        dir="ltr"
        className={`font-display leading-none tracking-[0.22em] whitespace-nowrap uppercase ${WORD[size]} ${textColor}`}
      >
        Horlogerie Dey
      </span>
    </span>
  );
}
