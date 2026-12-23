/**
 * The four pillar illustrations. They share one frame: the solid orange line is
 * Bitcoin, the solid yellow line above it is the eUTXO layer. Each picture shows
 * what that pillar does on or between those lines. The lines run past the
 * viewBox so that neighbouring tiles join up.
 *
 * Only draw what the pillar's own text says.
 */
import { BitcoinLogo } from "@/components/ui/bitcoin-logo";

const TOP = 62;
const BOTTOM = 172;
const YELLOW = "#ffb70b";
const ORANGE = "#f7931a";

function Frame({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 400 230"
      aria-hidden="true"
      className="h-auto w-full overflow-visible"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="-900" x2="1300" y1={TOP} y2={TOP} stroke={YELLOW} strokeWidth="3" />
      <line x1="-900" x2="1300" y1={BOTTOM} y2={BOTTOM} stroke={ORANGE} strokeWidth="3" />
      <Label x={0} y={TOP - 34}>
        {label}
      </Label>
      <Label x={0} y={BOTTOM + 34}>
        Bitcoin
      </Label>
      {children}
    </svg>
  );
}

function Label({
  children,
  ...props
}: React.ComponentProps<"text">) {
  return (
    <text
      className="fill-foreground/75 font-roboto"
      fontSize="15"
      stroke="none"
      {...props}
    >
      {children}
    </text>
  );
}

function Coin({ x, y, r = 19 }: { x: number; y: number; r?: number }) {
  return <BitcoinLogo x={x - r} y={y - r} width={r * 2} height={r * 2} />;
}

/** A tokenized position: a yellow hexagon, unlike any coin. */
function Token({
  x,
  y,
  r = 19,
  ghost,
}: {
  x: number;
  y: number;
  r?: number;
  ghost?: boolean;
}) {
  const points = Array.from({ length: 6 }, (_, i) => {
    const a = ((i * 60 - 90) * Math.PI) / 180;
    return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return (
    <polygon
      points={points}
      strokeWidth="2.5"
      strokeDasharray={ghost ? "4 6" : undefined}
      className={ghost ? "fill-secondary stroke-foreground/60" : "stroke-foreground"}
      fill={ghost ? undefined : YELLOW}
    />
  );
}

function Arrow({ d, head }: { d: string; head: string }) {
  return (
    <g className="stroke-foreground" strokeWidth="2.5">
      <path d={d} />
      <path d={head} />
    </g>
  );
}

function Check({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="17" className="fill-foreground" />
      <path d="M-7 0.5 L-2 6 L7.5 -5" className="stroke-background" strokeWidth="3" />
    </g>
  );
}

/** Many transactions on the L2, settled to Bitcoin as one, by a checked proof. */
export function LayerTwoArt() {
  const blocks = Array.from({ length: 15 }, (_, i) => 128 + i * 16);
  return (
    <Frame label="Sundial L2">
      {blocks.map((x) => (
        <rect
          key={x}
          x={x}
          y={TOP - 13}
          width="10"
          height="26"
          rx="2"
          fill={YELLOW}
          className="stroke-secondary"
          strokeWidth="2"
        />
      ))}
      <path
        d={`M131 ${TOP + 22} L236 ${TOP + 52} M357 ${TOP + 22} L252 ${TOP + 52}`}
        className="stroke-foreground/50"
        strokeWidth="2"
      />
      <Arrow
        d={`M244 ${TOP + 56} V${BOTTOM - 24}`}
        head={`M237 ${BOTTOM - 31} L244 ${BOTTOM - 23} L251 ${BOTTOM - 31}`}
      />
      <Check x={244} y={TOP + 48} />
      <Label x={274} y={TOP + 60}>
        Fraud-proof
      </Label>
      <Label x={274} y={TOP + 79}>
        settlement
      </Label>
      <rect
        x="226"
        y={BOTTOM - 18}
        width="36"
        height="36"
        rx="4"
        fill={ORANGE}
        className="stroke-secondary"
        strokeWidth="2"
      />
    </Frame>
  );
}

/** BTC stays locked on Bitcoin; its token is minted above; the key isn't handed over. */
export function LockerArt() {
  return (
    <Frame label="eUTXO layer">
      <path
        d={`M212 ${BOTTOM - 26} V${BOTTOM - 38} a18 18 0 0 1 36 0 V${BOTTOM - 26}`}
        className="stroke-foreground"
        strokeWidth="5"
      />
      <rect
        x="200"
        y={BOTTOM - 28}
        width="60"
        height="54"
        rx="7"
        className="fill-foreground"
      />
      <Coin x={230} y={BOTTOM - 1} r={17} />
      <Arrow
        d={`M230 ${BOTTOM - 66} V${TOP + 32}`}
        head={`M223 ${TOP + 38} L230 ${TOP + 30} L237 ${TOP + 38}`}
      />
      <Token x={230} y={TOP} r={21} />
      <Label x={262} y={TOP - 14}>
        Minted
      </Label>
      <g
        transform={`translate(312 ${BOTTOM - 44})`}
        className="stroke-foreground"
        strokeWidth="3.5"
      >
        <circle r="9" />
        <path d="M9 0 H40 M31 0 V8 M39 0 V9" />
      </g>
      <Label x={302} y={BOTTOM - 64}>
        Your keys
      </Label>
    </Frame>
  );
}

/** A token's life on the eUTXO layer: minted, managed, redeemed. */
export function TokenArt() {
  return (
    <Frame label="eUTXO layer">
      <Token x={152} y={TOP} r={21} ghost />
      <Token x={250} y={TOP} r={21} />
      <Token x={348} y={TOP} r={21} ghost />
      {["Mint", "Manage", "Redeem"].map((step, i) => (
        <Label key={step} x={152 + i * 98} y={TOP + 48} textAnchor="middle">
          {step}
        </Label>
      ))}
    </Frame>
  );
}

/** Bitcoin crossing both ways, checked by proofs. The same coin on both lines: nothing is wrapped. */
export function BridgeArt() {
  return (
    <Frame label="eUTXO layer">
      <Coin x={208} y={BOTTOM} />
      <Coin x={208} y={TOP} />
      <Coin x={288} y={BOTTOM} />
      <Coin x={288} y={TOP} />
      <Arrow
        d={`M208 ${BOTTOM - 28} V${TOP + 32}`}
        head={`M201 ${TOP + 38} L208 ${TOP + 30} L215 ${TOP + 38}`}
      />
      <Arrow
        d={`M288 ${TOP + 28} V${BOTTOM - 32}`}
        head={`M281 ${BOTTOM - 38} L288 ${BOTTOM - 30} L295 ${BOTTOM - 38}`}
      />
      <Check x={248} y={(TOP + BOTTOM) / 2} />
      <Label x={312} y={(TOP + BOTTOM) / 2 - 4}>
        Verifiable
      </Label>
      <Label x={312} y={(TOP + BOTTOM) / 2 + 15}>
        state proofs
      </Label>
    </Frame>
  );
}
