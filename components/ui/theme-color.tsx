"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";

const COLORS = { light: "#ffffff", dark: "#020817" };

/**
 * Keeps the browser toolbar in step with the theme picked on the site. The tag
 * itself comes from `viewport.themeColor`, which can only follow the system.
 */
export function ThemeColor() {
  const { resolvedTheme } = useTheme();
  const pathname = usePathname();

  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute(
        "content",
        resolvedTheme === "dark" ? COLORS.dark : COLORS.light,
      );
  }, [resolvedTheme, pathname]);

  return null;
}
