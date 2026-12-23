interface SocialIconProps {
  href: string;
  label: string;
  src: string;
}

// The icon files are black; the footer is always dark, so they are inverted.
export function SocialIcon({ href, label, src }: SocialIconProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full opacity-80 transition hover:bg-foreground/10 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG */}
      <img src={src} alt="" className="h-5 w-5 invert" />
    </a>
  );
}
