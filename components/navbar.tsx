"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SundialBadge } from "@/components/brand/sundial-badge";
import { SundialWordmark } from "@/components/brand/sundial-wordmark";
import { MobileMenu } from "@/components/nav/mobile-menu";
import { ThemeSwitch } from "@/components/nav/theme-switch";
import {
  currentState,
  mainLinks,
  scheduleDemoLink,
} from "@/components/nav/site-links";
import { cn } from "@/lib/utils";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

export default function Navbar() {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 8,
    () => false,
  );

  return (
    // Height stays under the 96px that app/layout.tsx reserves. max-w-[100vw]
    // keeps the bar on screen on phones when a page is wider than the screen.
    <header
      className={cn(
        "fixed left-0 top-0 z-50 h-[4.5rem] w-full max-w-[100vw] border-b transition-colors duration-300",
        scrolled
          ? "border-foreground/10 bg-background/85 backdrop-blur-md"
          : "border-transparent",
      )}
    >
      <div className="container flex h-full items-center px-4 md:px-6">
        <Link
          href="/"
          className="mr-auto inline-flex h-11 items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <SundialBadge />
          <SundialWordmark className="h-6 translate-y-px" />
          <span className="sr-only">home page</span>
        </Link>

        <nav aria-label="Main" className="hidden h-full md:block">
          <ul className="flex h-full items-center">
            {mainLinks.map(({ href, label }) => {
              const current = currentState(href, pathname);
              return (
                <li key={href} className="h-full">
                  <Link
                    href={href}
                    aria-current={current}
                    className={cn(
                      "relative flex h-full items-center px-2.5 text-[0.9375rem] font-medium transition-colors after:absolute after:inset-x-2.5 after:bottom-4 after:h-[3px] after:origin-left after:bg-primary after:transition-transform after:duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring motion-reduce:after:transition-none lg:px-4 lg:after:inset-x-4 lg:text-base",
                      current
                        ? "text-foreground after:scale-x-100"
                        : "text-foreground/75 after:scale-x-0 hover:text-foreground hover:after:scale-x-100",
                    )}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <ThemeSwitch className="md:ml-2 lg:ml-6" />
        <a
          href={scheduleDemoLink}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-2 hidden h-11 items-center whitespace-nowrap rounded-full bg-primary px-5 text-[0.9375rem] font-bold text-black transition-colors hover:bg-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:inline-flex lg:ml-3 lg:px-6"
        >
          Schedule Demo
        </a>
        <MobileMenu />
      </div>
    </header>
  );
}
