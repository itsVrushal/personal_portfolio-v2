"use client";

import { useEffect, useRef, useState } from "react";
import { skills } from "@/lib/data";
import { AsciiDivider } from "./AsciiDivider";
import { FadeIn } from "./FadeIn";

interface SkillRow {
  category: string;
  level: number;
  maxLevel: number;
  items: string;
}

const SKILL_ROWS: readonly SkillRow[] = [
  {
    category: "Agentic AI & RAG",
    level: 9,
    maxLevel: 10,
    items: skills.agentic_ai.join(", "),
  },
  {
    category: "Systems & Backend",
    level: 9,
    maxLevel: 10,
    items: [
      ...skills.languages.slice(0, 4),
      ...skills.databases_vectors.slice(1, 5),
      ...skills.backend_networking.slice(0, 3),
    ].join(", "),
  },
  {
    category: "ML & Vision",
    level: 8,
    maxLevel: 10,
    items: skills.ml_vision.join(", "),
  },
  {
    category: "Web & Edge Infra",
    level: 8,
    maxLevel: 10,
    items: [
      ...skills.web_interfaces,
      ...skills.mlops_infra.slice(0, 4),
      ...skills.backend_networking.slice(4, 7),
    ].join(", "),
  },
];

const TARGET_LEVELS = SKILL_ROWS.map((row) => row.level);

export function SkillsSection() {
  const listRef = useRef<HTMLUListElement>(null);
  const [filledCounts, setFilledCounts] = useState<number[]>(TARGET_LEVELS);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.92) {
      return;
    }

    setFilledCounts(SKILL_ROWS.map(() => 0));
    const timers: Array<ReturnType<typeof setTimeout>> = [];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            SKILL_ROWS.forEach((row, rowIndex) => {
              for (let step = 1; step <= row.level; step += 1) {
                const timer = setTimeout(() => {
                  setFilledCounts((prev) => {
                    const next = [...prev];
                    next[rowIndex] = step;
                    return next;
                  });
                }, rowIndex * 90 + step * 45);
                timers.push(timer);
              }
            });
            break;
          }
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      timers.forEach((t) => clearTimeout(t));
    };
  }, []);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-16 py-10 sm:py-14"
    >
      <AsciiDivider label="//05 SKILLS" className="mb-8" />

      <FadeIn>
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2
            id="skills-heading"
            className="font-sans text-2xl font-semibold tracking-tight text-[var(--ink)] text-balance sm:text-3xl"
          >
            Technical Stack
          </h2>
          <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
            [ 04 DOMAINS ]
          </span>
        </div>

        <ul
          ref={listRef}
          className="divide-y divide-[var(--ink)]/20 border border-[var(--ink)]/20"
        >
          {SKILL_ROWS.map((skill, index) => {
            const activeCount = filledCounts[index] ?? skill.level;
            const filled = "█".repeat(activeCount);
            const empty = "░".repeat(skill.maxLevel - activeCount);

            return (
              <li
                key={skill.category}
                className="grid grid-cols-1 gap-2 p-4 transition-colors duration-150 hover:bg-[var(--ink)]/[0.03] md:grid-cols-[200px_120px_minmax(0,1fr)] md:items-baseline md:gap-6 md:px-5 md:py-4"
              >
                <div className="flex items-baseline justify-between gap-3 md:contents">
                  <span className="font-mono text-sm font-medium text-[var(--ink)]">
                    {skill.category}
                  </span>
                  <span
                    className="font-mono text-sm whitespace-nowrap select-none tabular-nums"
                    aria-label={`${skill.level} out of ${skill.maxLevel}`}
                  >
                    <span className="text-[var(--accent)]">{filled}</span>
                    <span className="text-[var(--ink)]/25">{empty}</span>
                  </span>
                </div>
                <p className="font-mono text-xs leading-relaxed text-[var(--ink)]/80 text-pretty sm:text-sm">
                  {skill.items}
                </p>
              </li>
            );
          })}
        </ul>
      </FadeIn>
    </section>
  );
}
