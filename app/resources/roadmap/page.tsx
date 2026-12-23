import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SunsetScene from "./sunset-scene";

export const metadata: Metadata = {
  title: "Roadmap | Sundial Protocol",
};

export default function RoadmapPage() {
  return (
    <SunsetScene>
      <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
        Big things are on the horizon.
      </h1>
      <p className="mt-4 text-lg text-white/90 sm:text-2xl">
        Join us on our journey to the moon.
      </p>
      <Link
        href="/resources"
        className="mt-8 inline-flex h-12 items-center rounded-full bg-[#ffb70b] px-6 font-bold text-black transition-colors hover:bg-[#ffc940] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        See all resources
        <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
      </Link>
    </SunsetScene>
  );
}
