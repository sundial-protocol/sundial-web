import { Section } from "@/components/ui/section";
import SunbeamBackground, {
  sunbeamGradient,
} from "@/components/ui/sunbeam/sunbeam-bg";
import { cn } from "@/lib/utils";

/** Top of the stack first. Each layer is wider than the one it rests under. */
const layers = [
  {
    title: "Application Layer",
    description:
      "DeFi protocols, institutional services, and SDK integrations built on Sundial's secure infrastructure.",
    className:
      "border-2 border-b-0 border-foreground bg-background lg:mx-[12%]",
  },
  {
    title: "Sundial Layer 2",
    description:
      "Optimistic rollup with fraud proofs, processing thousands of transactions per second with Bitcoin-level security.",
    className: "bg-[#ffb70b] text-[#0d1730] lg:mx-[8%]",
  },
  {
    title: "Bridge Infrastructure",
    description:
      "Trustless ZK-powered bridges enabling seamless asset movement between Bitcoin and Sundial without custodial risk.",
    className: "bg-[#0d1730] text-white dark:bg-[#1c2c54] lg:mx-[4%]",
  },
  {
    title: "Bitcoin Layer 1",
    description:
      "Native Bitcoin blockchain providing ultimate security and finality. Assets never leave user custody.",
    className: "bg-[#f7931a] text-[#0d1730]",
  },
];

export function L2Architecture() {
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
      <Section className="mx-auto w-full max-w-6xl px-4 pt-12 md:px-6">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Layer 2 Architecture
          </h2>
          <p className="mt-4 text-pretty text-lg text-foreground/90">
            A multi-layer approach to scaling Bitcoin while maintaining Layer 1
            security guarantees
          </p>
        </div>
        <ol className="mt-10">
          {layers.map((layer) => (
            <li
              key={layer.title}
              className={cn(
                "grid gap-2 px-6 py-7 md:grid-cols-[2fr_3fr] md:items-center md:gap-8 md:px-10",
                layer.className,
              )}
            >
              <h3 className="text-2xl font-bold">{layer.title}</h3>
              <p className="text-base">{layer.description}</p>
            </li>
          ))}
        </ol>
      </Section>
    </SunbeamBackground>
  );
}
