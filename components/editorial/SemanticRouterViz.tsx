"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

type ClusterId = "REDIS_CACHE" | "SNOWFLAKE" | "POSTGRES";

interface ClusterDef {
  id: ClusterId;
  label: string;
  cx: number;
  cy: number;
  nodes: readonly [number, number][];
}

interface QueryStep {
  tick: string;
  qx: number;
  qy: number;
  target: ClusterId;
  targetNode: readonly [number, number];
  cos: string;
  latency: string;
  status: "CACHE HIT" | "ROUTING";
}

interface ThemePalette {
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  accent: string;
}

const GRID_SIZE = 24;

const CLUSTERS: readonly ClusterDef[] = [
  {
    id: "REDIS_CACHE",
    label: "REDIS_CACHE",
    cx: 6,
    cy: 6,
    nodes: [
      [4, 4],
      [6, 4],
      [8, 5],
      [5, 6],
      [7, 7],
      [4, 8],
      [7, 5],
    ],
  },
  {
    id: "SNOWFLAKE",
    label: "SNOWFLAKE",
    cx: 17,
    cy: 7,
    nodes: [
      [15, 5],
      [18, 5],
      [16, 7],
      [19, 7],
      [17, 9],
      [20, 8],
    ],
  },
  {
    id: "POSTGRES",
    label: "POSTGRES",
    cx: 12,
    cy: 18,
    nodes: [
      [10, 16],
      [13, 16],
      [11, 18],
      [14, 18],
      [12, 20],
      [9, 19],
    ],
  },
];

const QUERY_SEQUENCE: readonly QueryStep[] = [
  {
    tick: "042",
    qx: 8,
    qy: 9,
    target: "REDIS_CACHE",
    targetNode: [7, 7],
    cos: "0.94",
    latency: "14ms",
    status: "CACHE HIT",
  },
  {
    tick: "043",
    qx: 14,
    qy: 11,
    target: "SNOWFLAKE",
    targetNode: [16, 7],
    cos: "0.71",
    latency: "1.2s",
    status: "ROUTING",
  },
  {
    tick: "044",
    qx: 6,
    qy: 8,
    target: "REDIS_CACHE",
    targetNode: [5, 6],
    cos: "0.96",
    latency: "11ms",
    status: "CACHE HIT",
  },
  {
    tick: "045",
    qx: 11,
    qy: 14,
    target: "POSTGRES",
    targetNode: [11, 18],
    cos: "0.68",
    latency: "840ms",
    status: "ROUTING",
  },
  {
    tick: "046",
    qx: 9,
    qy: 6,
    target: "REDIS_CACHE",
    targetNode: [7, 5],
    cos: "0.92",
    latency: "19ms",
    status: "CACHE HIT",
  },
  {
    tick: "047",
    qx: 5,
    qy: 7,
    target: "REDIS_CACHE",
    targetNode: [4, 8],
    cos: "0.95",
    latency: "16ms",
    status: "CACHE HIT",
  },
];

function hexToRgba(color: string, alpha: number): string {
  const hex = color.trim().replace("#", "");
  if (hex.length === 6) {
    const r = Number.parseInt(hex.slice(0, 2), 16);
    const g = Number.parseInt(hex.slice(2, 4), 16);
    const b = Number.parseInt(hex.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
  }
  return color;
}

function readThemePalette(): ThemePalette {
  if (typeof window === "undefined") {
    return {
      bg: "#F1F0EC",
      surface: "#F1F0EC",
      ink: "#1A1A1A",
      muted: "#555555",
      accent: "#2F9E44",
    };
  }
  const styles = getComputedStyle(document.documentElement);
  return {
    bg: styles.getPropertyValue("--bg").trim() || "#F1F0EC",
    surface: styles.getPropertyValue("--surface").trim() || "#F1F0EC",
    ink: styles.getPropertyValue("--ink").trim() || "#1A1A1A",
    muted: styles.getPropertyValue("--muted").trim() || "#555555",
    accent: styles.getPropertyValue("--accent").trim() || "#2F9E44",
  };
}

export function SemanticRouterViz() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [phase, setPhase] = useState<"scan" | "snap">("snap");

  const current = QUERY_SEQUENCE[stepIndex];

  const drawGrid = useCallback(
    (step: QueryStep, currentPhase: "scan" | "snap") => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const palette = readThemePalette();
      const dpr =
        typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
      const displaySize = canvas.clientWidth || 336;
      const pixelSize = Math.round(displaySize * dpr);

      if (canvas.width !== pixelSize || canvas.height !== pixelSize) {
        canvas.width = pixelSize;
        canvas.height = pixelSize;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      const cell = displaySize / GRID_SIZE;

      // Background
      ctx.fillStyle = palette.surface;
      ctx.fillRect(0, 0, displaySize, displaySize);

      // 24x24 grid lines
      ctx.strokeStyle = hexToRgba(palette.ink, 0.08);
      ctx.lineWidth = 1;
      for (let i = 1; i < GRID_SIZE; i += 1) {
        const pos = Math.round(i * cell) + 0.5;
        ctx.beginPath();
        ctx.moveTo(pos, 0);
        ctx.lineTo(pos, displaySize);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, pos);
        ctx.lineTo(displaySize, pos);
        ctx.stroke();
      }

      // Draw clusters & nodes
      for (const cluster of CLUSTERS) {
        const isRedis = cluster.id === "REDIS_CACHE";
        const isTarget = step.target === cluster.id;

        const xs = cluster.nodes.map(([x]) => x);
        const ys = cluster.nodes.map(([, y]) => y);
        const minX = Math.min(...xs) - 1;
        const maxX = Math.max(...xs) + 2;
        const minY = Math.min(...ys) - 1;
        const maxY = Math.max(...ys) + 2;

        ctx.strokeStyle = isRedis
          ? hexToRgba(palette.accent, isTarget ? 0.7 : 0.38)
          : hexToRgba(palette.ink, isTarget ? 0.58 : 0.22);
        ctx.lineWidth = 1;
        ctx.strokeRect(
          Math.round(minX * cell) + 0.5,
          Math.round(minY * cell) + 0.5,
          Math.round((maxX - minX) * cell),
          Math.round((maxY - minY) * cell)
        );

        // Cluster label
        ctx.font = "600 9px monospace";
        ctx.fillStyle = isRedis
          ? palette.accent
          : hexToRgba(palette.ink, 0.75);
        ctx.fillText(
          cluster.label,
          Math.round(minX * cell) + 3,
          Math.max(10, Math.round(minY * cell) - 4)
        );

        // Cluster nodes
        for (const [nx, ny] of cluster.nodes) {
          const isMatchedNode =
            currentPhase === "snap" &&
            isTarget &&
            nx === step.targetNode[0] &&
            ny === step.targetNode[1];

          ctx.fillStyle = isRedis
            ? isMatchedNode
              ? palette.accent
              : hexToRgba(palette.accent, 0.35)
            : isMatchedNode
              ? palette.ink
              : hexToRgba(palette.ink, 0.25);

          const pad = Math.max(1, Math.floor(cell * 0.16));
          ctx.fillRect(
            Math.round(nx * cell) + pad,
            Math.round(ny * cell) + pad,
            Math.max(2, Math.round(cell) - pad * 2),
            Math.max(2, Math.round(cell) - pad * 2)
          );
        }
      }

      // Neighbor scan ring around query vector during scan phase
      const neighbors: readonly [number, number][] = [
        [step.qx - 1, step.qy],
        [step.qx + 1, step.qy],
        [step.qx, step.qy - 1],
        [step.qx, step.qy + 1],
        [step.qx - 1, step.qy - 1],
        [step.qx + 1, step.qy + 1],
      ];

      ctx.fillStyle =
        currentPhase === "scan"
          ? hexToRgba(palette.accent, 0.2)
          : hexToRgba(palette.ink, 0.08);
      for (const [sx, sy] of neighbors) {
        if (sx >= 0 && sx < GRID_SIZE && sy >= 0 && sy < GRID_SIZE) {
          ctx.fillRect(
            Math.round(sx * cell) + 1,
            Math.round(sy * cell) + 1,
            Math.max(2, Math.round(cell) - 2),
            Math.max(2, Math.round(cell) - 2)
          );
        }
      }

      // Routing vector line from query to target node
      const qCenterX = (step.qx + 0.5) * cell;
      const qCenterY = (step.qy + 0.5) * cell;
      const tCenterX = (step.targetNode[0] + 0.5) * cell;
      const tCenterY = (step.targetNode[1] + 0.5) * cell;

      const isHit = step.status === "CACHE HIT";
      ctx.strokeStyle = isHit ? palette.accent : palette.ink;
      ctx.lineWidth = currentPhase === "snap" ? 1.5 : 1;
      if (currentPhase === "scan") {
        ctx.setLineDash([3, 3]);
      } else {
        ctx.setLineDash([]);
      }
      ctx.beginPath();
      ctx.moveTo(qCenterX, qCenterY);
      ctx.lineTo(tCenterX, qCenterY);
      ctx.lineTo(tCenterX, tCenterY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Query origin cell
      ctx.fillStyle = palette.ink;
      ctx.fillRect(
        Math.round(step.qx * cell) + 1,
        Math.round(step.qy * cell) + 1,
        Math.max(3, Math.round(cell) - 2),
        Math.max(3, Math.round(cell) - 2)
      );

      // Highlight ring on snapped target
      if (currentPhase === "snap") {
        ctx.strokeStyle = isHit ? palette.accent : palette.ink;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(
          Math.round(step.targetNode[0] * cell) - 1.5,
          Math.round(step.targetNode[1] * cell) - 1.5,
          Math.round(cell) + 3,
          Math.round(cell) + 3
        );
      }

      ctx.restore();
    },
    []
  );

  useEffect(() => {
    drawGrid(current, phase);
  }, [current, phase, drawGrid]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleResize = () => drawGrid(current, phase);
    window.addEventListener("resize", handleResize);

    const observer = new MutationObserver(() => {
      drawGrid(current, phase);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => {
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
    };
  }, [current, phase, drawGrid]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setPhase((prevPhase) => {
        if (prevPhase === "scan") {
          return "snap";
        }
        setStepIndex((prevIdx) => (prevIdx + 1) % QUERY_SEQUENCE.length);
        return "scan";
      });
    }, 850);

    return () => window.clearInterval(timer);
  }, []);

  const handleStep = () => {
    setPhase("snap");
    setStepIndex((prev) => (prev + 1) % QUERY_SEQUENCE.length);
  };

  const isHit = current.status === "CACHE HIT";

  return (
    <figure className="min-w-0">
      <div className="border border-[var(--ink)] bg-[var(--surface)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ink)]/20 px-3 py-2 font-mono text-[11px]">
          <div className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className={`inline-block size-1.5 ${
                isHit ? "bg-[var(--accent)]" : "bg-[var(--ink)]"
              }`}
            />
            <span
              className={`font-medium ${
                isHit ? "text-[var(--accent)]" : "text-[var(--ink)]"
              }`}
            >
              {current.status}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="tabular-nums text-[var(--muted)]">
              {`t=${current.tick} · cos=${current.cos} · ${current.latency}`}
            </span>
            <button
              type="button"
              onClick={handleStep}
              className="min-h-[34px] border border-[var(--ink)]/30 px-3 py-1.5 font-mono text-[11px] leading-none text-[var(--ink)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
            >
              {"[ STEP ]"}
            </button>
          </div>
        </div>

        <div className="p-2.5">
          <canvas
            ref={canvasRef}
            width={360}
            height={360}
            aria-label="Semantic vector routing simulation across Redis Cache, Snowflake, and PostgreSQL"
            className="block aspect-square w-full max-w-full"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ink)]/20 px-3 py-1.5 font-mono text-[10px] text-[var(--muted)]">
          <span className="text-[var(--accent)]">
            {"■ REDIS_CACHE (10–50ms)"}
          </span>
          <span>{"■ SNOWFLAKE / POSTGRES"}</span>
        </div>
      </div>

      <figcaption className="mt-2 font-mono text-[11px] leading-snug text-[var(--muted)]">
        {"fig.1 semantic cache & multi-agent query routing across Redis, Snowflake, and PostgreSQL"}
      </figcaption>
    </figure>
  );
}
