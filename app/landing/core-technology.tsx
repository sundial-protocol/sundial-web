import Link from "next/link";
import { LucideArrowRight } from "lucide-react";
import { BridgeArt, LayerTwoArt, LockerArt, TokenArt } from "./pillar-art";

type Pillar = {
  art: React.ComponentType;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
};

const pillars: Pillar[] = [
  {
    art: LayerTwoArt,
    eyebrow: "Sundial-built from the ground up",
    title: "Bitcoin Layer-2",
    description:
      "1,000+ TPS benchmarked under load, with fraud-proof settlement back to Bitcoin L1.",
    href: "/l2",
  },
  {
    art: LockerArt,
    eyebrow: "Sundial-built, non-custodial",
    title: "Bitcoin Locker",
    description:
      "Lock BTC on mainnet, mint on the eUTXO layer without surrendering keys. No MEV extraction, no bridge risk.",
    href: "/solutions",
  },
  {
    art: TokenArt,
    eyebrow: "Sundial-built eUTXO asset engine",
    title: "Tokenization Platform",
    description:
      "Mint, manage, and redeem tokenized financial products with eUTXO-native token standards. No smart-contract attack surface.",
    href: "/solutions",
  },
  {
    art: BridgeArt,
    eyebrow: "Sundial-built bridging engine",
    title: "UTXO Bridging",
    description:
      "Seamless Bitcoin-eUTXO bridging with verifiable state proofs. No wrapped tokens, no centralized custodian.",
    href: "/l2",
  },
];

export function CoreTechnology() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* One sunbeam from the top right, clear of the heading on the left. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 hidden h-[44rem] md:block bg-[linear-gradient(to_bottom_left,#ffb70b,transparent_75%)] opacity-40 [clip-path:polygon(96%_0,100%_0,100%_38%,80%_100%,30%_100%)]"
      />
      <div className="container px-4 py-16 md:px-6 md:py-28">
        <p className="font-galano text-lg font-medium text-primary">
          The solution
        </p>
        <h2 className="mt-3 max-w-[48rem] text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
          Sundial&apos;s Core Technology
        </h2>
        <p className="mt-5 max-w-[34rem] text-lg text-foreground/80 md:text-xl">
          No dependencies on external L2s, bridges, or custodians.
        </p>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-foreground/15 md:mt-16 md:grid-cols-2">
          {pillars.map(({ art: Art, eyebrow, title, description, href }) => (
            <Link
              key={title}
              href={href}
              className="group flex flex-col overflow-hidden bg-secondary p-6 transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-foreground sm:p-8 lg:p-10"
            >
              <div className="w-full max-w-[30rem]">
                <Art />
              </div>
              <h3 className="mt-6 text-2xl font-bold md:text-3xl">
                {title}
                <LucideArrowRight
                  className="mb-1 ml-3 inline h-6 w-6 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </h3>
              <p className="mt-1 font-medium text-foreground/75">{eyebrow}</p>
              <p className="mt-4 max-w-[34rem] text-lg leading-relaxed text-foreground/80">
                {description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
