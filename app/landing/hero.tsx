import Link from "next/link";
import { LucideArrowRight } from "lucide-react";
import { Orbit } from "./orbit";

const button =
  "inline-flex h-14 flex-1 items-center justify-center whitespace-nowrap rounded-full px-4 text-base font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:flex-none sm:px-10";

export default function Hero() {
  return (
    <section className="container flex flex-1 flex-col px-4 pt-6 md:px-6 md:pt-16 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:items-center lg:gap-4 lg:pt-0">
      <div className="relative z-10">
        {/* Sized from the viewport so INFRASTRUCTURE always fits on one line. */}
        <h1 className="text-[clamp(1.75rem,10vw,4.5rem)] font-bold leading-[1.02] tracking-tight lg:text-[clamp(2.75rem,4.8vw,5rem)]">
          INSTITUTIONAL GRADE{" "}
          <span className="text-[#cf5f00] dark:text-[#f7931a]">BITCOIN</span>{" "}
          INFRASTRUCTURE
        </h1>
        <p className="mt-5 max-w-[34rem] text-balance text-lg text-foreground/80 md:text-xl lg:mt-7">
          The first UTXO-native Layer&nbsp;2 enabling secure, compliant Bitcoin yield
          generation at scale
        </p>
        <div className="mt-7 flex flex-wrap gap-3 sm:gap-4 lg:mt-10">
          <a
            href="https://calendly.com/lewis-sundialprotocol/new-meeting"
            className={`${button} bg-primary text-black hover:bg-primary/80`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Schedule Demo{" "}
            <LucideArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </a>
          <Link
            href="/resources"
            className={`${button} border border-foreground/60 bg-background/40 hover:bg-foreground/10`}
          >
            Documentation
          </Link>
        </div>
      </div>
      <div className="relative -z-10 flex flex-1 items-center justify-center">
        <Orbit className="aspect-[1/0.72] w-full max-w-[34rem] lg:aspect-[1/0.8] lg:max-w-none" />
      </div>
    </section>
  );
}
