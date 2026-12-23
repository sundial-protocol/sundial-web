import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { VisualizerContent } from "./visualizer-content";

export const metadata: Metadata = {
  title: "Alchemy Visualizer | Sundial Protocol",
};

export default function AlchemyVisualizer() {
  return (
    <div className="mx-auto min-h-screen max-w-5xl px-4 pt-6 md:px-6">
      <Link
        href="/alchemy"
        className="inline-flex min-h-11 items-center gap-1.5 text-sm text-foreground/80 transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to Alchemy
      </Link>
      <VisualizerContent />
    </div>
  );
}
