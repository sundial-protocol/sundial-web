import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import InteractiveGradientBackground from "@/components/ui/interactive-gradient-bg";
import { cn } from "@/lib/utils";
import AlchemyLogoStrip from "./alchemy-logo-strip";
import AlchemyWordmark from "./alchemy-wordmark";

export const metadata: Metadata = {
  title: "Alchemy | Sundial Protocol",
  description:
    "Bitcoin reserve infrastructure. Two complementary assets, FIRE and ICE, backed by a shared BTC reserve, built with Charms.",
};

const assets = [
  {
    name: "FIRE",
    symbol: "BTC+",
    image: "/alchemy/v2-fire.png",
    description:
      "The junior reserve-growth asset. FIRE absorbs downside first and captures residual upside after ICE liabilities are met - higher-beta BTC exposure without margin calls or liquidation mechanics.",
    formula: (
      <>
        FIRE = (V·P − L) / N<sub>fire</sub>
      </>
    ),
    points: [
      "Junior claim - absorbs volatility first",
      "Amplified upside from BTC price appreciation",
      "No margin calls or liquidation mechanics",
      "Redeemable above 4.0× reserve ratio",
    ],
    accent: "text-orange-700 dark:text-orange-400",
    edge: "border-t-orange-500",
    dot: "bg-orange-500",
  },
  {
    name: "ICE",
    symbol: "BTC−",
    image: "/alchemy/v2-ice.png",
    description:
      "The senior BTC-backed claim. ICE is a lower-volatility, USD-denominated asset with formulaic growth funded by the reserve structure. Not short Bitcoin - the senior claim in the reserve.",
    formula: <>r = (V·P) / L</>,
    points: [
      "Senior claim - protected from downside first",
      "Lower volatility, USD-denominated",
      "Formulaic growth funded by reserve structure",
      "Redeemable above 2.0× reserve ratio",
      "Mintable above 4.0× reserve ratio",
    ],
    accent: "text-sky-700 dark:text-sky-400",
    edge: "border-t-sky-500",
    dot: "bg-sky-500",
  },
];

const subpages = [
  {
    href: "/alchemy/visualizer",
    title: "Simulator",
    description:
      "Interactive visualizer: move sliders to see how the reserve, FIRE, and ICE respond to market changes.",
  },
  {
    href: "/alchemy/market-precedent",
    title: "Market Precedent",
    description:
      "How STRC, Pendle, Djed, and Ethena validated demand for the product category Alchemy brings on-chain.",
  },
  {
    href: "/alchemy/faq",
    title: "FAQ",
    description:
      "Common questions about FIRE, ICE, the reserve structure, risk, and redemption mechanics.",
  },
  {
    href: "/alchemy/technical-implementation",
    title: "Technical Implementation",
    description:
      "How Charms' zkVM-based programmable asset protocol powers FIRE and ICE natively on-chain.",
  },
];

export default function AlchemyPage() {
  return (
    <InteractiveGradientBackground>
      <div className="mx-auto max-w-5xl px-4 pb-24">
        <header className="flex flex-col items-center gap-6 pt-12 text-center">
          <h1 className="w-full max-w-xl">
            <AlchemyWordmark />
          </h1>
          <p className="max-w-2xl text-lg text-foreground/90 md:text-xl">
            Bitcoin reserve infrastructure. Two complementary assets - FIRE and
            ICE - backed by a shared BTC reserve, built with Charms.
          </p>
          <Link
            href="/alchemy/visualizer"
            className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-8 text-base font-medium text-background transition-colors hover:bg-foreground/80"
          >
            Try the Visualizer
          </Link>
        </header>

        <section
          aria-label="FIRE and ICE"
          className="mt-14 grid gap-5 md:grid-cols-2"
        >
          {assets.map((asset) => (
            <div
              key={asset.name}
              className={cn(
                "row-span-4 grid grid-rows-subgrid gap-5 rounded-2xl border border-t-4 bg-background/90 p-6 backdrop-blur-sm md:p-8",
                asset.edge,
              )}
            >
              <div className="flex items-center gap-4">
                <Image
                  src={asset.image}
                  alt=""
                  width={88}
                  height={88}
                  className="h-20 w-20 md:h-[88px] md:w-[88px]"
                />
                <h2 className="text-4xl font-bold leading-none">
                  {asset.name}
                  <span
                    className={cn(
                      "mt-2 block text-lg font-semibold",
                      asset.accent,
                    )}
                  >
                    {asset.symbol}
                  </span>
                </h2>
              </div>
              <p className="leading-relaxed text-foreground/90">
                {asset.description}
              </p>
              <p
                className={cn(
                  "self-start rounded-xl bg-foreground/5 px-4 py-3 font-mono text-base font-medium",
                  asset.accent,
                )}
              >
                {asset.formula}
              </p>
              <ul className="space-y-2.5 text-foreground/85">
                {asset.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span
                      className={cn(
                        "mt-[0.55em] h-2 w-2 shrink-0 rounded-full",
                        asset.dot,
                      )}
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-20">
          <h2 className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">
            Learn More About Alchemy
          </h2>
          <ul className="divide-y overflow-hidden rounded-2xl border bg-background/90 backdrop-blur-sm">
            {subpages.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  className="group grid items-center gap-x-8 gap-y-2 p-6 transition-colors hover:bg-foreground/5 focus-visible:bg-foreground/5 md:grid-cols-[16rem_1fr_auto] md:px-8 md:py-7"
                >
                  <h3 className="flex items-center justify-between gap-3 text-xl font-bold">
                    {page.title}
                    <ArrowRight className="h-5 w-5 md:hidden" aria-hidden />
                  </h3>
                  <p className="text-foreground/80">{page.description}</p>
                  <ArrowRight
                    className="hidden h-6 w-6 transition-transform group-hover:translate-x-1 motion-reduce:transform-none md:block"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <AlchemyLogoStrip className="mt-20" />
      </div>
    </InteractiveGradientBackground>
  );
}
