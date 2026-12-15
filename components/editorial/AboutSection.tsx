import React from "react";
import { AsciiDivider } from "./AsciiDivider";

const METADATA_ITEMS = [
  { label: "DEGREE", value: "B.Tech AI & DS · 9.14 CGPA" },
  { label: "EXPERIENCE", value: "PTC Pune · AutonexAI360" },
  { label: "PATENT", value: "ZA No. 2025/09833" },
  { label: "PUBLICATION", value: "Springer LNNS · OSWorld" },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 py-10 sm:py-14"
    >
      <AsciiDivider label="//01 ABOUT" className="mb-8" />

      <div className="space-y-6">
        <h1
          id="about-heading"
          style={{ animationDelay: "0ms" }}
          className="animate-fade-in min-w-0 break-words font-sans text-3xl font-semibold leading-[1.08] tracking-tight text-[#1A1A1A] text-balance sm:text-5xl lg:text-[3.25rem]"
        >
          I build low-latency AI systems, edge infrastructure, and zero-bloat web
          tools.
          <span
            aria-hidden="true"
            className="animate-blink ml-1.5 inline-block align-baseline font-mono text-[#2F9E44]"
          >
            █
          </span>
        </h1>

        <p
          style={{ animationDelay: "90ms" }}
          className="animate-fade-in max-w-3xl font-sans text-base leading-relaxed text-[#1A1A1A]/85 text-pretty sm:text-lg"
        >
          B.Tech in AI &amp; Data Science at Vishwakarma Institute of Technology,
          Pune (
          <span className="highlight-sweep bg-[#2F9E44]/15 px-1 font-medium text-[#1A1A1A]">
            CGPA 9.14
          </span>
          ). Previously AI Engineer at PTC Pune (
          <span className="highlight-sweep bg-[#2F9E44]/15 px-1 font-medium text-[#1A1A1A]">
            801× query speedup
          </span>{" "}
          via Redis semantic caching, LangChain multi-agent orchestration, MCP
          servers) and ML Developer at AutonexAI360 (model evaluation &amp;
          regression pipelines). Co-inventor on a granted IoT safety patent (South
          Africa No. 2025/09833), Springer LNNS published author, and open-source
          contributor to OSWorld.
        </p>

        <div
          style={{ animationDelay: "180ms" }}
          className="animate-fade-in flex flex-wrap items-center gap-3 pt-1"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-1.5 border border-[#1A1A1A] bg-[#1A1A1A] px-4 py-2 font-mono text-xs font-medium text-[#F1F0EC] transition-colors duration-150 hover:border-[#2F9E44] hover:bg-[#2F9E44] hover:text-[#F1F0EC] focus-visible:outline-2 focus-visible:outline-[#2F9E44] focus-visible:outline-offset-2"
          >
            <span>{"[ View Work"}</span>
            <span
              aria-hidden="true"
              className="arrow-shift-down inline-block"
            >
              ↓
            </span>
            <span>{"]"}</span>
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 border border-[#1A1A1A] bg-[#F1F0EC] px-4 py-2 font-mono text-xs font-medium text-[#1A1A1A] underline-offset-4 transition-colors duration-150 hover:border-[#2F9E44] hover:text-[#2F9E44] hover:underline focus-visible:outline-2 focus-visible:outline-[#2F9E44] focus-visible:outline-offset-2"
          >
            <span>{"[ Contact"}</span>
            <span
              aria-hidden="true"
              className="arrow-shift inline-block transition-transform duration-150 group-hover:translate-x-0.5"
            >
              →
            </span>
            <span>{"]"}</span>
          </a>
        </div>

        <dl
          style={{ animationDelay: "260ms" }}
          className="animate-fade-in grid grid-cols-1 border-t border-l border-[#1A1A1A]/25 pt-0 sm:grid-cols-2 lg:grid-cols-4"
        >
          {METADATA_ITEMS.map((item) => (
            <div
              key={item.label}
              className="border-r border-b border-[#1A1A1A]/25 px-3 py-2.5"
            >
              <dt className="font-mono text-[10px] text-[#555555]">
                {item.label}
              </dt>
              <dd className="mt-0.5 font-mono text-xs text-[#1A1A1A]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
