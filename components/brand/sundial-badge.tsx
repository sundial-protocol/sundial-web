import { cn } from "@/lib/utils";

// The round logo (public/logo.png) redrawn as a vector so it stays sharp at
// any size. Decorative: use it beside the wordmark, which carries the name.
export function SundialBadge({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 400"
      aria-hidden="true"
      className={cn("h-9 w-9", className)}
    >
      <circle cx="200" cy="200" r="200" fill="#FFB70B" />
      <path d="M126 253 233 118V253Z" fill="#000" />
      <path d="M126 253H233L289 292Z" fill="#000" opacity="0.4" />
    </svg>
  );
}
