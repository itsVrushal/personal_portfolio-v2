"use client";

import React, { useEffect, useState } from "react";
import { AsciiDivider } from "./AsciiDivider";

interface ProjectLink {
  label: string;
  href: string;
}

interface EditorialProject {
  id: string;
  code: string;
  shortCode: string;
  title: string;
  description: string;
  tags: readonly string[];
  links: readonly ProjectLink[];
  note?: string;
  stickyTopClass: string;
}

const PROJECTS: readonly EditorialProject[] = [
  {
    id: "project-a",
    code: "[A]",
    shortCode: "//A",
    title: "Multi-Agentic AI Orchestration Network (PTC)",
    description:
      "Autonomous LangChain cross-database router over Snowflake and PostgreSQL with Redis semantic caching delivering an 801× speedup (31.9s → 0.03s) and 10–50ms cache hits.",
    tags: ["Python", "LangChain", "Redis", "Snowflake", "PostgreSQL", "MCP"],
    links: [],
    note: "[ INTERNAL // PTC PUNE ]",
    stickyTopClass: "lg:top-20",
  },
  {
    id: "project-b",
    code: "[B]",
    shortCode: "//B",
    title: "Proof-Sheet",
    description:
      "Client-side editorial Hacker News reader compiled from Rust (Leptos 0.8 CSR) to WebAssembly with offline JSON snapshot fallback and Canvas 2D ink trail.",
    tags: ["Rust", "Leptos", "WebAssembly", "Trunk", "Canvas 2D"],
    links: [
      { label: "View", href: "https://proof--sheet.vercel.app/" },
      { label: "Source", href: "https://github.com/itsVrushal/Proof-Sheet" },
    ],
    stickyTopClass: "lg:top-24",
  },
  {
    id: "project-c",
    code: "[C]",
    shortCode: "//C",
    title: "GitHub Activity Tracker",
    description:
      "Go + Templ + HTMX activity reader turning any GitHub username into a live event feed and annual contribution calendar with in-memory caching.",
    tags: ["Go", "Templ", "HTMX", "GitHub API", "Docker"],
    links: [
      {
        label: "View",
        href: "https://githubactivitytracker.vercel.app/",
      },
      {
        label: "Source",
        href: "https://github.com/itsVrushal/Github-activity-tracker",
      },
    ],
    stickyTopClass: "lg:top-28",
  },
  {
    id: "project-d",
    code: "[D]",
    shortCode: "//D",
    title: "OSWorld: GIMP Evaluator Fixes",
    description:
      "Fixed image-evaluator edge cases and added 22 offline regression tests for the OSWorld computer-use agent benchmark (merged into main via PR #681).",
    tags: ["Python", "OpenCV", "Pillow", "NumPy", "Pytest"],
    links: [
      {
        label: "View PR",
        href: "https://github.com/xlang-ai/OSWorld/pull/681",
      },
    ],
    stickyTopClass: "lg:top-32",
  },
];

export function WorkSection() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);

  useEffect(() => {
    const elements = PROJECTS.map((p) => document.getElementById(p.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: 0.1,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleIndexClick = (id: string) => {
    setActiveId(id);
    const target = document.getElementById(id);
    if (!target) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-16 py-10 sm:py-14"
    >
      <AsciiDivider label="//02 WORK" className="mb-6" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
          <div className="space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-xs text-[#555555]">
                {"[ 04 INDEXED ]"}
              </span>
              <span className="font-mono text-xs text-[#2F9E44]">
                {PROJECTS.find((p) => p.id === activeId)?.code ?? "[A]"}
              </span>
            </div>
            <h2
              id="work-heading"
              className="min-w-0 break-words font-sans text-2xl font-semibold tracking-tight text-[#1A1A1A] text-balance sm:text-3xl"
            >
              Selected Systems &amp; Projects
            </h2>
            <p className="font-sans text-sm leading-relaxed text-[#1A1A1A]/75 text-pretty">
              Production AI orchestration, compiled WebAssembly readers, Go
              services, and benchmark verification suites.
            </p>
          </div>

          <nav
            aria-label="Project index"
            className="hidden border-t border-l border-[#1A1A1A]/25 lg:block"
          >
            {PROJECTS.map((project) => {
              const isActive = activeId === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => handleIndexClick(project.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`flex w-full items-baseline gap-2.5 border-r border-b border-[#1A1A1A]/25 px-3 py-2.5 text-left font-mono text-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#2F9E44] focus-visible:outline-offset-2 ${
                    isActive
                      ? "bg-[#2F9E44]/10 text-[#1A1A1A]"
                      : "bg-[#F1F0EC] text-[#555555] hover:text-[#1A1A1A]"
                  }`}
                >
                  <span
                    className={`shrink-0 font-medium ${
                      isActive ? "text-[#2F9E44]" : "text-[#555555]"
                    }`}
                  >
                    {project.shortCode}
                  </span>
                  <span className="min-w-0 truncate">{project.title}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-6 pb-4 lg:col-span-8">
          {PROJECTS.map((project) => {
            const isActive = activeId === project.id;
            return (
              <article
                key={project.id}
                id={project.id}
                className={`scroll-mt-24 flex min-w-0 flex-col justify-between gap-6 border border-[#1A1A1A] bg-[#F1F0EC] p-5 transition-colors duration-150 sm:p-6 lg:sticky ${project.stickyTopClass} ${
                  isActive ? "border-[#1A1A1A]" : "border-[#1A1A1A]/80"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-[#2F9E44]">
                      {project.code}
                    </span>
                    <span className="font-mono text-[11px] text-[#555555]">
                      {project.shortCode}
                    </span>
                  </div>

                  <h3 className="min-w-0 break-words font-sans text-lg font-semibold leading-snug tracking-tight text-[#1A1A1A] sm:text-xl">
                    {project.title}
                  </h3>

                  <p className="font-sans text-sm leading-relaxed text-[#1A1A1A]/80 text-pretty">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <ul
                    aria-label={`${project.title} technologies`}
                    className="flex flex-wrap gap-1.5"
                  >
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-[#1A1A1A]/20 px-1.5 py-0.5 font-mono text-[11px] leading-tight text-[#555555]"
                      >
                        {`[ ${tag} ]`}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-4 border-t border-[#1A1A1A]/15 pt-3 font-mono text-xs">
                    {project.links.length > 0 ? (
                      project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1 text-[#1A1A1A] underline-offset-4 transition-colors duration-150 hover:text-[#2F9E44] hover:underline focus-visible:outline-2 focus-visible:outline-[#2F9E44] focus-visible:outline-offset-2"
                        >
                          <span>{link.label}</span>
                          <span
                            aria-hidden="true"
                            className="arrow-shift inline-block transition-transform duration-150 group-hover:translate-x-0.5"
                          >
                            →
                          </span>
                        </a>
                      ))
                    ) : (
                      <span className="text-[#555555]">{project.note}</span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
