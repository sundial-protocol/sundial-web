import { LucideArrowRight } from "lucide-react";
import { Section } from "../ui/section";

const TICKS = Array.from({ length: 13 }, (_, i) => {
  const angle = (Math.PI * (i + 0.5)) / 13;
  const at = (rx: number, ry: number) =>
    `${(926 + rx * Math.cos(angle)).toFixed(1)},${(322 + ry * Math.sin(angle)).toFixed(1)}`;
  return `M${at(218, 68)}L${at(242, 75)}`;
}).join("");

/** The gnomon from the Sundial logo on its dial, with sunbeams behind it. */
function SunbeamArt() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 420"
      preserveAspectRatio="xMaxYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="hedge-beam" x1="1" y1="0" x2="0" y2="0.45">
          <stop offset="0%" stopColor="#ffb70b" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#ffb70b" stopOpacity="0.35" />
          <stop offset="85%" stopColor="#ffb70b" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="url(#hedge-beam)" className="opacity-50 md:opacity-100">
        <polygon points="1200,-140 1200,-10 380,420 40,420" opacity="0.3" />
        <polygon points="1200,-10 1200,190 700,420 380,420" opacity="0.6" />
        <polygon points="1200,190 1200,420 900,420" opacity="0.25" />
      </g>
      <g className="hidden lg:block">
        <g fill="none" stroke="#ffb70b">
          <ellipse cx="926" cy="322" rx="266" ry="83" opacity="0.55" />
          <ellipse cx="926" cy="322" rx="206" ry="64" opacity="0.3" />
          <path d={TICKS} strokeWidth="2" opacity="0.75" />
        </g>
        <g transform="translate(-191 60.5) scale(3.36 3.78)" fill="#ffb70b">
          <path d="m386.91 88.77-28-19.49h-52z" opacity="0.4" />
          <path d="m358.91 3.28-52.62 66h52.62z" />
        </g>
      </g>
    </svg>
  );
}

export default function HedgeCTA() {
  return (
    <Section className="py-12 md:pb-24">
      {/* Spans the window even where a page nests this inside padded content. */}
      <div className="mx-[calc(50%-50vw)] w-screen">
        <div className="container px-4 md:px-6">
          {/* `dark` keeps the band navy, with bright accents, in both themes. */}
          <div className="dark relative isolate overflow-hidden rounded-2xl border bg-popover text-foreground">
            <SunbeamArt />
            <div className="relative flex flex-col items-start gap-6 px-6 py-12 sm:px-10 md:max-w-[62%] md:py-20 lg:px-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.1]">
                Empowering Your Bitcoin Treasury to Be More Than Just a Hedge
              </h2>
              <p className="max-w-[540px] text-foreground/90 md:text-lg">
                Join leading institutions leveraging Sundial&apos;s secure
                infrastructure for sustainable Bitcoin yield
              </p>
              <a
                href="https://calendly.com/lewis-sundialprotocol/new-meeting"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex h-14 items-center justify-center rounded-full bg-primary px-8 text-base font-bold text-primary-foreground transition-colors hover:bg-primary/80"
              >
                Schedule a Consultation{" "}
                <LucideArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
