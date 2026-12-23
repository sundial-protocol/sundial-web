import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const linkClasses =
  "inline-flex h-14 items-center rounded-lg px-2 opacity-90 transition-opacity hover:opacity-100";

export default function AlchemyLogoStrip({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-12 gap-y-4 rounded-2xl border bg-background/90 px-6 py-6 backdrop-blur-sm",
        className,
      )}
    >
      <p className="w-full text-center font-semibold text-foreground/80 sm:w-auto">
        Built by
      </p>
      <Link href="/solutions" className={linkClasses}>
        <Image
          src="/sundial-text-logo.png"
          alt="Sundial"
          width={170}
          height={40}
          className="h-9 w-auto object-contain"
        />
      </Link>
      <Link
        href="https://charms.dev"
        target="_blank"
        rel="noopener noreferrer"
        className={linkClasses}
      >
        {/* The glow version only works on dark backgrounds. */}
        <Image
          src="/alchemy/logo-charms.png"
          alt="Charms"
          width={156}
          height={40}
          className="h-10 w-auto object-contain dark:hidden"
        />
        <Image
          src="/alchemy/Charms Glow Logo.png"
          alt="Charms"
          width={204}
          height={56}
          className="hidden h-14 w-auto object-contain dark:block"
        />
      </Link>
    </div>
  );
}
