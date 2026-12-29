import { BitcoinSymbol } from "@/components/ui/bitcoin-logo";

const COLUMNS = 10;
const CELL = 40;
const SIZE = COLUMNS * CELL;
/** The two marks that are lit, as positions in the field of 100. */
const LIT = [36, 37];

/** 100 coins, each 1% of all bitcoin: 98 dark, 2 lit. */
function CoinField() {
  const at = (i: number) => ({
    x: (i % COLUMNS) * CELL + CELL / 2,
    y: Math.floor(i / COLUMNS) * CELL + CELL / 2,
  });
  const glow = at(LIT[0]);

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      role="img"
      aria-label="A field of 100 bitcoin marks. 98 are dark and 2 are lit."
      className="h-auto w-full overflow-visible"
    >
      <defs>
        <g id="problem-coin">
          <BitcoinSymbol x={-8.5} y={-8.5} width={17} height={17} />
        </g>
        <radialGradient id="problem-glow">
          <stop offset="0" stopColor="#f7931a" stopOpacity="0.6" />
          <stop offset="0.45" stopColor="#f7931a" stopOpacity="0.16" />
          <stop offset="1" stopColor="#f7931a" stopOpacity="0" />
        </radialGradient>
      </defs>
      {Array.from({ length: COLUMNS * COLUMNS }, (_, i) => {
        if (LIT.includes(i)) return null;
        const { x, y } = at(i);
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r="15.5" className="fill-white/[0.05] stroke-white/20" />
            <use href="#problem-coin" className="text-white/25" />
          </g>
        );
      })}
      <circle
        cx={glow.x + CELL / 2}
        cy={glow.y}
        r={CELL * 2.6}
        fill="url(#problem-glow)"
      />
      {LIT.map((i) => {
        const { x, y } = at(i);
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r="15.5" fill="#f7931a" />
            <use href="#problem-coin" className="text-white" />
          </g>
        );
      })}
    </svg>
  );
}

export function Problem() {
  return (
    // `dark` switches the colour tokens inside, so this section stays night-dark
    // in both themes.
    <section className="dark bg-[#0a1122] text-foreground">
      <div className="container px-4 py-16 md:px-6 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <p className="font-galano text-lg font-medium text-primary">
              The problem
            </p>
            <h2 className="mt-3 text-[clamp(2.75rem,6.2vw,5.5rem)] font-bold leading-[1.02] tracking-tight">
              98% of Bitcoin earns nothing.
            </h2>
            <p className="mt-6 max-w-[38rem] text-lg text-foreground/80 md:text-xl">
              Hundreds of millions of dollars are lost every year to bridge
              exploits and poor wrappers. Institutions want yield, but DeFi
              demands unacceptable risk.
            </p>
            <div className="mt-10 border-t border-white/20 pt-8 sm:flex sm:items-center sm:gap-8">
              <p className="font-galano text-6xl font-bold tracking-tight text-primary md:text-7xl">
                $292M+
              </p>
              <p className="mt-3 max-w-[16rem] text-lg text-foreground/80 sm:mt-0">
                Lost in a single bridge exploit (Kelp DAO)
              </p>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[34rem]">
            <CoinField />
          </div>
        </div>
        <p className="mt-16 max-w-[52rem] font-galano text-2xl font-medium leading-snug md:mt-20 md:text-4xl">
          The clients are ready. The yield is missing.{" "}
          <span className="text-primary">Sundial is the solution.</span>
        </p>
      </div>
    </section>
  );
}
