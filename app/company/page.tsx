import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import Team from "./team";
import NewsHighlights from "../news/highlights";

const sections = [
  { href: "#core-team", label: "Core Team" },
  { href: "#appold-team", label: "Appold Team" },
  { href: "#highlights", label: "Highlights" },
];

export default function Company() {
  return (
    <>
      <section className="-mt-24 bg-gradient-to-b from-primary/20 to-background pt-24">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 pb-12 pt-14 md:px-8 md:pb-16 md:pt-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl sm:leading-[1.05] md:text-6xl md:leading-[1.05]">
              The Future of Bitcoin Finance
            </h1>
            <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-foreground/80 md:text-xl md:leading-relaxed">
              Our mission is to build the most secure, scalable, and
              user-friendly Bitcoin financial infrastructure, enabling seamless
              access to Bitcoin&apos;s potential for everyone.
            </p>
            <nav
              aria-label="On this page"
              className="mt-6 flex flex-wrap gap-x-4 gap-y-1 sm:gap-x-8"
            >
              {sections.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-sm font-medium underline decoration-primary decoration-2 underline-offset-8 hover:text-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {label}
                  <ArrowDown aria-hidden className="h-4 w-4" />
                </a>
              ))}
            </nav>
          </div>
          <figure>
            <div
              className="relative aspect-[16/10] overflow-hidden"
              style={{ clipPath: "polygon(9% 0, 100% 0, 100% 100%, 0 100%)" }}
            >
              <Image
                src="/news/sundial-vespr-1.jpeg"
                alt="Four people stand arm in arm in front of a neon Bitcoin sign"
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-base text-foreground/75">
              <Link
                href="/news/draper-university"
                className="inline-flex min-h-11 items-center underline-offset-4 hover:underline sm:min-h-0"
              >
                Sundial Completes the Draper University Program
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      <Team />
      <NewsHighlights />
    </>
  );
}
