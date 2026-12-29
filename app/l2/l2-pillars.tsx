import { Section } from "@/components/ui/section";

const pillars = [
  {
    title: "Bitcoin Layer-2",
    origin: "Sundial-built from the ground up",
    description:
      "Full L2 stack: sequencer, state management, and commitment pipeline, with fraud-proof settlement back to Bitcoin L1.",
    stats: ["1,000+ TPS benchmarked under load", "Fraud-proof settlement"],
    // Whitepaper, Executive summary, "Headline figures"
    note: "In the whitepaper's 30-minute runs, 800 and 1,000 TPS were durably accepted and 718 and 873 transactions per second committed, on a 6-core host against an emulated Layer 1.",
  },
  {
    title: "UTXO Bridging",
    origin: "Sundial-built bridge system",
    description:
      "Seamless Bitcoin-eUTXO bridging with verifiable state proofs. No wrapped tokens. No centralized custodian.",
    stats: ["Bitcoin-anchored", "Trust-minimized verification"],
  },
];

export function L2Pillars() {
  return (
    <Section className="mx-auto grid w-full max-w-6xl gap-12 px-4 pt-12 md:grid-cols-2 md:px-6 lg:gap-16">
      {pillars.map((pillar) => (
        <div
          key={pillar.title}
          className="border-t-2 border-foreground pt-6"
        >
          <h2 className="text-3xl font-bold tracking-tight">{pillar.title}</h2>
          <p className="mt-1 text-base text-muted-foreground">
            {pillar.origin}
          </p>
          <p className="mt-5 text-lg text-foreground/90">
            {pillar.description}
          </p>
          <ul className="mt-5 space-y-1 text-lg font-semibold">
            {pillar.stats.map((stat) => (
              <li key={stat}>{stat}</li>
            ))}
          </ul>
          {pillar.note && (
            <p className="mt-3 text-base text-muted-foreground">
              {pillar.note}
            </p>
          )}
        </div>
      ))}
    </Section>
  );
}
