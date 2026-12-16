"use client";

import React, { useEffect, useRef, useState } from "react";

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
] as const;

type PaletteMode = "accent" | "mono";

function resolveThemeColors() {
  const styles = getComputedStyle(document.documentElement);
  return {
    bg: styles.getPropertyValue("--bg").trim() || "#F1F0EC",
    ink: styles.getPropertyValue("--ink").trim() || "#1A1A1A",
    muted: styles.getPropertyValue("--muted").trim() || "#555555",
    accent: styles.getPropertyValue("--accent").trim() || "#1E7A32",
    isDark: document.documentElement.dataset.theme === "dark",
  };
}

export function PixelPortrait() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [gridSize, setGridSize] = useState<48 | 64>(56 as 48 | 64);
  const [paletteMode, setPaletteMode] = useState<PaletteMode>("accent");
  const [themeTick, setThemeTick] = useState(0);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setThemeTick((t) => t + 1);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const drawPixelArt = (img: HTMLImageElement) => {
      const size = gridSize;
      const offscreen = document.createElement("canvas");
      offscreen.width = size;
      offscreen.height = size;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      offCtx.drawImage(img, 0, 0, size, size);
      const { data } = offCtx.getImageData(0, 0, size, size);

      const theme = resolveThemeColors();
      const displaySize = 336;
      canvas.width = displaySize;
      canvas.height = displaySize;

      ctx.fillStyle = theme.bg;
      ctx.fillRect(0, 0, displaySize, displaySize);

      const cell = displaySize / size;

      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const idx = (y * size + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];

          // Perceived luminance normalized 0..1 with slight S-curve contrast boost
          let lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          lum = Math.min(1, Math.max(0, (lum - 0.5) * 1.25 + 0.5));

          const threshold = (BAYER_4X4[y % 4][x % 4] + 0.5) / 16;
          const dithered = lum + (threshold - 0.5) * 0.34;

          let color: string;
          if (theme.isDark) {
            // In Midnight dark mode, bright pixels light up in ink/accent, darks stay bg
            if (dithered > 0.72) {
              color = theme.ink;
            } else if (dithered > 0.48) {
              color = paletteMode === "accent" ? theme.accent : theme.muted;
            } else if (dithered > 0.28) {
              color = theme.muted;
            } else {
              color = theme.bg;
            }
          } else {
            // In Paper light mode, dark pixels draw in ink/accent, highlights stay bg
            if (dithered < 0.26) {
              color = theme.ink;
            } else if (dithered < 0.5) {
              color = paletteMode === "accent" ? theme.accent : theme.muted;
            } else if (dithered < 0.72) {
              color = theme.muted;
            } else {
              color = theme.bg;
            }
          }

          ctx.fillStyle = color;
          ctx.fillRect(
            Math.floor(x * cell),
            Math.floor(y * cell),
            Math.ceil(cell),
            Math.ceil(cell)
          );
        }
      }
    };

    if (imgRef.current && imgRef.current.complete) {
      drawPixelArt(imgRef.current);
      return;
    }

    const img = new Image();
    img.src = "/vrushal-portrait.jpg";
    img.onload = () => {
      imgRef.current = img;
      drawPixelArt(img);
    };
  }, [gridSize, paletteMode, themeTick]);

  return (
    <div className="space-y-2">
      <div className="border border-[var(--ink)] bg-[var(--bg)] p-3">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ink)]/20 pb-2 font-mono text-[11px]">
          <div className="flex items-center gap-2">
            <span
              className="inline-block size-2 bg-[var(--accent)]"
              aria-hidden="true"
            />
            <span className="font-medium text-[var(--accent)]">
              VRUSHAL_PATIL
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                setPaletteMode((m) => (m === "accent" ? "mono" : "accent"))
              }
              className="min-h-[28px] cursor-pointer border border-[var(--ink)]/25 px-2 py-0.5 text-[11px] text-[var(--ink)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
            >
              {paletteMode === "accent" ? "[ TONE: GREEN ]" : "[ TONE: MONO ]"}
            </button>
            <button
              type="button"
              onClick={() => setGridSize((s) => (s === 48 ? 64 : 48))}
              className="min-h-[28px] cursor-pointer border border-[var(--ink)]/25 px-2 py-0.5 text-[11px] text-[var(--ink)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
            >
              {`[ ${gridSize}×${gridSize} ]`}
            </button>
          </div>
        </div>

        <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden border border-[var(--ink)]/15 bg-[var(--bg)]">
          <canvas
            ref={canvasRef}
            width={336}
            height={336}
            role="img"
            aria-label="Pixel-art dithered portrait of Vrushal Patil"
            style={{ imageRendering: "pixelated" }}
            className="h-full w-full"
          />
        </div>

        <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-[var(--muted)]">
          <span>BAYER 4×4 ORDERED DITHER</span>
          <span>PUNE, IN</span>
        </div>
      </div>

      <p className="font-mono text-[11px] leading-relaxed text-[var(--muted)]">
        fig.0 pixel-art portrait · quantized to active theme palette
      </p>
    </div>
  );
}
