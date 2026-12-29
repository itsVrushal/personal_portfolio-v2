import React from "react";
import { education, experience, patents, publications } from "@/lib/data";
import { AsciiDivider } from "./AsciiDivider";
import { PixelPortrait } from "./PixelPortrait";

const METADATA_ITEMS: readonly {
  label: string;
  value: string;
  href?: string;
}[] = [
  { label: "DEGREE", value: `B.Tech AI & DS · ${education.cgpa} CGPA` },
  {
    label: "OPEN SOURCE",
    value: "OSWorld (3 Merged PRs) · Supabase Wrappers",
  },
  {
    label: "PUBLICATION",
    value: publications[0]?.venue ?? "Springer (ICRAAI 2023)",
    href: publications[0]?.link,
  },
  {
    label: "PATENT",
    value: "Co-inventor · ZA No. 2025/09833",
    href: patents[0]?.link,
  },
];

const TOP_PROOF_LINKS = [
  {
    tag: "OPEN SOURCE · MERGED",
    title: "OSWorld (PRs #681, #714, #726)",
    subtitle: "GIMP & Chrome evaluator fixes + dark-mode tests",
    href: "https://github.com/xlang-ai/OSWorld/pull/681",
  },
  {
    tag: "OPEN SOURCE · RUST",
    title: "Supabase Wrappers (PR #705)",
    subtitle: "Merged paddle_fdw fix; open PR #708 & issues #706/#707",
    href: "https://github.com/supabase/wrappers/pull/705",
  },
  {
    tag: "LIVE DEMO · RUST/WASM",
    title: "Proof-Sheet",
    subtitle: "Rust + Leptos compiled to WebAssembly",
    href: "https://proof--sheet.vercel.app/",
  },
  {
    tag: "LIVE DEMO · PYTHON/NLI",
    title: "Doc Policy Verifier",
    subtitle: "Python BM25 + DeBERTa NLI claim verifier",
    href: "https://ai-answer-verifier-from-document-po.vercel.app",
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 pt-10 pb-12 sm:pt-12 sm:pb-16"
    >
      <AsciiDivider label="//01 ABOUT" className="mb-7" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        <div className="min-w-0 space-y-5 lg:col-span-7">
          <h1
            id="about-heading"
            style={{ animationDelay: "0ms" }}
            className="animate-fade-in min-w-0 break-words font-sans text-3xl font-semibold leading-[1.08] tracking-tight text-[var(--ink)] text-balance sm:text-4xl lg:text-[2.65rem]"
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
            className="animate-fade-in max-w-3xl font-sans text-sm leading-relaxed text-[var(--ink)]/85 text-pretty sm:text-base"
          >
            I graduated with a {education.degree} from {education.institution} (
            <span className="highlight-sweep bg-[var(--accent)]/15 px-1 font-medium text-[var(--ink)]">
              {education.cgpa} CGPA
            </span>
            ), and I spend most of my time making AI and backend systems faster
            and leaner. Currently at {experience.roles[0]?.company}, I&apos;m
            building a Business Rules Engine (BRE) in Rust while contributing to
            open source and shipping personal projects. Previously, at{" "}
            {experience.roles[2]?.company} I built multi-agent LangChain routers
            and MCP servers with Redis semantic caching to cut redundant LLM
            calls, and worked on model evaluation and regression pipelines as an{" "}
            {experience.roles[1]?.role} at {experience.roles[1]?.company}. Along
            the way, I&apos;ve co-invented an IoT safety patent (South Africa
            No. 2025/09833), published in Springer (ICRAAI), and contributed
            merged fixes to OSWorld and supabase/wrappers.
          </p>

          <div
            style={{ animationDelay: "150ms" }}
            className="animate-fade-in grid grid-cols-1 gap-2.5 sm:grid-cols-2"
          >
            {TOP_PROOF_LINKS.map((proof) => (
              <a
                key={proof.href}
                href={proof.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between border border-[var(--ink)]/25 bg-[var(--surface)] p-2.5 transition-colors duration-150 hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-medium text-[var(--accent)]">
                    {proof.tag}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-[var(--muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                  >
                    {"→"}
                  </span>
                </div>
                <div className="mt-1.5 font-sans text-sm font-semibold text-[var(--ink)]">
                  {proof.title}
                </div>
                <div className="mt-0.5 font-sans text-xs text-[var(--ink)]/75">
                  {proof.subtitle}
                </div>
              </a>
            ))}
          </div>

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
                className="border-r border-b border-[var(--ink)]/25 px-3.5 py-2"
              >
                <dt className="font-mono text-[11px] text-[var(--muted)]">
                  {item.label}
                </dt>
                <dd className="mt-0.5 font-mono text-xs text-[var(--ink)]">
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 underline decoration-[var(--ink)]/30 underline-offset-4 transition-colors duration-150 hover:text-[var(--accent)] hover:decoration-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
                    >
                      <span>{item.value}</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-150 group-hover:translate-x-0.5"
                      >
                        {"→"}
                      </span>
                    </a>
                  ) : (
                    item.value
                  )}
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
