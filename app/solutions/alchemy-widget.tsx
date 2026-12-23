import Link from "next/link";
import Image from "next/image";
import { AlchemyPicture } from "./product-pictures";
import { ProductSection } from "./product-section";
import { SubscribeButton } from "./subscribe-button";

const points = [
  {
    title: "FIRE (BTC+)",
    description:
      "The junior reserve-growth asset. Captures residual BTC upside after ICE liabilities are met.",
  },
  {
    title: "ICE (BTC−)",
    description:
      "The senior BTC-backed claim. Lower volatility, USD-denominated, with formulaic reserve-funded growth.",
  },
  {
    title: "ZK Security",
    description:
      "Alchemy's ZK proofs ensure holders can always verify their claim on the shared BTC vault.",
  },
];

export default function AlchemyWidget() {
  return (
    <ProductSection
      id="alchemy"
      title={
        <>
          <Image
            src="/alchemy/v2-gold.png"
            alt="Alchemy"
            width={1050}
            height={350}
            className="hidden h-auto w-72 object-contain dark:block sm:w-80"
          />
          <Image
            src="/alchemy/v2-normal.png"
            alt="Alchemy"
            width={1050}
            height={350}
            className="block h-auto w-72 object-contain dark:hidden sm:w-80"
          />
        </>
      }
      kind="Bitcoin Reserve Infrastructure, Sundial × Charms"
      summary="BTC-backed reserve assets. FIRE and ICE, a senior/junior split of a shared Bitcoin vault, built natively on Bitcoin with the Charms protocol."
      actions={
        <>
          <Link
            href="/alchemy"
            className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full bg-foreground px-8 text-base font-medium text-background transition-colors hover:bg-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Learn More
          </Link>
          <SubscribeButton listId={3}>Get Alchemy updates</SubscribeButton>
        </>
      }
      picture={<AlchemyPicture />}
      points={points}
    />
  );
}
