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
      "Autonomous LangChain cross-database router over Snowflake and PostgreSQL with Redis semantic caching delivering an 801× speedup (31.9s → 0.03s) and 10–50ms cache hits across 1.15M+ tokens.",
    tags: ["Python", "LangChain", "Redis", "Snowflake", "PostgreSQL", "MCP"],
    links: [],
    note: "[ INTERNAL // PTC PUNE ]",
    stickyTopClass: "lg:top-20",
  },
  {
    id: "project-b",
    code: "[B]",
    shortCode: "//B",
    title: "Scalable Video Monitoring & Edge Streaming Platform",
    description:
      "Edge-to-cloud video infrastructure converting raw RTSP feeds into ultra-low-latency WebRTC streams over a secure Edge Gateway and VPN layer across 300+ active sites.",
    tags: ["WebRTC", "RTSP", "VPN", "Edge Gateway", "Python"],
    links: [],
    note: "[ PRODUCTION // 300+ SITES ]",
    stickyTopClass: "lg:top-24",
  },
  {
    id: "project-c",
    code: "[C]",
    shortCode: "//C",
    title: "Intelligent Metro Safety & Accident Detection (Pune MahaMetro)",
    description:
      "Dockerized YOLOv8 edge-inference pipeline for real-time CCTV platform safety monitoring at 95% detection accuracy — the technical basis for granted South Africa Patent No. 2025/09833.",
    tags: ["Python", "YOLOv8", "PyTorch", "Docker", "OpenCV"],
    links: [],
    note: "[ PATENTED // ZA 2025/09833 ]",
    stickyTopClass: "lg:top-28",
  },
  {
    id: "project-d",
    code: "[D]",
    shortCode: "//D",
    title: "OSWorld: GIMP Evaluator Fixes",
    description:
      "Fixed image-evaluator edge cases and added 22 offline regression tests (47 passing across adjacent suites) for the OSWorld computer-use agent benchmark (merged into main via PR #681).",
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

interface AdditionalProject {
  index: string;
  title: string;
  hook: string;
  summary: string;
  links: readonly ProjectLink[];
}

const ADDITIONAL_PROJECTS: readonly AdditionalProject[] = [
  {
    index: "01",
    title: "Edge AI Inference & MLOps Pipeline",
    hook: "3.4× throughput · sub-30ms",
    summary:
      "Fine-tuned and deployed quantized models across NVIDIA DGX Spark and ARM edge nodes, shifting LangChain workloads off cloud APIs.",
    links: [],
  },
  {
    index: "02",
    title: "Proof-Sheet",
    hook: "Rust · Leptos · WASM",
    summary:
      "Client-side editorial Hacker News reader compiled to WebAssembly with offline JSON snapshot fallback and Canvas 2D ink trail.",
    links: [
      { label: "Live", href: "https://proof--sheet.vercel.app/" },
      { label: "Source", href: "https://github.com/itsVrushal/Proof-Sheet" },
    ],
  },
  {
    index: "03",
    title: "GitHub Activity Tracker",
    hook: "Go · Templ · HTMX",
    summary:
      "Activity reader turning any GitHub username into a live event feed and annual contribution calendar with in-memory caching.",
    links: [
      { label: "Live", href: "https://githubactivitytracker.vercel.app/" },
      {
        label: "Source",
        href: "https://github.com/itsVrushal/Github-activity-tracker",
      },
    ],
  },
  {
    index: "04",
    title: "Doc Policy Verifier",
    hook: "Python · BM25 · NLI",
    summary:
      "Deterministic zero-dependency Python 3 claim verifier checking AI answers against policy docs across 5 verdicts, with optional BM25 + DeBERTa NLI mode and Vercel web demo.",
    links: [
      {
        label: "Live",
        href: "https://ai-answer-verifier-from-document-po.vercel.app",
      },
      {
        label: "Source",
        href: "https://github.com/itsVrushal/AI-answer-verifier-from-document-policy",
      },
    ],
  },
  {
    index: "05",
    title: "Natural Language to Selenium Test Agent",
    hook: "80% less QA effort · PTC",
    summary:
      "RAG-based agent with ChromaDB and Redis semantic caching translating specs into self-correcting Selenium test scripts 3× faster.",
    links: [],
  },
  {
    index: "06",
    title: "Real-Time Pothole Detection & Road Assessment",
    hook: "YOLOv8m · 75–90 FPS",
    summary:
      "Trained YOLOv8m road-surface detector achieving 11–14ms GPU inference per frame for automated onboard road condition audits.",
    links: [
      {
        label: "Colab",
        href: "https://colab.research.google.com/drive/1ch5FIPDii44S8kyYiUnjZxil9OzGMVtA?usp=sharing",
      },
    ],
  },
  {
    index: "07",
    title: "Cyberbullying Detection",
    hook: "Springer LNNS · 92.92% acc",
    summary:
      "Benchmarked 9 ML classifiers across 47,000+ social records with TF-IDF and Ensemble Bagging (94.5% F1), published at ICTIS 2024.",
    links: [],
  },
  {
    index: "08",
    title: "Turbofan Jet Engine Predictive Maintenance (RUL)",
    hook: "Stacked LSTM · NASA C-MAPSS",
    summary:
      "Multi-sensor 60-cycle sliding-window LSTM predicting Remaining Useful Life with 12.40 MAE and 0.756 R².",
    links: [
      {
        label: "Colab",
        href: "https://colab.research.google.com/drive/1maDLJrOS7Zj-Z8gQJtRt1I0kbTxj6c4B?usp=sharing",
      },
    ],
  },
  {
    index: "09",
    title: "Capacitated Vehicle Routing Optimization (CVRP)",
    hook: "TLBO · Bing Maps · Folium",
    summary:
      "Metaheuristic fleet router enforcing 4,000 kg payload and 9-hour shift constraints with live Bing Maps distance matrices.",
    links: [
      {
        label: "Colab",
        href: "https://colab.research.google.com/drive/1pJKc40fl8vdskATPUnYom1fIVGQCf7td?usp=sharing",
      },
    ],
  },
  {
    index: "10",
    title: "Deep Transfer Learning for Harassment Localization",
    hook: "DenseNet121 · Smooth L1",
    summary:
      "Bounding-box regression over Pascal VOC XML surveillance annotations with mean IoU checkpointing.",
    links: [
      {
        label: "Colab",
        href: "https://colab.research.google.com/drive/1n-mUCxxbnIQt1k6rYJ9LxMuYIN5poOby?usp=sharing",
      },
    ],
  },
  {
    index: "11",
    title: "Parkinson's Disease Detection via Spiral Drawings",
    hook: "CNN · 93% accuracy",
    summary:
      "Non-invasive screening pipeline classifying motor tremor patterns in hand-drawn spirals and waves.",
    links: [
      {
        label: "Colab",
        href: "https://colab.research.google.com/drive/1eLHgAEEaCyGjWD1bzy8d65srvwGPzCLu?usp=sharing",
      },
    ],
  },
  {
    index: "12",
    title: "Protein Structural Classification",
    hook: "16k+ PDB structures · 87.87%",
    summary:
      "Benchmarked 9 classifiers across crystallographic attributes from the Protein Data Bank with 10-fold cross-validation.",
    links: [
      {
        label: "Colab",
        href: "https://colab.research.google.com/drive/1zUUGLhsI5GhiXumNV0HoK-O3i1x3F55X?usp=sharing",
      },
    ],
  },
  {
    index: "13",
    title: "Autonomous Women Safety Surveillance",
    hook: "YOLOv5 · OpenCV",
    summary:
      "Frame-by-frame YOLOv5 surveillance classifier exporting annotated incident monitoring streams.",
    links: [
      {
        label: "Colab",
        href: "https://colab.research.google.com/drive/1DCSLXlu-JABWnB6B6dR1pD4bpNibDZ0J?usp=sharing",
      },
    ],
  },
  {
    index: "14",
    title: "Skin Cancer Detection using Machine Learning",
    hook: "CNN · VIT Pune",
    summary:
      "Image-based preliminary dermatological screening model built for low-resource clinical triage.",
    links: [],
  },
];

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
      <AsciiDivider label="//03 WORK" className="mb-6" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
          <div className="space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-xs text-[var(--muted)]">
                {"[ 04 INDEXED ]"}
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
              Production AI orchestration, compiled WebAssembly readers, Go
              services, and benchmark verification suites.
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
              href="https://github.com/itsVrushal"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-mono text-xs text-[var(--ink)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
            >
              <span>{"[ github.com/itsVrushal"}</span>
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
