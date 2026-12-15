import React from "react";

const NAV_LINKS = [
  { href: "#about", code: "//01", label: "01 About" },
  { href: "#work", code: "//02", label: "02 Work" },
  { href: "#process", code: "//03", label: "03 Process" },
  { href: "#skills", code: "//04", label: "04 Skills" },
  { href: "#contact", code: "//05", label: "05 Contact" },
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#1A1A1A] bg-[#F1F0EC]">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <a
            href="#about"
            className="font-mono text-sm font-medium text-[#1A1A1A] transition-colors duration-150 hover:text-[#2F9E44] focus-visible:outline-2 focus-visible:outline-[#2F9E44] focus-visible:outline-offset-2"
          >
            {"/vrushal/"}
          </a>
          <span className="inline-flex items-center gap-1.5 border border-[#1A1A1A]/25 px-2 py-0.5 font-mono text-[11px] leading-none text-[#1A1A1A]">
            <span
              className="inline-block size-1.5 bg-[#2F9E44]"
              aria-hidden="true"
            />
            <span>{"[ available for work ]"}</span>
          </span>
        </div>

        <span
          aria-hidden="true"
          className="hidden min-w-0 flex-1 overflow-hidden whitespace-nowrap font-mono text-xs text-[#1A1A1A]/30 select-none md:block"
        >
          {"═".repeat(120)}
        </span>

        <nav
          aria-label="Section navigation"
          className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-5"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-label={item.label}
              className="font-mono text-xs text-[#1A1A1A] underline-offset-4 transition-colors duration-150 hover:text-[#2F9E44] hover:underline focus-visible:outline-2 focus-visible:outline-[#2F9E44] focus-visible:outline-offset-2"
            >
              {item.code}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
