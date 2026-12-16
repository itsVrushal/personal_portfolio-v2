"use client";

import React, { useState } from "react";
import { PixelPortrait } from "./PixelPortrait";
import { SemanticRouterViz } from "./SemanticRouterViz";

type VisualTab = "portrait" | "router";

export function HeroVisualStage() {
  const [tab, setTab] = useState<VisualTab>("portrait");

  return (
    <div className="min-w-0 space-y-2.5">
      <div
        role="tablist"
        aria-label="Hero visual mode"
        className="grid grid-cols-2 border border-[var(--ink)] bg-[var(--bg)] font-mono text-xs"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "portrait"}
          onClick={() => setTab("portrait")}
          className={`min-h-[36px] cursor-pointer border-r border-[var(--ink)] px-3 py-1.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2 ${
            tab === "portrait"
              ? "bg-[var(--ink)] text-[var(--bg)]"
              : "bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)]"
          }`}
        >
          {"[ fig.0 PORTRAIT ]"}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "router"}
          onClick={() => setTab("router")}
          className={`min-h-[36px] cursor-pointer px-3 py-1.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2 ${
            tab === "router"
              ? "bg-[var(--ink)] text-[var(--bg)]"
              : "bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)]"
          }`}
        >
          {"[ fig.1 ROUTER ]"}
        </button>
      </div>

      {tab === "portrait" ? <PixelPortrait /> : <SemanticRouterViz />}
    </div>
  );
}
