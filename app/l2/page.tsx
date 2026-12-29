import type { Metadata } from "next";
import Link from "next/link";
import { LucideArrowRight } from "lucide-react";
import { docsLink } from "@/lib/links";
import { HeroSection } from "@/components/ui/hero-section";
import { L2Pillars } from "./l2-pillars";
import { Safeguards } from "./safeguards";
import { SettlementFlow } from "./settlement-flow";

export const metadata: Metadata = {
  title: "Sundial L2 | Sundial Protocol",
  description:
    "Sundial's Bitcoin Layer-2: a fraud-proof, UTXO-native L2 with a Bitcoin-anchored bridge, no wrapped tokens and no bridge risk.",
};

export default function L2Page() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection classes="bg-gradient-to-b from-primary/20 to-background pb-10 pt-60">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <h1 className="text-[2.75rem]/[1.1] font-bold tracking-tight sm:text-6xl">
            The Sundial <span className="text-[#f7931a]">Layer-2</span>
          </h1>
          <p className="pt-4 md:text-xl text-foreground/80">
            A fraud-proof, UTXO-native Bitcoin Layer-2 with its own
            Bitcoin-anchored bridge: no wrapped tokens, no bridge risk, no
            dependency on external L2s or custodians.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-8">
            <Link
              href={docsLink + "/l2/overview"}
              className="inline-flex items-center justify-center rounded-full h-14 px-8 md:px-12 text-black font-bold transition-colors bg-primary hover:bg-primary/70"
            >
              Read the Docs <LucideArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/resources/whitepaper"
              className="inline-flex h-14 items-center justify-center rounded-full border border-foreground/50 px-8 font-bold transition-colors hover:bg-foreground/10 md:px-12"
            >
              Read the Whitepaper
            </Link>
          </div>
        </div>
      </HeroSection>

      <SettlementFlow />
      <L2Pillars />
      <Safeguards />
    </div>
  );
}
