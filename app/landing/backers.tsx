import Image from "next/image";

type Logo = { src: string; width: number; height: number };

type Backer = {
  name: string;
  caption: string;
  // Single-colour black silhouette: greyed out at rest, inverted in dark mode.
  mono: Logo;
  // Brand-colour versions shown on hover, for light and dark backgrounds.
  // Without them the mono logo just comes up to full strength.
  color?: Logo;
  colorDark?: Logo;
  // Rendered height, so wordmarks of different shapes look the same size.
  className: string;
};

const backers: Backer[] = [
  {
    name: "Draper Dragon",
    caption: "Orion Fund",
    mono: { src: "/backers/draper-dragon.png", width: 689, height: 120 },
    color: { src: "/backers/draper-dragon-color.png", width: 689, height: 120 },
    colorDark: {
      src: "/backers/draper-dragon-color-dark.png",
      width: 689,
      height: 120,
    },
    className: "h-6 md:h-7",
  },
  {
    name: "Pointer Capital",
    caption: "Lead Seed Investor",
    mono: { src: "/backers/pointer-capital.png", width: 292, height: 54 },
    className: "h-6 md:h-7",
  },
  {
    name: "Check Point",
    caption: "Powered By",
    mono: { src: "/backers/checkpoint.svg", width: 205, height: 44 },
    color: { src: "/backers/checkpoint-color.svg", width: 205, height: 44 },
    colorDark: {
      src: "/backers/checkpoint-color-dark.svg",
      width: 205,
      height: 44,
    },
    className: "h-8 md:h-9",
  },
  {
    name: "Paris Blockchain Week",
    caption: "1st Place, Institutional Track 2026",
    mono: { src: "/backers/paris-blockchain-week.svg", width: 140, height: 36 },
    className: "h-8 md:h-9",
  },
  {
    name: "Hacken",
    caption: "Audited By",
    mono: { src: "/backers/hacken.svg", width: 126, height: 13 },
    className: "h-3.5 md:h-4",
  },
];

// Enough copies that one half of the track is wider than any screen.
const COPIES = 3;
// The loop time grows with the number of logos, so adding one doesn't speed it up.
const SECONDS_PER_LOGO = 5;

const fade = "transition-opacity duration-300";

function BackerLogo({
  backer,
  className: wrapperClassName = "",
}: {
  backer: Backer;
  className?: string;
}) {
  const { name, mono, color, colorDark, className } = backer;
  const alt = `${name} logo`;

  return (
    <div className={`group/logo flex shrink-0 cursor-default flex-col items-center gap-2 px-8 md:px-14 ${wrapperClassName}`}>
      <span className="relative flex h-10 items-center">
        <Image
          src={mono.src}
          alt={alt}
          width={mono.width}
          height={mono.height}
          className={`w-auto object-contain opacity-60 dark:invert ${fade} ${
            color ? "group-hover/logo:opacity-0" : "group-hover/logo:opacity-100"
          } ${className}`}
        />
        {color && (
          <Image
            src={color.src}
            alt=""
            aria-hidden
            width={color.width}
            height={color.height}
            className={`absolute left-0 w-auto object-contain opacity-0 group-hover/logo:opacity-100 ${
              colorDark ? "dark:hidden" : ""
            } ${fade} ${className}`}
          />
        )}
        {colorDark && (
          <Image
            src={colorDark.src}
            alt=""
            aria-hidden
            width={colorDark.width}
            height={colorDark.height}
            className={`absolute left-0 hidden w-auto object-contain opacity-0 group-hover/logo:opacity-100 dark:block ${fade} ${className}`}
          />
        )}
      </span>
      <span className="whitespace-nowrap text-[13px] text-foreground/70 transition-colors group-hover/logo:text-foreground">
        {backer.caption}
      </span>
    </div>
  );
}

export function Backers() {
  const half = Array.from({ length: COPIES }, () => backers).flat();

  return (
    <section aria-label="Backers and recognition" className="pb-7 pt-6 md:pb-10 md:pt-8">
      <p className="mb-4 text-center text-sm font-medium text-foreground/80 md:mb-6">
        Backed &amp; recognized by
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
        <div
          className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:justify-center"
          style={{ animationDuration: `${half.length * SECONDS_PER_LOGO}s` }}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className={
                copy === 1
                  ? "flex motion-reduce:hidden"
                  : "flex motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6"
              }
              aria-hidden={copy === 1 ? true : undefined}
            >
              {half.map((backer, i) => (
                <BackerLogo
                  key={`${backer.name}-${i}`}
                  backer={backer}
                  // Standing still, one of each is enough.
                  className={i >= backers.length ? "motion-reduce:hidden" : ""}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
