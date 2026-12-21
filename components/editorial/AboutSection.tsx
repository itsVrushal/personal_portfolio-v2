import React from "react";
import { education, experience, patents, publications } from "@/lib/data";
import { AsciiDivider } from "./AsciiDivider";
import { PixelPortrait } from "./PixelPortrait";

const METADATA_ITEMS = [
  { label: "DEGREE", value: `B.Tech AI & DS · ${education.cgpa} CGPA` },
  {
    label: "EXPERIENCE",
    value: experience.roles.map((r) => r.company).join(" · "),
  },
  {
    label: "PATENT",
    value: patents[0]?.status ?? "Granted Patent",
  },
  {
    label: "PUBLICATION",
    value: `${publications[0]?.venue ?? "Springer"} · OSWorld`,
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 py-10 pb-20 sm:py-14 sm:pb-24 lg:flex lg:min-h-[calc(100dvh-5.5rem)] lg:flex-col lg:justify-center"
    >
      <AsciiDivider label="//01 ABOUT" className="mb-8" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        <div className="min-w-0 space-y-6 lg:col-span-7">
          <h1
            id="about-heading"
            style={{ animationDelay: "0ms" }}
            className="animate-fade-in min-w-0 break-words font-sans text-3xl font-semibold leading-[1.08] tracking-tight text-[var(--ink)] text-balance sm:text-5xl lg:text-[3.1rem]"
          >
            I build low-latency AI systems, edge infrastructure, and zero-bloat
            web tools.
            <span
              aria-hidden="true"
              className="animate-blink ml-1.5 inline-block align-baseline font-mono text-[var(--accent)]"
            >
              █
            </span>
          </h1>

          <p
            style={{ animationDelay: "90ms" }}
            className="animate-fade-in max-w-3xl font-sans text-base leading-relaxed text-[var(--ink)]/85 text-pretty sm:text-lg"
          >
            I graduated with a {education.degree} from {education.institution} (
            <span className="highlight-sweep bg-[var(--accent)]/15 px-1 font-medium text-[var(--ink)]">
              {education.cgpa} CGPA
            </span>
            ), and I spend most of my time making AI and backend systems faster
            and leaner. Currently at {experience.roles[0]?.company}, I&apos;m
            learning Rust and building a Business Rules Engine (BRE) while
            contributing to open source and shipping personal projects.
            Previously, at {experience.roles[2]?.company} I built multi-agent
            LangChain routers and MCP servers with Redis semantic caching that
            cut query latency by{" "}
            <span className="highlight-sweep bg-[var(--accent)]/15 px-1 font-medium text-[var(--ink)]">
              801×
            </span>
            , and worked on model evaluation and regression pipelines as an{" "}
            {experience.roles[1]?.role} at {experience.roles[1]?.company}. Along
            the way, I&apos;ve co-invented a granted IoT safety patent (
            {patents[0]?.status}), published in Springer (ICRAAI), and
            contributed fixes to OSWorld.
          </p>

          <div
            style={{ animationDelay: "180ms" }}
            className="animate-fade-in flex flex-wrap items-center gap-3 pt-1"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-1.5 border border-[var(--ink)] bg-[var(--ink)] px-4 py-2 font-mono text-xs font-medium text-[var(--bg)] transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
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
              className="group inline-flex items-center gap-1.5 border border-[var(--ink)] bg-[var(--bg)] px-4 py-2 font-mono text-xs font-medium text-[var(--ink)] underline-offset-4 transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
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
            className="animate-fade-in grid grid-cols-1 border-t border-l border-[var(--ink)]/25 pt-0 sm:grid-cols-2"
          >
            {METADATA_ITEMS.map((item) => (
              <div
                key={item.label}
                className="border-r border-b border-[var(--ink)]/25 px-4 py-3"
              >
                <dt className="font-mono text-[11px] text-[var(--muted)]">
                  {item.label}
                </dt>
                <dd className="mt-0.5 font-mono text-xs text-[var(--ink)]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          style={{ animationDelay: "140ms" }}
          className="animate-fade-in min-w-0 lg:col-span-5"
        >
          <PixelPortrait />
        </div>
      </div>
    </section>
  );
}
