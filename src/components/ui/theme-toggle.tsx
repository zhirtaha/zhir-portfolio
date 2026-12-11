"use client";

import { useTheme } from "next-themes";
import { MoonIcon, SunIcon } from "./icons";

/**
 * Sliding sun/moon switch. Its look is driven by the `dark` class on <html>,
 * so it renders correctly on the server and never flashes the wrong state.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="relative h-9.5 w-17 shrink-0 cursor-pointer rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
    >
      <span className="absolute top-2.5 left-2.5 flex">
        <SunIcon size={16} />
      </span>
      <span className="absolute top-2.5 right-2.5 flex">
        <MoonIcon size={16} />
      </span>
      <span className="absolute top-0.75 left-0.75 flex size-7.5 items-center justify-center rounded-full bg-accent text-white shadow-[0_4px_12px_-4px_rgba(0,0,0,0.4)] transition-transform duration-500 ease-[cubic-bezier(0.3,1.5,0.5,1)] dark:translate-x-7.5 dark:rotate-360 dark:text-[#0b0b0f]">
        <span className="flex dark:hidden">
          <SunIcon size={16} />
        </span>
        <span className="hidden dark:flex">
          <MoonIcon size={16} />
        </span>
      </span>
    </button>
  );
}
