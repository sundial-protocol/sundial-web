import { Section } from "@/components/ui/section";
import SunbeamBackground, {
  sunbeamGradient,
} from "@/components/ui/sunbeam/sunbeam-bg";

/* Each entry's whitepaper section is noted beside it. */
const safeguards = [
  {
    // Executive summary: "Operators", "The security argument"
    title: "Operators put up a bond",
    text: "Anyone can become an operator by posting the required bond and waiting the registration period. The bond is slashed if a block they commit is proven invalid, and the watcher who proves it receives a share.",
  },
  {
    // §2.1, §2.4, §3.1, §19.1 "Censorship protection"
    title: "Deposits and withdrawals can't be left out",
    text: "Each one carries an inclusion time set on Layer 1. While operators keep producing blocks, a block that skips one it should contain is invalid.",
  },
  {
    // Introduction: "Scalability and efficiency"
    title: "Fraud proofs stay small",
    text: "The ledger uses deterministic UTXO transactions, so a proof points at the transaction that broke a rule and never needs the rest of the block. That keeps it cheap to verify.",
  },
  {
    // §3.5 Escape hatch
    title: "There is a way to restart",
    text: "If operators stop producing blocks, an escape hatch lowers the bond for new operators for a limited period, so honest participants can take over.",
  },
];

export function Safeguards() {
  return (
    <SunbeamBackground
      beams={[
        {
          styles: {
            top: "0px",
            height: "600px",
            background: sunbeamGradient("to bottom right"),
            clipPath: "polygon(-90% 100%, 100% 0%, 100% 66%)",
          },
        },
      ]}
    >
      <Section className="mx-auto grid w-full max-w-6xl gap-10 px-4 pb-24 pt-12 md:px-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          What keeps it honest
        </h2>
        <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {safeguards.map((item) => (
            <div key={item.title}>
              <dt className="font-galano text-xl font-semibold">
                {item.title}
              </dt>
              <dd className="mt-2 text-base text-foreground/80">{item.text}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </SunbeamBackground>
  );
}
