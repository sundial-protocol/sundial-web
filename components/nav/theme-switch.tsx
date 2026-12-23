"use client";

import { useId, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const noSubscription = () => () => {};

// The sun is eclipsed when dark mode is on. The drawing follows the `dark`
// class rather than React state, so it is right on the first paint.
export function ThemeSwitch({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const maskId = useId();
  // The server can't know the theme, so report it only once hydrated.
  const hydrated = useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  );
  const isDark = hydrated && resolvedTheme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <mask id={maskId}>
          <rect width="24" height="24" fill="#fff" />
          <circle
            cx="16"
            cy="8.5"
            r="6.5"
            fill="#000"
            className="translate-x-[14px] -translate-y-[10px] transition-transform duration-500 ease-out motion-reduce:transition-none dark:translate-x-0 dark:translate-y-0"
          />
        </mask>
        <g
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="origin-center transition duration-500 ease-out motion-reduce:transition-none dark:rotate-45 dark:scale-50 dark:opacity-0"
        >
          <path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6 6 6M18 18l1.4 1.4M4.6 19.4 6 18M18 6l1.4-1.4" />
        </g>
        <circle
          cx="12"
          cy="12"
          r="5.25"
          stroke="currentColor"
          strokeWidth="1.75"
          mask={`url(#${maskId})`}
          className="origin-center fill-[#ffb70b] transition duration-500 ease-out motion-reduce:transition-none dark:scale-[1.5] dark:fill-current dark:stroke-0"
        />
      </svg>
    </button>
  );
}
