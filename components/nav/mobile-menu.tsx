"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { SundialBadge } from "@/components/brand/sundial-badge";
import { SundialWordmark } from "@/components/brand/sundial-wordmark";
import { ThemeSwitch } from "./theme-switch";
import {
  currentState,
  mainLinks,
  moreLinks,
  scheduleDemoLink,
} from "./site-links";

const iconButton =
  "inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const focusRing =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  // Any route change closes the menu, the browser's back button included.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  // Turning a tablet can reveal the full navigation behind an open menu.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    const close = () => setOpen(false);
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const closeButton = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className={`${iconButton} -mr-2.5 md:hidden`}>
        <Menu className="h-6 w-6" aria-hidden="true" />
        <span className="sr-only">Open menu</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            closeButton.current?.focus();
          }}
          className="fixed inset-0 z-[60] flex max-w-[100vw] flex-col overflow-y-auto overflow-x-hidden bg-background text-foreground focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 motion-reduce:!animate-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-bl from-primary/50 via-primary/15 to-transparent [clip-path:polygon(100%_0,30%_0,100%_85%)]"
          />
          <Dialog.Title className="sr-only">Menu</Dialog.Title>

          <div className="flex h-[4.5rem] shrink-0 items-center px-4">
            <Link
              href="/"
              onClick={close}
              className={`mr-auto inline-flex h-11 items-center gap-2.5 ${focusRing}`}
            >
              <SundialBadge />
              <SundialWordmark className="h-6 translate-y-px" />
              <span className="sr-only">home page</span>
            </Link>
            <ThemeSwitch />
            <Dialog.Close
              ref={closeButton}
              className={`${iconButton} -mr-2.5`}
            >
              <X className="h-6 w-6" aria-hidden="true" />
              <span className="sr-only">Close menu</span>
            </Dialog.Close>
          </div>

          <nav aria-label="Menu" className="flex flex-1 flex-col px-4 pb-8">
            <ul className="mt-2">
              {mainLinks.map(({ href, label }) => {
                const current = currentState(href, pathname);
                return (
                  <li key={href} className="border-b border-foreground/15">
                    <Link
                      href={href}
                      onClick={close}
                      aria-current={current}
                      className={`flex h-16 items-center justify-between font-galano text-2xl font-bold ${focusRing}`}
                    >
                      {label}
                      {current && (
                        <span
                          aria-hidden="true"
                          className="h-3 w-3 rounded-full bg-primary ring-1 ring-foreground/50"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <ul className="mb-6 mt-6 grid grid-cols-2 gap-x-4">
              {moreLinks.map(({ href, label, external }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={close}
                    aria-current={
                      external ? undefined : currentState(href, pathname)
                    }
                    className={`inline-flex min-h-11 items-center gap-1 text-base text-foreground/80 ${focusRing}`}
                    {...(external && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    {label}
                    {external && (
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={scheduleDemoLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="mt-auto inline-flex h-14 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-black transition-colors hover:bg-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Schedule Demo
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
