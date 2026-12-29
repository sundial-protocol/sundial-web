import { BitcoinLogo } from "@/components/ui/bitcoin-logo";

/*
 * One picture per product, each showing only what the product's own text says.
 * They run from night to noon: Alchemy, then Dawn, then Solstice.
 * All share a 560 x 420 box, with type large enough to read at phone width.
 */
const NAVY = "#0d1730";
const SUN = "#ffb70b";
const FIRE = "#ff7a2f";
const ICE = "#7cc8ff";

function Picture({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 560 420"
      role="img"
      aria-label={label}
      className="block h-auto w-full"
      fontFamily="var(--font-roboto)"
      fontSize="22"
    >
      {children}
    </svg>
  );
}

function ArrowHead({ id, className }: { id: string; className: string }) {
  return (
    <marker
      id={id}
      viewBox="0 0 10 10"
      refX="8"
      refY="5"
      markerWidth="6"
      markerHeight="6"
      orient="auto-start-reverse"
    >
      <path d="M0 0L10 5L0 10z" className={className} />
    </marker>
  );
}

/** One BTC vault, split into a senior claim (ICE) and a junior one (FIRE). */
export function AlchemyPicture() {
  return (
    <Picture label="A shared Bitcoin vault splits into two claims: ICE, the senior claim, whose liabilities are met first, and FIRE, the junior claim, which takes the residual upside.">
      <defs>
        <linearGradient id="alchemy-ice" x1="0" x2="1">
          <stop offset="0" stopColor={SUN} />
          <stop offset="1" stopColor={ICE} />
        </linearGradient>
        <linearGradient id="alchemy-fire" x1="0" x2="1">
          <stop offset="0" stopColor={SUN} />
          <stop offset="1" stopColor={FIRE} />
        </linearGradient>
      </defs>
      <rect
        width="560"
        height="420"
        className="fill-[#0d1730] dark:fill-[#13203f]"
      />
      <path
        d="M177 100C260 100 260 44 331 44V188C260 188 260 210 177 210Z"
        fill="url(#alchemy-ice)"
      />
      <path
        d="M177 214C260 214 260 232 331 232V376C260 376 260 320 177 320Z"
        fill="url(#alchemy-fire)"
      />
      <rect x="28" y="100" width="150" height="220" fill={SUN} />
      <BitcoinLogo x={67} y={136} width={72} height={72} />
      <g textAnchor="middle" fill={NAVY} fontWeight="700">
        <text x="103" y="250">
          Shared
        </text>
        <text x="103" y="278">
          BTC vault
        </text>
      </g>
      <rect x="330" y="44" width="206" height="144" fill={ICE} />
      <rect x="330" y="232" width="206" height="144" fill={FIRE} />
      <g fill={NAVY}>
        <text x="350" y="92" fontSize="34" fontWeight="700">
          ICE
        </text>
        <text x="350" y="126">
          Senior claim
        </text>
        <text x="350" y="156">
          Met first
        </text>
        <text x="350" y="280" fontSize="34" fontWeight="700">
          FIRE
        </text>
        <text x="350" y="314">
          Junior claim
        </text>
        <text x="350" y="344">
          Residual upside
        </text>
      </g>
    </Picture>
  );
}

/** BTC goes into its own locker and comes back as BTC, without leaving Bitcoin. */
export function DawnPicture() {
  return (
    <Picture label="Inside a boundary labelled Bitcoin, your BTC goes into its own locker script and comes back with yield, also in BTC.">
      <defs>
        <ArrowHead id="dawn-arrow" className="fill-foreground" />
        <linearGradient id="dawn-sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={SUN} />
          <stop offset="0.75" stopColor="#f7931a" />
        </linearGradient>
      </defs>
      {/* The sun coming over the horizon */}
      <g stroke="#f7931a" strokeWidth="3" opacity="0.55">
        {[20, 40, 60, 80, 100, 120, 140, 160].map((deg) => {
          const a = (deg * Math.PI) / 180;
          const at = (r: number) => [
            Math.round(280 - r * Math.cos(a)),
            Math.round(420 - r * Math.sin(a)),
          ];
          const [x1, y1] = at(150);
          const [x2, y2] = at(172);
          return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>
      <circle cx="280" cy="420" r="136" fill="url(#dawn-sun)" />

      <rect
        x="24"
        y="30"
        width="512"
        height="210"
        rx="10"
        className="fill-background stroke-foreground"
        strokeWidth="3"
      />
      <BitcoinLogo x={44} y={48} width={28} height={28} />
      <text x="82" y="70" className="fill-foreground" fontWeight="700">
        Bitcoin
      </text>

      <circle cx="108" cy="140" r="26" fill="#f7931a" />
      <g fill="none" className="stroke-foreground" strokeWidth="3">
        <path d="M144 140H216" markerEnd="url(#dawn-arrow)" />
        <path d="M344 140H410" markerEnd="url(#dawn-arrow)" />
        <path d="M258 116V104A22 22 0 0 1 302 104V116" />
        <rect x="228" y="116" width="104" height="56" rx="5" />
      </g>
      <circle cx="280" cy="144" r="13" fill="#f7931a" />
      <circle cx="446" cy="140" r="26" fill="#f7931a" />
      <circle cx="486" cy="140" r="13" fill={SUN} />
      <g textAnchor="middle" className="fill-foreground">
        <text x="108" y="212">
          Your BTC
        </text>
        <text x="280" y="212">
          Its own locker
        </text>
        <text x="454" y="212">
          BTC + yield
        </text>
      </g>
    </Picture>
  );
}

/** BTC in, receipt token out in one transaction; yield as a rising ratio. */
export function SolsticePicture() {
  return (
    <Picture label="In one transaction, BTC goes into the vault and a receipt token comes out. Below, an illustrative line shows the claim ratio rising over time.">
      <defs>
        <ArrowHead id="solstice-arrow" className="fill-[#0d1730]" />
      </defs>
      <rect width="560" height="420" fill={SUN} />
      <g fill={NAVY}>
        <circle cx="78" cy="84" r="34" fill="#fff" />
        <BitcoinLogo x={50} y={56} width={56} height={56} />
        <g stroke={NAVY} strokeWidth="3" fill="none">
          <path d="M122 84H190" markerEnd="url(#solstice-arrow)" />
          <path d="M362 84H430" markerEnd="url(#solstice-arrow)" />
        </g>
        <rect x="202" y="46" width="152" height="76" rx="6" />
        <text x="278" y="92" textAnchor="middle" fill={SUN} fontWeight="700">
          Vault
        </text>
        <path d="M444 50H520V118L507 109L494 118L482 109L469 118L457 109L444 118Z" fill="#fff" stroke={NAVY} strokeWidth="3" />
        <path d="M458 70H506M458 87H492" stroke={NAVY} strokeWidth="3" />
        <text x="78" y="154" textAnchor="middle">
          BTC in
        </text>
        <text x="482" y="154" textAnchor="middle">
          Receipt out
        </text>
        <text x="278" y="154" textAnchor="middle" fontWeight="700">
          One transaction
        </text>

        <path d="M40 372L40 350C210 346 380 296 520 214V372Z" fill="#fff" opacity="0.45" />
        <path
          d="M40 350C210 346 380 296 520 214"
          fill="none"
          stroke={NAVY}
          strokeWidth="5"
        />
        <path d="M40 372H520" stroke={NAVY} strokeWidth="2" />
        <text x="40" y="246" fontWeight="700">
          Claim ratio
        </text>
        <text x="40" y="274">
          illustration
        </text>
        <text x="520" y="402" textAnchor="end">
          Time
        </text>
      </g>
    </Picture>
  );
}
