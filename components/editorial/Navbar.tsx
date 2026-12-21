"use client";

import React, { useCallback, useSyncExternalStore } from "react";
import { personalInfo } from "@/lib/data";

const NAV_LINKS = [
  { href: "#about", code: "//01", label: "01 About" },
  { href: "#experience", code: "//02", label: "02 Experience" },
  { href: "#work", code: "//03", label: "03 Work" },
  { href: "#process", code: "//04", label: "04 Process" },
  { href: "#skills", code: "//05", label: "05 Skills" },
  { href: "#contact", code: "//06", label: "06 Contact" },
] as const;

function subscribeTheme(callback: () => void) {
  if (typeof document === "undefined") return () => {};
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.dataset.theme === "dark";
}

function getServerThemeSnapshot(): boolean {
  return false;
}

export function Navbar() {
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const toggleTheme = useCallback(() => {
    const next = isDark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [isDark]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--ink)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 sm:px-6 lg:px-10">
        <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:gap-3">
          <a
            href="#about"
            className="font-mono text-sm font-medium text-[var(--ink)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
          >
            {`/${personalInfo.name.split(" ")[0].toLowerCase()}/`}
          </a>
          <span className="inline-flex items-center gap-1.5 border border-[var(--ink)]/25 px-2 py-0.5 font-mono text-[11px] leading-none text-[var(--ink)]">
            <span
              className="inline-block size-1.5 bg-[var(--accent)]"
              aria-hidden="true"
            />
            <span>{"[ available for work ]"}</span>
          </span>
        </div>

        <span
          aria-hidden="true"
          className="hidden min-w-0 flex-1 overflow-hidden whitespace-nowrap font-mono text-xs text-[var(--ink)]/30 select-none md:block"
        >
          {"═".repeat(120)}
        </span>

        <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1.5 sm:gap-x-4">
          <nav
            aria-label="Section navigation"
            className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-4"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-label={item.label}
                className="font-mono text-xs text-[var(--ink)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
              >
                {item.code}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            aria-pressed={isDark}
            suppressHydrationWarning
            className="min-h-[34px] border border-[var(--ink)]/30 bg-[var(--bg)] px-3 py-1.5 font-mono text-[11px] leading-tight text-[var(--ink)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
          >
            {isDark ? "[ ○ PAPER ]" : "[ ◐ MIDNIGHT ]"}
          </button>
        </div>
      </div>
    </header>
  );
}
