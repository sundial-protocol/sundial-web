import type { CSSProperties } from "react";
import Image from "next/image";
import { BitcoinLogo } from "@/components/ui/bitcoin-logo";
import { cn } from "@/lib/utils";
import styles from "./orbit.module.css";

type Planet = {
  id: string;
  /** Orbit's half-width, as a percentage of the scene's width. */
  a: number;
  /** Seconds for one lap. */
  t: number;
  /** Starting point on the lap, 0 to 1: 0 is the right end, 0.25 the front. */
  phase: number;
  /** Diameter at the front of the orbit, as a percentage of the scene's width. */
  size: number;
  /** Colours of the sunlit and shaded sides. Without them it's the Sundial logo. */
  shades?: [string, string];
};

const planets: Planet[] = [
  { id: "inner", a: 21, t: 44, phase: 0.62, size: 4.2, shades: ["#ffd98a", "#c2660a"] },
  { id: "sundial", a: 34, t: 90, phase: 0.1, size: 12.5 },
  { id: "outer", a: 47, t: 150, phase: 0.43, size: 5.6, shades: ["#e2e8f0", "#64748b"] },
];

// Rings past the last planet run off the edge of the screen.
const emptyRings = [62, 79];

/** Beams from the sun: start angle, end angle (clockwise from east), opacity. */
const beams: [number, number, number][] = [
  [203, 238, 0.55],
  [20, 52, 0.45],
  [298, 312, 0.28],
];
const BEAM_LENGTH = 1500;

const vars = (v: Record<string, string | number>) => v as CSSProperties;

function beamPoints(from: number, to: number) {
  const at = (deg: number) => {
    const rad = (deg * Math.PI) / 180;
    return `${(BEAM_LENGTH * Math.cos(rad)).toFixed(1)},${(BEAM_LENGTH * Math.sin(rad)).toFixed(1)}`;
  };
  return `0,0 ${at(from)} ${at(to)}`;
}

function Ring({ a, side }: { a: number; side: "back" | "front" }) {
  return (
    <div
      className={cn(
        styles.orbit,
        styles.ring,
        side === "back" ? styles.ringBack : styles.ringFront,
        a > 50 ? "text-foreground/25" : "text-[#f7931a]",
      )}
      style={vars({ "--a": a })}
    />
  );
}

function PlanetHalf({ planet, side }: { planet: Planet; side: "back" | "front" }) {
  const { a, t, phase, size, shades } = planet;
  return (
    <div
      className={styles.orbit}
      style={vars({ "--a": a, "--t": `${t}s`, "--phase": phase, "--size": size })}
    >
      <div className={cn(styles.half, side === "back" && styles.halfBack)}>
        <div className={styles.moveX}>
          <div className={styles.moveY}>
            {shades ? (
              <div
                className={cn(styles.body, styles.lit)}
                style={{
                  background: `linear-gradient(to right, ${shades[0]} 25%, ${shades[1]} 80%)`,
                }}
              />
            ) : (
              <Image
                src="/logo_rd.png"
                alt=""
                width={400}
                height={400}
                sizes="100px"
                loading="eager"
                className={cn(
                  styles.body,
                  styles.upright,
                  "max-w-none shadow-[0_0_28px_4px_rgba(255,183,11,0.55)]",
                )}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Side({ side }: { side: "back" | "front" }) {
  return (
    <div className={styles.system}>
      {[...planets.map((p) => p.a), ...emptyRings].map((a) => (
        <Ring key={a} a={a} side={side} />
      ))}
      {planets.map((p) => (
        <PlanetHalf key={p.id} planet={p} side={side} />
      ))}
    </div>
  );
}

export function Orbit({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="The Sundial logo orbiting a Bitcoin sun"
      className={cn(styles.scene, className)}
    >
      <svg
        viewBox="-1500 -1500 3000 3000"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[3000px] w-[3000px] max-w-none -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <defs>
          <radialGradient
            id="sunlight"
            gradientUnits="userSpaceOnUse"
            cx="0"
            cy="0"
            r="900"
          >
            <stop offset="0" stopColor="#ffb70b" />
            <stop offset="0.3" stopColor="#ffb70b" stopOpacity="0.72" />
            <stop offset="0.65" stopColor="#ffb70b" stopOpacity="0.26" />
            <stop offset="1" stopColor="#ffb70b" stopOpacity="0" />
          </radialGradient>
        </defs>
        {beams.map(([from, to, opacity]) => (
          <polygon
            key={from}
            points={beamPoints(from, to)}
            fill="url(#sunlight)"
            opacity={opacity}
          />
        ))}
      </svg>
      <Side side="back" />
      <div className={styles.sun}>
        <div className="absolute -inset-full rounded-full bg-[radial-gradient(closest-side,rgba(247,147,26,0.6)_30%,rgba(255,183,11,0.26)_50%,rgba(255,183,11,0.08)_74%,transparent)]" />
        <BitcoinLogo className="relative h-full w-full" />
      </div>
      <Side side="front" />
    </div>
  );
}
