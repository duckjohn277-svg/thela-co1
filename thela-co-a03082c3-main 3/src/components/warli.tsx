import { cn } from "@/lib/utils";

/**
 * Hand-drawn Warli-inspired motifs used as decorative accents.
 * All motifs inherit `currentColor` so they can be tinted with design tokens.
 */

type MotifProps = { className?: string };

function Dancer({ x = 0, flip = false }: { x?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 0) ${flip ? "scale(-1 1)" : ""}`}>
      <circle cx="0" cy="-16" r="3.4" />
      <path d="M0 -12.6 L-5 -4 L0 -12.6 L5 -4 M0 -12.6 L-7 -18 M0 -12.6 L7 -19 M-5 -4 L-8 6 M5 -4 L8 6" />
    </g>
  );
}

function Drummer({ x = 0 }: { x?: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <circle cx="0" cy="-17" r="3.4" />
      <path d="M0 -13.6 L-4.5 -5 L0 -13.6 L4.5 -5 M-4.5 -5 L-7 6 M4.5 -5 L7 6 M0 -13 L-8 -9 M0 -13 L8 -9" />
      <ellipse cx="0" cy="-6" rx="5.2" ry="3.4" />
    </g>
  );
}

function Tree({ x = 0 }: { x?: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M0 6 L0 -14 M0 -8 L-6 -14 M0 -10 L6 -16 M0 -12 L-5 -20 M0 -13 L5 -21" />
      <circle cx="0" cy="-22" r="5.5" />
    </g>
  );
}

function Bird({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return <path d={`M${x - 5} ${y} q5 -4 5 0 q0 -4 5 0`} transform="translate(0 -22)" />;
}

function Hut({ x = 0 }: { x?: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-9 6 L-9 -6 L0 -14 L9 -6 L9 6 Z M-3 6 L-3 -2 L3 -2 L3 6" />
    </g>
  );
}

function Cart({ x = 0 }: { x?: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-12 0 L8 0 L8 -7 L-12 -7 Z M8 -3 L15 -3" />
      <circle cx="-7" cy="4" r="4" />
      <circle cx="3" cy="4" r="4" />
      <path d="M-16 -7 L-16 -14 M-16 -14 L-12 -18" />
      <circle cx="-16" cy="-21" r="3" />
    </g>
  );
}

function Pot({ x = 0 }: { x?: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-5 -8 L5 -8 M-6 -7 q-3 8 6 8 q9 0 6 -8" />
    </g>
  );
}

/** A repeating village procession strip. */
export function WarliFrieze({
  className,
  animated = false,
}: MotifProps & { animated?: boolean }) {
  const band = (
    <svg
      viewBox="0 0 320 40"
      width="320"
      height="40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-10 w-[320px] shrink-0"
    >
      <g transform="translate(0 30)">
        <Dancer x={12} />
        <Dancer x={34} flip />
        <Drummer x={58} />
        <Tree x={84} />
        <Bird x={96} y={-6} />
        <Hut x={112} />
        <Dancer x={136} />
        <Cart x={172} />
        <Pot x={198} />
        <Dancer x={214} flip />
        <Drummer x={238} />
        <Tree x={264} />
        <Bird x={278} y={-8} />
        <Dancer x={296} />
      </g>
    </svg>
  );

  return (
    <div className={cn("w-full min-w-0 overflow-hidden text-brass/50", className)} aria-hidden="true">
      <div className={cn("flex w-max", animated && "animate-warli-walk")}>
        {band}
        {band}
        {band}
        {band}
        {band}
        {band}
      </div>
    </div>
  );
}

/** A small ornament for section headings. */
export function WarliOrnament({ className }: MotifProps) {
  return (
    <svg
      viewBox="0 0 160 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-9 w-40 text-copper", className)}
    >
      <g transform="translate(0 30)">
        <path d="M0 -8 L46 -8" opacity="0.6" />
        <path d="M114 -8 L160 -8" opacity="0.6" />
        <Dancer x={60} />
        <Drummer x={80} />
        <Dancer x={100} flip />
      </g>
    </svg>
  );
}

/** Corner flourish: tree + birds. */
export function WarliCorner({ className }: MotifProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-28 w-28 text-brass/35", className)}
    >
      <g transform="translate(50 100)">
        <Tree x={0} />
        <Bird x={30} y={-30} />
        <Bird x={48} y={-46} />
        <Dancer x={-30} />
      </g>
    </svg>
  );
}

/** A single motif used as an inline icon. */
export function WarliIcon({
  variant,
  className,
  style,
}: MotifProps & {
  variant: "dancer" | "drummer" | "pot" | "hut" | "cart" | "tree";
  style?: React.CSSProperties;
}) {
  const map = {
    dancer: <Dancer x={0} />,
    drummer: <Drummer x={0} />,
    pot: <Pot x={0} />,
    hut: <Hut x={0} />,
    cart: <Cart x={4} />,
    tree: <Tree x={0} />,
  };
  return (
    <svg
      viewBox="-24 -34 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={style}
      className={cn("h-10 w-10 text-brass", className)}
    >
      {map[variant]}
    </svg>
  );
}


/** Copper filigree divider used above section titles. */
export function WarliDivider({ className }: MotifProps) {
  return (
    <svg
      viewBox="0 0 260 34"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      aria-hidden="true"
      className={cn("h-8 w-64 text-copper", className)}
    >
      <path d="M4 22 q26 -12 52 0 q26 12 52 0" opacity="0.7" />
      <path d="M152 22 q26 -12 52 0 q26 12 52 0" opacity="0.7" />
      <path d="M118 20 l12 -12 l12 12 l-12 12 Z" />
      <path d="M130 4 v-2 M130 32 v2 M112 20 h-8 M148 20 h8" opacity="0.8" />
      <circle cx="130" cy="20" r="2.4" />
    </svg>
  );
}

/**
 * The large hand-drawn village scene used on the paper "Our Story" band:
 * tree, hut, cattle, birds and a lantern-lit thela cart.
 */
export function WarliScene({ className }: MotifProps) {
  return (
    <svg
      viewBox="0 0 520 300"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-auto w-full text-paper-foreground/85", className)}
    >
      {/* ground */}
      <path d="M8 268 q120 -10 250 -2 q140 8 254 -4" opacity="0.45" />

      {/* big tree */}
      <g transform="translate(96 268)">
        <path d="M0 0 L0 -120" />
        <path d="M0 -46 L-34 -76 M0 -62 L34 -92 M0 -84 L-28 -116 M0 -96 L26 -128 M0 -110 L-14 -132" />
        <circle cx="0" cy="-150" r="30" />
        <circle cx="-32" cy="-126" r="17" />
        <circle cx="34" cy="-132" r="19" />
      </g>

      {/* hut */}
      <g transform="translate(56 268) scale(2.1)">
        <Hut x={0} />
      </g>

      {/* cattle */}
      <g transform="translate(150 262)" strokeWidth="1.3">
        <path d="M-18 0 v-14 h34 v14 M-18 -14 l-8 -8 M-26 -22 l-6 -6 M-32 -28 l-4 6 M-14 0 v8 M10 0 v8 M-4 0 v8 M2 0 v8 M16 -14 l8 -10" />
      </g>

      {/* family walking */}
      <g transform="translate(200 268)" strokeWidth="1.4">
        <g transform="scale(1.5)">
          <Dancer x={0} />
        </g>
        <g transform="scale(1)">
          <Drummer x={26} />
        </g>
        <g transform="scale(0.75) translate(60 0)">
          <Dancer x={0} flip />
        </g>
      </g>

      {/* birds */}
      <g strokeWidth="1.2" opacity="0.8">
        <Bird x={250} y={-160} />
        <Bird x={286} y={-190} />
        <Bird x={320} y={-152} />
        <Bird x={430} y={-206} />
      </g>

      {/* the thela cart with a canopy of lights */}
      <g transform="translate(400 250)">
        <path d="M-70 0 h116 v-34 h-116 Z" />
        <path d="M-70 -34 l16 -22 h84 l16 22" />
        <path d="M-54 -56 v-16 M46 -56 v-16 M-54 -72 h100" />
        <path d="M-46 -60 v8 M-24 -62 v10 M0 -60 v8 M24 -62 v10 M42 -60 v8" opacity="0.8" />
        <circle cx="-46" cy="-50" r="2.6" />
        <circle cx="-24" cy="-49" r="2.6" />
        <circle cx="0" cy="-50" r="2.6" />
        <circle cx="24" cy="-49" r="2.6" />
        <circle cx="42" cy="-50" r="2.6" />
        <circle cx="-44" cy="12" r="12" />
        <circle cx="24" cy="12" r="12" />
        <path d="M-44 0 v24 M-56 12 h24 M24 0 v24 M12 12 h24" opacity="0.6" />
        <path d="M46 -20 h22" />
        {/* customers at the cart */}
        <g transform="translate(88 18)">
          <Dancer x={0} />
          <Dancer x={20} flip />
        </g>
      </g>

      {/* small shrubs */}
      <g opacity="0.6" strokeWidth="1.2">
        <path d="M300 268 q6 -14 12 0 M316 268 q5 -10 10 0 M470 268 q7 -16 14 0" />
      </g>
    </svg>
  );
}

/**
 * Warli figures that float over the hero, as in the reference artwork.
 * Purely decorative.
 */
export function WarliFloaters({ className }: MotifProps) {
  const figures = [
    { top: "11%", left: "21%", size: 96, delay: "0s", variant: "dancer" },
    { top: "7%", left: "31%", size: 82, delay: "1.4s", variant: "drummer" },
    { top: "13%", left: "39%", size: 74, delay: "2.6s", variant: "drummer" },
    { top: "6%", left: "49%", size: 100, delay: "0.8s", variant: "dancer" },
    { top: "57%", left: "33%", size: 108, delay: "2s", variant: "drummer" },
    { top: "65%", left: "43%", size: 86, delay: "3.2s", variant: "dancer" },
    { top: "80%", left: "27%", size: 96, delay: "1.1s", variant: "drummer" },
    { top: "24%", left: "57%", size: 70, delay: "2.9s", variant: "dancer" },
  ] as const;

  return (
    <div className={cn("pointer-events-none absolute inset-0", className)} aria-hidden="true">
      {figures.map((f, i) => (
        <span
          key={i}
          className="animate-lantern absolute block text-paper/85 drop-shadow-[0_0_14px_rgba(0,0,0,0.6)]"
          style={{ top: f.top, left: f.left, animationDelay: f.delay }}
        >
          <WarliIcon
            variant={f.variant}
            className="text-current"
            style={{ height: f.size, width: f.size }}
          />
        </span>
      ))}
    </div>
  );
}

