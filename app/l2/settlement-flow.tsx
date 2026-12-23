import Link from "next/link";
import { Section } from "@/components/ui/section";
import styles from "./settlement-flow.module.css";

/*
 * How a block settles, drawn from content/whitepaper/sundial-whitepaper-v1.md.
 * The section each step comes from is beside it below. The whitepaper settles
 * to "a UTXO L1" and does not name Bitcoin there, so the diagram doesn't either.
 */
const steps: { lane: "l1" | "both" | "l2"; title: string; text: string }[] = [
  {
    // §2.1 Deposit, §5.4 Block-level conditions
    lane: "l1",
    title: "Deposit",
    text: "A user deposits with a Layer 1 transaction. It carries an inclusion time, and the block covering that time must include it.",
  },
  {
    // Executive summary (Operators), §3.3 Scheduler
    lane: "l2",
    title: "Build a block",
    text: "Operators take turns. The one on shift receives transactions and assembles them into a block.",
  },
  {
    // §3.4 State queue, §6 Data availability
    lane: "both",
    title: "Commit",
    text: "The operator publishes the full block for anyone to read, and commits only its fixed-size header to Layer 1.",
  },
  {
    // Executive summary (The security argument), §3.4, §4
    lane: "l1",
    title: "Challenge",
    text: "The block waits out a maturity period. A verified fraud proof removes it and slashes the operator's bond.",
  },
  {
    // §1.7 Confirmed state, §3.6 Settlement, §3.7 Reserve and payout
    lane: "l1",
    title: "Settle",
    text: "A block that matures with no verified fraud proof merges into the confirmed state. Confirmed withdrawals are paid out on Layer 1.",
  },
];

const laneName = {
  l1: "On Layer 1",
  l2: "On Sundial Layer 2",
  both: "Layer 2 to Layer 1",
};

const GROUND = "fill-[#0d1730] dark:fill-[#13203f]";
const CORAL = "#ff9180";
const SUN = "#ffb70b";

/** A numbered marker matching the step list. */
function Marker({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="15" fill={SUN} stroke="#0d1730" strokeWidth="2" />
      <text
        x={x}
        y={y + 5.5}
        textAnchor="middle"
        fontSize="16"
        fontWeight="700"
        fill="#0d1730"
      >
        {n}
      </text>
    </g>
  );
}

/** A block: a header strip above a grid of transactions. */
function Block({ x, y, size }: { x: number; y: number; size: number }) {
  const pad = size * 0.1;
  const cell = (size - pad * 2 - size * 0.12) / 4;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={size}
        height={size}
        rx="4"
        className="fill-background stroke-foreground"
        strokeWidth="2"
      />
      <rect
        x={x + pad}
        y={y + pad}
        width={size - pad * 2}
        height={size * 0.14}
        fill={SUN}
      />
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x={x + pad + (i % 4) * (cell + size * 0.04)}
          y={y + size * 0.32 + Math.floor(i / 4) * (cell + size * 0.02)}
          width={cell}
          height={cell * 0.82}
          className="fill-foreground/25"
        />
      ))}
    </g>
  );
}

/** Point on the dial, in degrees from the left horizon. */
function onDial(deg: number, r: number, cx = 660, cy = 512): [number, number] {
  const a = (deg * Math.PI) / 180;
  // Rounded so the server and the browser print the same attribute.
  return [
    Math.round((cx - r * Math.cos(a)) * 10) / 10,
    Math.round((cy - r * Math.sin(a)) * 10) / 10,
  ];
}

/** Block headers waiting on the dial, oldest nearest settlement. */
function HeaderTile({ deg }: { deg: number }) {
  const [x, y] = onDial(deg, 178);
  return (
    <g transform={`translate(${x} ${y}) rotate(${deg - 90})`}>
      <rect x="-26" y="-11" width="52" height="22" rx="3" fill={SUN} />
      <path d="M-17 0H17" stroke="#0d1730" strokeWidth="2.5" />
    </g>
  );
}

function WideDiagram() {
  const label = "fill-foreground";
  return (
    <svg
      viewBox="0 0 1200 620"
      role="img"
      aria-label="Diagram of the five steps listed below. A deposit rises from Layer 1 into a Layer 2 block. The full block is published to a data availability layer and its header is committed to Layer 1, where it waits out a maturity period on a sundial. Watchers can remove it with a fraud proof. Otherwise it settles and withdrawals are paid out."
      className="hidden h-auto w-full lg:block"
      fontFamily="var(--font-roboto)"
      fontSize="18"
    >
      <defs>
        <marker
          id="flow-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0L10 5L0 10z" className="fill-foreground" />
        </marker>
        <marker
          id="flow-arrow-sun"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0L10 5L0 10z" fill={SUN} />
        </marker>
        <marker
          id="flow-arrow-coral"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0L10 5L0 10z" fill={CORAL} />
        </marker>
        <radialGradient
          id="flow-sun"
          gradientUnits="userSpaceOnUse"
          cx="660"
          cy="512"
          r="200"
        >
          <stop offset="0" stopColor={SUN} stopOpacity="0.55" />
          <stop offset="1" stopColor={SUN} stopOpacity="0.08" />
        </radialGradient>
      </defs>

      {/* Lanes */}
      <rect width="572" height="272" className="fill-primary/20" />
      <rect x="572" width="628" height="272" className="fill-secondary" />
      <rect y="272" width="1200" height="348" className={GROUND} />
      <rect y="270" width="1200" height="4" fill={SUN} />
      <text x="28" y="40" fontSize="20" fontWeight="700" className={label}>
        Sundial Layer 2
      </text>
      <text x="1172" y="40" textAnchor="end" fontSize="20" fontWeight="700" className={label}>
        Open to anyone
      </text>
      <text x="28" y="594" fontSize="20" fontWeight="700" fill="#fff">
        UTXO Layer 1
      </text>

      {/* 1. Deposit */}
      <rect
        x="70"
        y="400"
        width="170"
        height="76"
        rx="6"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
      />
      <text x="155" y="445" textAnchor="middle" fill="#fff" fontWeight="600">
        Deposit
      </text>
      <path
        d="M155 398V274"
        fill="none"
        stroke={SUN}
        strokeWidth="3"
      />
      <path
        d="M155 270V196Q155 180 171 180H396"
        fill="none"
        className="stroke-foreground"
        strokeWidth="3"
        markerEnd="url(#flow-arrow)"
      />
      <Marker n={1} x={70} y={400} />

      {/* 2. Build a block */}
      <text x="28" y="106" className={label}>
        User transactions
      </text>
      <path
        d="M182 100H396"
        fill="none"
        className="stroke-foreground"
        strokeWidth="3"
        markerEnd="url(#flow-arrow)"
      />
      <Block x={404} y={66} size={150} />
      <text x="479" y="48" textAnchor="middle" className={label} fontWeight="600">
        Operator&apos;s block
      </text>
      <Marker n={2} x={404} y={66} />

      {/* 3. Commit: full block published, header down to Layer 1 */}
      <path
        d="M560 140H684"
        fill="none"
        className="stroke-foreground"
        strokeWidth="3"
        markerEnd="url(#flow-arrow)"
      />
      <text x="628" y="126" textAnchor="middle" className={label}>
        publish
      </text>
      <rect
        x="692"
        y="92"
        width="204"
        height="96"
        rx="6"
        className="fill-background stroke-foreground"
        strokeWidth="2"
        strokeDasharray="7 5"
      />
      <text x="794" y="135" textAnchor="middle" className={label} fontWeight="600">
        Data availability layer
      </text>
      <text x="794" y="159" textAnchor="middle" className={label}>
        the full block
      </text>
      <path d="M479 220V270" className="stroke-foreground" strokeWidth="3" />
      <path
        d="M479 274V494"
        stroke={SUN}
        strokeWidth="3"
        markerEnd="url(#flow-arrow-sun)"
      />
      <text x="462" y="352" textAnchor="end" fill="#fff">
        header only,
      </text>
      <text x="462" y="376" textAnchor="end" fill="#fff">
        fixed size
      </text>
      <Marker n={3} x={479} y={272} />

      {/* 4. Challenge: the maturity period as a sundial */}
      <path d="M462 512A198 198 0 0 1 858 512Z" fill="url(#flow-sun)" />
      <path
        d="M462 512A198 198 0 0 1 858 512"
        fill="none"
        stroke={SUN}
        strokeWidth="2"
      />
      {Array.from({ length: 11 }, (_, i) => {
        const deg = 15 * (i + 1);
        const [x1, y1] = onDial(deg, 198);
        const [x2, y2] = onDial(deg, deg % 45 === 0 ? 210 : 205);
        return (
          <line
            key={deg}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={SUN}
            strokeWidth="2"
          />
        );
      })}
      <polygon
        points="652,512 668,512 660,366"
        fill="#0d1730"
        opacity="0.55"
        className={styles.shadow}
      />
      {/* The gnomon, after the sail in the Sundial mark */}
      <polygon points="622,512 690,512 676,422" fill={SUN} />
      <HeaderTile deg={34} />
      <HeaderTile deg={72} />
      <HeaderTile deg={150} />
      <text x="660" y="548" textAnchor="middle" fill="#fff" fontWeight="600">
        Maturity period
      </text>
      <text x="660" y="573" textAnchor="middle" fill="#fff" fillOpacity="0.85">
        headers wait in the state queue
      </text>
      <Marker n={4} x={660} y={314} />

      {/* Watchers and the fraud proof */}
      <path
        d="M898 140H974"
        fill="none"
        className="stroke-foreground"
        strokeWidth="3"
        markerEnd="url(#flow-arrow)"
      />
      <text x="1072" y="125" textAnchor="middle" className={label} fontWeight="600">
        Watchers
      </text>
      <text x="1072" y="150" textAnchor="middle" className={label}>
        check the block
      </text>
      <text x="1072" y="173" textAnchor="middle" className={label}>
        and its header
      </text>
      <path
        d="M1072 188V268"
        className="stroke-[#c2402a] dark:stroke-[#ff9180]"
        strokeWidth="3"
        strokeDasharray="8 6"
      />
      <path
        d="M1072 278V330Q1072 346 1056 346H806"
        fill="none"
        stroke={CORAL}
        strokeWidth="3"
        strokeDasharray="8 6"
        markerEnd="url(#flow-arrow-coral)"
      />
      <text x="930" y="332" textAnchor="middle" fill={CORAL} fontWeight="600">
        fraud proof
      </text>
      <g transform="translate(766 358) rotate(24)">
        <rect
          x="-26"
          y="-11"
          width="52"
          height="22"
          rx="3"
          fill="#0d1730"
          stroke={CORAL}
          strokeWidth="2.5"
        />
        <path
          d="M-7 -6L7 6M7 -6L-7 6"
          stroke={CORAL}
          strokeWidth="2.5"
        />
      </g>
      <text x="880" y="376" fill="#fff" fillOpacity="0.85">
        invalid block removed,
      </text>
      <text x="880" y="400" fill="#fff" fillOpacity="0.85">
        operator&apos;s bond slashed
      </text>

      {/* 5. Settle */}
      <path
        d="M860 496H946"
        stroke={SUN}
        strokeWidth="3"
        markerEnd="url(#flow-arrow-sun)"
      />
      <rect x="954" y="456" width="196" height="80" rx="6" fill={SUN} />
      <text x="1052" y="491" textAnchor="middle" fill="#0d1730" fontWeight="700">
        Confirmed state
      </text>
      <text x="1052" y="516" textAnchor="middle" fill="#0d1730">
        withdrawals paid
      </text>
      <Marker n={5} x={954} y={456} />
    </svg>
  );
}

/** Each step's picture for the vertical layout, drawn in a 96 x 96 box. */
const tilePictures = [
  <g key="deposit" stroke="#fff" strokeWidth="3" fill="none">
    <rect x="22" y="52" width="52" height="24" rx="4" />
    <path d="M48 46V20M38 30L48 20L58 30" stroke={SUN} />
  </g>,
  <Block key="block" x={22} y={22} size={52} />,
  <g key="commit">
    <rect x="22" y="14" width="52" height="16" fill={SUN} stroke="#0d1730" strokeWidth="2" />
    <path d="M48 36V78M38 68L48 78L58 68" stroke={SUN} strokeWidth="3" fill="none" />
  </g>,
  <g key="challenge">
    <path d="M14 70A34 34 0 0 1 82 70Z" fill={SUN} fillOpacity="0.3" stroke={SUN} strokeWidth="2" />
    <polygon points="36,70 56,70 52,42" fill={SUN} />
    <path d="M70 22L80 32M80 22L70 32" stroke={CORAL} strokeWidth="3" />
  </g>,
  <g key="settle">
    <rect x="20" y="28" width="56" height="42" rx="4" fill={SUN} />
    <path d="M36 49L45 58L61 40" stroke="#0d1730" strokeWidth="4" fill="none" />
  </g>,
];

export function SettlementFlow() {
  return (
    <Section className="mx-auto w-full max-w-6xl px-4 md:px-6">
      <div className="max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          How a block settles
        </h2>
        <p className="mt-4 text-lg text-foreground/80">
          Sundial&apos;s Layer 2 is an optimistic rollup. Transactions run off
          Layer 1, and fraud proofs verified on Layer 1 keep invalid blocks out
          of the confirmed state.
        </p>
      </div>

      <figure className="mt-10">
        <div className="overflow-hidden rounded-lg">
          <WideDiagram />
        </div>

        <ol className="lg:mt-8 lg:grid lg:grid-cols-5 lg:gap-6">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-[96px_1fr] gap-5 lg:block"
            >
              <svg
                viewBox="0 0 96 96"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="col-start-1 row-start-1 h-full w-24 lg:hidden"
              >
                {step.lane !== "l1" && (
                  <rect width="96" height="97" className="fill-primary/20" />
                )}
                {step.lane !== "l2" && (
                  <rect
                    y={step.lane === "both" ? 48 : -1}
                    width="96"
                    height={step.lane === "both" ? 49 : 98}
                    className={GROUND}
                  />
                )}
              </svg>
              <svg
                viewBox="0 0 96 96"
                aria-hidden="true"
                className="col-start-1 row-start-1 h-24 w-24 self-center lg:hidden"
              >
                {tilePictures[i]}
              </svg>
              <div className="py-6 lg:py-0">
                <h3 className="text-xl font-semibold">
                  {i + 1}. {step.title}
                </h3>
                <p className="text-sm font-medium text-muted-foreground">
                  {laneName[step.lane]}
                </p>
                <p className="mt-2 text-pretty text-base text-foreground/80">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <figcaption className="mt-8 text-base text-foreground/80">
          The protocol as specified in the{" "}
          <Link
            href="/resources/whitepaper"
            className="inline-block py-2 font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:decoration-4"
          >
            Sundial whitepaper, version 1.0
          </Link>
          .
        </figcaption>
      </figure>
    </Section>
  );
}
