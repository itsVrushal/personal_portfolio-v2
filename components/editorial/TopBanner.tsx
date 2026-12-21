import React from "react";
import { education, personalInfo } from "@/lib/data";

const BANNER_TEXT = `SYS::${personalInfo.name.toUpperCase().replace(/\s+/g, "_")} // ${personalInfo.title.toUpperCase()} // ${personalInfo.location.toUpperCase()} // ${education.cgpa} CGPA // OPEN TO ROLES`;

export function TopBanner() {
  return (
    <div
      role="region"
      aria-label="System status"
      className="w-full overflow-x-clip border-b border-[var(--ink)] bg-[var(--bg)] text-[var(--ink)]"
    >
      <div className="marquee-track py-2 font-mono text-[11px] leading-none">
        <div className="animate-marquee flex w-max items-center">
          <div className="flex shrink-0 items-center gap-8 pr-8">
            <span className="whitespace-nowrap">{BANNER_TEXT}</span>
            <span aria-hidden="true" className="text-[var(--accent)]">
              {"///"}
            </span>
            <span className="whitespace-nowrap" aria-hidden="true">
              {BANNER_TEXT}
            </span>
            <span aria-hidden="true" className="text-[var(--accent)]">
              {"///"}
            </span>
          </div>
          <div
            aria-hidden="true"
            className="flex shrink-0 items-center gap-8 pr-8"
          >
            <span className="whitespace-nowrap">{BANNER_TEXT}</span>
            <span className="text-[var(--accent)]">{"///"}</span>
            <span className="whitespace-nowrap">{BANNER_TEXT}</span>
            <span className="text-[var(--accent)]">{"///"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
