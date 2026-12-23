import { DawnPicture } from "./product-pictures";
import { ComingSoon, ProductSection } from "./product-section";
import { SubscribeButton } from "./subscribe-button";

const points = [
  {
    title: "Built on Bitcoin",
    description:
      "Our novel BTC lockers are built entirely on Bitcoin for native, chain-level security.",
  },
  {
    title: "Keep Assets On-Chain",
    description:
      "Your BTC sits in its own Bitcoin scripts and never leaves the Bitcoin environment.",
  },
  {
    title: "Native Rewards",
    description:
      "Yield and original assets are returned in BTC, preserving a clean Bitcoin-native experience.",
  },
];

export default function DawnTestnet() {
  return (
    <ProductSection
      id="dawn"
      title="Dawn Marketplace"
      kind="Bitcoin Yield Marketplace"
      summary="Bitcoin-native yield where the full flow, from deposit to rewards, stays rooted in Bitcoin infrastructure."
      status={<ComingSoon />}
      actions={
        <SubscribeButton listId={5}>Get testnet updates</SubscribeButton>
      }
      picture={<DawnPicture />}
      pictureClassName="bg-gradient-to-b from-[#fff6e3] to-[#ffd9a0] dark:from-[#13203f] dark:to-[#4a2c14]"
      points={points}
    />
  );
}
