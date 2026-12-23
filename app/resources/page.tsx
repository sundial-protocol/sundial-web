import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getNews } from "@/hooks/get-news";
import HedgeCTA from "@/components/reusable-sections/hedge-cta";
import SunbeamBackground, {
  sunbeamGradient,
} from "@/components/ui/sunbeam/sunbeam-bg";
import { auditsLink, docsLink } from "@/lib/links";
import { cn } from "@/lib/utils";
import NewsList from "../news/newslist";
import NewsCTA from "../news/news-cta";
import SundialArt from "./sundial-art";

export const metadata: Metadata = {
  title: "Resources | Sundial Protocol",
  description:
    "Technical documentation, the whitepaper, and the audits and reviews behind Sundial.",
};

function ResourceCard({
  href,
  title,
  description,
  action,
  className,
  children,
}: {
  href: string;
  title: string;
  description: string;
  action: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const external = href.startsWith("http");
  const Arrow = external ? ArrowUpRight : ArrowRight;
  return (
    <Link
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl p-6 transition-shadow hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:p-8",
        className,
      )}
    >
      {children}
      <h2 className="relative text-2xl font-bold tracking-tight md:text-3xl">
        {title}
      </h2>
      <p className="relative mt-3 max-w-md opacity-80 md:text-lg">
        {description}
      </p>
      <span className="relative mt-auto inline-flex items-center pt-6 font-bold">
        <span className="border-b-2 border-primary pb-0.5">{action}</span>
        <Arrow
          className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
          aria-hidden
        />
        {external && <span className="sr-only">(opens in a new tab)</span>}
      </span>
    </Link>
  );
}

export default async function ResourcesPage() {
  const newsData = await getNews();
  const latestNews = newsData.slice(0, 3);
  const lightCard = "border bg-card text-card-foreground shadow-sm";

  return (
    <div className="-mt-24 bg-gradient-to-b from-primary/20 via-transparent via-[40rem] to-transparent pt-24">
      <SunbeamBackground
        beams={[
          {
            styles: {
              top: "60px",
              height: "700px",
              background: sunbeamGradient("to bottom left"),
              clipPath: "polygon(190% 100%, 0% 0%, 0% 66%)",
            },
          },
        ]}
      >
        <div className="container px-4 pb-10 pt-10 md:px-8 md:pt-14">
          <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
            Resources
          </h1>
          <p className="mt-3 text-lg text-foreground/80 md:text-xl">
            Read how Sundial works, and who has reviewed it.
          </p>

          <div className="mt-8 grid gap-5 md:mt-10 md:auto-rows-fr md:grid-cols-[5fr_6fr] lg:gap-6">
            <ResourceCard
              href={docsLink}
              title="Technical Documentation"
              description="Full L2 protocol documentation for developers."
              action="Open the docs"
              className={lightCard}
            />
            <ResourceCard
              href="/resources/whitepaper"
              title="Whitepaper"
              description="The full protocol specification: ledger rules, fraud proofs, and implementation."
              action="Read the whitepaper"
              className="min-h-[26rem] justify-end bg-[#0b1120] text-white md:row-span-2"
            >
              <SundialArt className="absolute inset-x-0 top-0 h-[66%] w-full [mask-image:linear-gradient(#000_76%,transparent)]" />
              <div className="flex-1" />
            </ResourceCard>
            <ResourceCard
              href={auditsLink}
              title="Audits and Reviews"
              description="The audits, reviews and formal verification behind each Sundial component."
              action="See the audits"
              className={lightCard}
            />
          </div>
        </div>
      </SunbeamBackground>

      <section className="container px-4 py-12 md:px-8">
        <h2 className="mb-8 text-3xl font-bold tracking-tight">Latest News</h2>
        <NewsList news={latestNews} />
        <NewsCTA classes="mt-10" />
      </section>

      <section className="container px-4 py-12 md:px-8 md:py-20">
        <div className="grid gap-6 border-t-4 border-primary pt-10 md:grid-cols-2 md:gap-14">
          <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
            The first sophisticated Layer-2 (L2) solution built on Bitcoin.
          </h2>
          <p className="text-lg leading-relaxed text-foreground/80">
            Bitcoin and other UTXO chains (Unspent Transaction Output) have
            remained largely untapped in terms of their vast liquidity
            potential. Sundial merges Bitcoin’s liquidity with advanced eUTXO
            smart contracts, offering scalability, security, and
            institutional-grade compliance.
          </p>
        </div>
      </section>

      <div className="container px-4 md:px-8">
        <HedgeCTA />
      </div>
    </div>
  );
}
