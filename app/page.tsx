import Hero from "./landing/hero";
import { Backers } from "./landing/backers";
import { Problem } from "./landing/problem";
import { Traction } from "./landing/traction";
import { CoreTechnology } from "./landing/core-technology";
import HedgeCTA from "@/components/reusable-sections/hedge-cta";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* The first screen: hero and backers together fill the window, starting
          under the fixed navbar, and the sunbeams are cut off at its edge. */}
      <div className="relative isolate -mt-24 flex min-h-[min(100svh,66rem)] flex-col overflow-hidden pt-24">
        <Hero />
        <Backers />
      </div>
      <Problem />
      <Traction />
      <CoreTechnology />
      {/* institutional-bitcoin.tsx ("How it works") is parked, not in use. */}
      <HedgeCTA />
    </div>
  );
}
