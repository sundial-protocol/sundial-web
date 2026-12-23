import Link from "next/link";
import { SundialWordmark } from "@/components/brand/sundial-wordmark";
import { footerGroups, type SiteLink } from "@/components/nav/site-links";
import { SocialIcon } from "./footer-social-icon";

const focusRing =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function FooterLink({ href, label, external }: SiteLink) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center text-foreground/80 underline-offset-4 transition-colors hover:text-foreground hover:underline md:min-h-9 ${focusRing}`}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {label}
    </Link>
  );
}

// Icons were pulled from iconfinder.com and live in public/icons.
const socials = [
  {
    href: "https://linkedin.com/company/sundial-protocol/",
    label: "LinkedIn",
    src: "/icons/linkedin.svg",
  },
  {
    href: "https://x.com/SundialProtocol",
    label: "X (Twitter)",
    src: "/icons/x.svg",
  },
  {
    href: "https://t.me/sundialprotocol",
    label: "Telegram",
    src: "/icons/telegram.svg",
  },
  {
    href: "https://github.com/sundial-protocol",
    label: "GitHub",
    src: "/icons/github.svg",
  },
  {
    href: "https://youtube.com/@sundialprotocol",
    label: "YouTube",
    src: "/icons/youtube.svg",
  },
];

export default function Footer() {
  return (
    // The `dark` class gives the footer the dark palette in both themes.
    <footer className="dark relative isolate snap-end snap-always overflow-hidden border-t bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-tr from-primary/25 via-primary/5 to-transparent [clip-path:polygon(0_100%,0_35%,75%_0,100%_0)]"
      />
      <div className="container px-4 pb-8 pt-14 md:px-6 md:pt-20">
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-[1.6fr_2fr]">
          <div>
            <Link
              href="/"
              className={`inline-flex min-h-11 items-center ${focusRing}`}
            >
              <SundialWordmark className="h-10" />
              <span className="sr-only">home page</span>
            </Link>
            <p className="mt-5 max-w-sm font-galano text-xl font-medium leading-snug">
              Unlock Bitcoin&apos;s Multi-Trillion Dollar Potential with
              Sundial.
            </p>
            <address className="mt-8 text-[0.9375rem] not-italic leading-relaxed text-muted-foreground">
              <a
                href="https://maps.app.goo.gl/1krXDddHRz4xJZFd7"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-block transition-colors hover:text-foreground hover:underline ${focusRing}`}
              >
                SUNDIAL PROTOCOL PTE. LTD.
                <br />
                1 NORTH BRIDGE ROAD #24-02
                <br />
                HIGH STREET CENTRE
                <br />
                SINGAPORE, 179094
              </a>
            </address>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3"
          >
            {footerGroups.map(({ title, links }) => (
              <div key={title}>
                <h2 className="text-base font-bold">{title}</h2>
                <ul className="mt-3">
                  {links.map((link) => (
                    <li key={link.href}>
                      <FooterLink {...link} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col-reverse gap-4 border-t border-foreground/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            © Copyright SUNDIAL {new Date().getFullYear()}. All rights reserved.
          </p>
          <div className="-ml-3 flex gap-1 sm:-mr-3 sm:ml-0">
            {socials.map((social) => (
              <SocialIcon key={social.label} {...social} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
