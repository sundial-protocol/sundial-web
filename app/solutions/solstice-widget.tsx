import { SolsticePicture } from "./product-pictures";
import { ComingSoon, ProductSection } from "./product-section";
import { SubscribeButton } from "./subscribe-button";

const points = [
  {
    title: "Claim Ratio Engine",
    description:
      "Each vault's Claim Ratio prices investment and redemption from a single source of truth.",
  },
  {
    title: "Bitcoin-Native Settlement",
    description:
      "Atomic BTC-in, receipt-token-out settlement keeps pricing and execution aligned to the same transaction.",
  },
  {
    title: "Reserve-First Controls",
    description:
      "Operational reserve checks and proof-of-reserves gating are designed to protect backing integrity.",
  },
];

export default function SolsticeWidget() {
  return (
    <ProductSection
      id="solstice"
      title="Solstice"
      kind="BTC Yield Vault"
      summary="Solstice is our next Bitcoin-native vault experience: BTC in, receipt tokens out, with yield expressed through a rising claim ratio over time."
      status={<ComingSoon />}
      actions={
        <SubscribeButton listId={4}>Get Solstice updates</SubscribeButton>
      }
      picture={<SolsticePicture />}
      points={points}
    />
  );
}
