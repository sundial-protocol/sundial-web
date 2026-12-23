import { HeroSection } from "@/components/ui/hero-section";
import { L2Architecture } from "./l2-architecture";
import DawnTestnet from "./dawn-testnet";
import MailingListForm from "./mailing-list-form";
import AlchemyWidget from "./alchemy-widget";
import SolsticeWidget from "./solstice-widget";

const products = [
  { href: "#alchemy", name: "Alchemy", note: "Bitcoin reserve infrastructure" },
  { href: "#dawn", name: "Dawn", note: "Yield marketplace, coming soon" },
  { href: "#solstice", name: "Solstice", note: "Yield vault, coming soon" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection classes="bg-gradient-to-b from-primary/20 to-background pb-4 pt-60">
        <div className="mx-auto max-w-[1104px]">
          <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight md:text-5xl">
            An institutional-grade L2 stack for Bitcoin yield generation
          </h1>
          <p className="mt-5 max-w-3xl text-pretty text-lg text-foreground/80 md:text-xl">
            Sundial uses Bitcoin&apos;s UTXO ledger model to deliver
            institutional-grade security and deterministic execution, from
            yield earned on Bitcoin to a Layer 2 secured by fraud proofs
          </p>
          <nav
            aria-label="Products"
            className="mt-10 grid border-t-2 border-foreground sm:grid-cols-3"
          >
            {products.map((product) => (
              <a
                key={product.href}
                href={product.href}
                className="group flex min-h-11 items-baseline justify-between gap-4 border-b border-foreground/20 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:block sm:border-b-0 sm:py-4"
              >
                <span className="font-galano text-xl font-semibold decoration-primary decoration-2 underline-offset-4 group-hover:underline">
                  {product.name}
                </span>
                <span className="text-right text-base text-foreground/80 sm:block sm:text-left">
                  {product.note}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </HeroSection>

      {/*<EnterpriseSolutions />*/}
      <AlchemyWidget />
      <DawnTestnet />
      <SolsticeWidget />

      <L2Architecture />
      {/*<UseCases />*/}
      <MailingListForm />
      {/* <Partners classes="py-8 w-3/4 mx-auto" /> */}
    </div>
  );
}
