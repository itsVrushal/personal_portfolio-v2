"use client";

import React, { useEffect, useState } from "react";
import { personalInfo, projects, type Project } from "@/lib/data";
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

interface AdditionalProject {
  index: string;
  title: string;
  hook: string;
  summary: string;
  links: readonly ProjectLink[];
}

const STICKY_TOP_CLASSES = [
  "lg:top-20",
  "lg:top-24",
  "lg:top-28",
  "lg:top-32",
] as const;

function getProjectLinks(project: Project): ProjectLink[] {
  const links: ProjectLink[] = [];
  if (project.link) {
    links.push({
      label: project.linkLabel === "PR" ? "View PR" : (project.linkLabel ?? "Live"),
      href: project.link,
    });
  }
  if (project.extraLinks) {
    links.push(...project.extraLinks);
  }
  if (project.github) {
    links.push({ label: "Source", href: project.github });
  }
  if (project.colab) {
    links.push({ label: "Colab", href: project.colab });
  }
  return links;
}

const PROJECTS: readonly EditorialProject[] = projects
  .filter((p) => p.featured)
  .map((p, idx) => {
    const letter = String.fromCharCode(65 + idx);
    return {
      id: `project-${letter.toLowerCase()}`,
      code: `[${letter}]`,
      shortCode: `//${letter}`,
      title: p.name,
      description: p.description.join(" "),
      tags: p.tech,
      links: getProjectLinks(p),
      note: p.note,
      stickyTopClass: STICKY_TOP_CLASSES[idx % STICKY_TOP_CLASSES.length],
    };
  });

const ADDITIONAL_PROJECTS: readonly AdditionalProject[] = projects
  .filter((p) => !p.featured)
  .map((p, idx) => ({
    index: String(idx + 1).padStart(2, "0"),
    title: p.name,
    hook: p.organization,
    summary: p.description[0] ?? "",
    links: getProjectLinks(p),
  }));

export function WorkSection() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [showAllArchived, setShowAllArchived] = useState(false);

  const visibleArchived = showAllArchived
    ? ADDITIONAL_PROJECTS
    : ADDITIONAL_PROJECTS.slice(0, 4);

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
              <span className="font-mono text-xs text-[var(--muted)]">
                {`[ ${String(PROJECTS.length).padStart(2, "0")} INDEXED ]`}
              </span>
              <span className="font-mono text-xs text-[var(--accent)]">
                {PROJECTS.find((p) => p.id === activeId)?.code ?? "[A]"}
              </span>
            </div>
            <h2
              id="work-heading"
              className="min-w-0 break-words font-sans text-2xl font-semibold tracking-tight text-[var(--ink)] text-balance sm:text-3xl"
            >
              Selected Systems &amp; Projects
            </h2>
            <p className="font-sans text-sm leading-relaxed text-[var(--ink)]/75 text-pretty">
              Open-source benchmark fixes, compiled WebAssembly readers, Python
              verification pipelines, and Go services.
            </p>
          </div>

          <nav
            aria-label="Project index"
            className="hidden border-t border-l border-[var(--ink)]/25 lg:block"
          >
            {PROJECTS.map((project) => {
              const isActive = activeId === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => handleIndexClick(project.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`flex w-full items-baseline gap-2.5 border-r border-b border-[var(--ink)]/25 px-3 py-2.5 text-left font-mono text-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2 ${
                    isActive
                      ? "bg-[var(--accent)]/10 text-[var(--ink)]"
                      : "bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  <span
                    className={`shrink-0 font-medium ${
                      isActive ? "text-[var(--accent)]" : "text-[var(--muted)]"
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
                className={`scroll-mt-24 flex min-w-0 flex-col justify-between gap-6 border bg-[var(--surface)] p-5 transition-colors duration-150 sm:p-6 lg:sticky ${project.stickyTopClass} ${
                  isActive ? "border-[var(--ink)]" : "border-[var(--ink)]/80"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-[var(--accent)]">
                      {project.code}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--muted)]">
                      {project.shortCode}
                    </span>
                  </div>

                  <h3 className="min-w-0 break-words font-sans text-lg font-semibold leading-snug tracking-tight text-[var(--ink)] sm:text-xl">
                    {project.title}
                  </h3>

                  <p className="font-sans text-sm leading-relaxed text-[var(--ink)]/80 text-pretty">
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
                        className="border border-[var(--ink)]/20 px-1.5 py-0.5 font-mono text-[11px] leading-tight text-[var(--muted)]"
                      >
                        {`[ ${tag} ]`}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-4 border-t border-[var(--ink)]/15 pt-3 font-mono text-xs">
                    {project.links.length > 0 ? (
                      project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1 text-[var(--ink)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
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
                      <span className="text-[var(--muted)]">
                        {project.note}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-2 lg:sticky lg:top-24 lg:col-span-4">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-xs text-[var(--muted)]">
              {`[ ${ADDITIONAL_PROJECTS.length} ARCHIVED ]`}
            </span>
            <span className="font-mono text-xs text-[var(--accent)]">
              {"//MORE"}
            </span>
          </div>
          <h3 className="font-sans text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl">
            Additional Projects
          </h3>
          <p className="font-sans text-sm leading-relaxed text-[var(--ink)]/75 text-pretty">
            WebAssembly tools, Go services, published ML studies, and applied
            computer-vision experiments.
          </p>
          <div className="pt-2">
            <a
              href={`https://${personalInfo.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-mono text-xs text-[var(--ink)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
            >
              <span>{`[ ${personalInfo.github}`}</span>
              <span
                aria-hidden="true"
                className="arrow-shift inline-block transition-transform duration-150 group-hover:translate-x-0.5"
              >
                →
              </span>
              <span>{"]"}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ul className="grid grid-cols-1 border-t border-l border-[var(--ink)]/25">
            {visibleArchived.map((item) => (
              <li
                key={item.index}
                className="grid grid-cols-1 gap-3 border-r border-b border-[var(--ink)]/25 bg-[var(--bg)] px-4 py-3 transition-colors duration-150 hover:bg-[var(--ink)]/[0.03] sm:grid-cols-12 sm:items-start sm:gap-4"
              >
                <div className="flex items-baseline gap-2.5 sm:col-span-5">
                  <span className="shrink-0 font-mono text-xs font-medium text-[var(--accent)]">
                    {`[${item.index}]`}
                  </span>
                  <div className="min-w-0 space-y-1">
                    <div className="font-sans text-sm font-semibold leading-snug text-[var(--ink)]">
                      {item.title}
                    </div>
                    <div className="font-mono text-[11px] text-[var(--muted)]">
                      {`[ ${item.hook} ]`}
                    </div>
                  </div>
                </div>

                <p className="font-sans text-xs leading-relaxed text-[var(--ink)]/80 sm:col-span-5">
                  {item.summary}
                </p>

                <div className="flex flex-wrap items-center gap-3 font-mono text-xs sm:col-span-2 sm:justify-end">
                  {item.links.length > 0 ? (
                    item.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 text-[var(--ink)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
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
                    <span className="text-[11px] text-[var(--muted)]">
                      {"[ ARCHIVE ]"}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setShowAllArchived((prev) => !prev)}
              aria-expanded={showAllArchived}
              className="min-h-[36px] border border-[var(--ink)]/25 bg-[var(--bg)] px-4 py-2 font-mono text-xs text-[var(--ink)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
            >
              {showAllArchived
                ? "[ SHOW LESS ↑ ]"
                : `[ SHOW ALL ${ADDITIONAL_PROJECTS.length} ARCHIVED ↓ ]`}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
