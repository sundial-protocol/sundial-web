import Image from "next/image";

type Backer = {
  name: string;
  caption: string;
  href: string;
  src: string;
  width: number;
  height: number;
  // Rendered height, so wordmarks of different shapes look the same size.
  className: string;
};

// Logos are single-colour black silhouettes in /public/backers. They are shown
// greyed out (and inverted in dark mode), and come up to full strength on hover.
const backers: Backer[] = [
  {
    name: "Draper Dragon",
    caption: "Orion Fund",
    href: "https://www.draperdragon.com",
    src: "/backers/draper-dragon.png",
    width: 689,
    height: 120,
    className: "h-6 md:h-7",
  },
  {
    name: "Pointer Capital",
    caption: "Lead Seed Investor",
    href: "https://www.pointer.capital",
    src: "/backers/pointer-capital.png",
    width: 292,
    height: 54,
    className: "h-6 md:h-7",
  },
  {
    name: "Paris Blockchain Week",
    caption: "1st Place, Institutional Track 2026",
    href: "https://www.parisblockchainweek.com",
    src: "/backers/paris-blockchain-week.svg",
    width: 140,
    height: 36,
    className: "h-8 md:h-9",
  },
];

// Enough copies that one half of the track is wider than any screen.
const COPIES = 4;

function BackerLogo({ backer }: { backer: Backer }) {
  return (
    <a
      href={backer.href}
      target="_blank"
      rel="noopener noreferrer"
      title={`${backer.name} (${backer.caption})`}
      className="group/logo flex shrink-0 flex-col items-center gap-2 px-10 md:px-16"
    >
      <span className="flex h-10 items-center">
        <Image
          src={backer.src}
          alt={`${backer.name} logo`}
          width={backer.width}
          height={backer.height}
          className={`w-auto object-contain opacity-45 transition-opacity duration-300 group-hover/logo:opacity-90 dark:invert ${backer.className}`}
        />
      </span>
      <span className="whitespace-nowrap text-[11px] uppercase tracking-widest text-foreground/40 transition-colors group-hover/logo:text-foreground/70">
        {backer.caption}
      </span>
    </a>
  );
}

export function Backers() {
  const half = Array.from({ length: COPIES }, () => backers).flat();

  return (
    <section aria-label="Backers and recognition" className="pt-16">
      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-foreground/50">
        Backed &amp; Recognized By
      </p>
      <div
        className="group relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        }}
      >
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex"
              aria-hidden={copy === 1 ? true : undefined}
            >
              {half.map((backer, i) => (
                <BackerLogo key={`${backer.name}-${i}`} backer={backer} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
