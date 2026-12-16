"use client";

import { useEffect, useState } from "react";
import { FadeIn } from "./FadeIn";

interface HistogramBucket {
  label: string;
  isCacheBand: boolean;
  onQueries: number;
  offQueries: number;
  onVerdict: string;
  offVerdict: string;
}

const BUCKETS: readonly HistogramBucket[] = [
  { label: "10ms", isCacheBand: true, onQueries: 185, offQueries: 0, onVerdict: "CACHE HIT (<50ms)", offVerdict: "COLD MISS" },
  { label: "18ms", isCacheBand: true, onQueries: 290, offQueries: 0, onVerdict: "CACHE HIT (<50ms)", offVerdict: "COLD MISS" },
  { label: "25ms", isCacheBand: true, onQueries: 245, offQueries: 0, onVerdict: "CACHE HIT (<50ms)", offVerdict: "COLD MISS" },
  { label: "34ms", isCacheBand: true, onQueries: 140, offQueries: 0, onVerdict: "CACHE HIT (<50ms)", offVerdict: "COLD MISS" },
  { label: "48ms", isCacheBand: true, onQueries: 60, offQueries: 0, onVerdict: "CACHE HIT (<50ms)", offVerdict: "COLD MISS" },
  { label: "120ms", isCacheBand: false, onQueries: 14, offQueries: 8, onVerdict: "POSTGRES ROUTE", offVerdict: "POSTGRES ROUTE" },
  { label: "350ms", isCacheBand: false, onQueries: 18, offQueries: 16, onVerdict: "POSTGRES ROUTE", offVerdict: "POSTGRES ROUTE" },
  { label: "680ms", isCacheBand: false, onQueries: 12, offQueries: 22, onVerdict: "SNOWFLAKE ROUTE", offVerdict: "SNOWFLAKE ROUTE" },
  { label: "1.2s", isCacheBand: false, onQueries: 16, offQueries: 34, onVerdict: "SNOWFLAKE ROUTE", offVerdict: "SNOWFLAKE ROUTE" },
  { label: "2.4s", isCacheBand: false, onQueries: 9, offQueries: 42, onVerdict: "MULTI-AGENT PLAN", offVerdict: "MULTI-AGENT PLAN" },
  { label: "4.8s", isCacheBand: false, onQueries: 5, offQueries: 68, onVerdict: "MULTI-AGENT PLAN", offVerdict: "MULTI-AGENT PLAN" },
  { label: "8.5s", isCacheBand: false, onQueries: 3, offQueries: 95, onVerdict: "CROSS-DB JOIN", offVerdict: "CROSS-DB JOIN" },
  { label: "14s", isCacheBand: false, onQueries: 2, offQueries: 130, onVerdict: "COLD LLM SYNTH", offVerdict: "COLD LLM SYNTH" },
  { label: "21s", isCacheBand: false, onQueries: 1, offQueries: 185, onVerdict: "COLD LLM SYNTH", offVerdict: "COLD LLM SYNTH" },
  { label: "27s", isCacheBand: false, onQueries: 0, offQueries: 220, onVerdict: "COLD LLM SYNTH", offVerdict: "COLD LLM SYNTH" },
  { label: "32s", isCacheBand: false, onQueries: 0, offQueries: 180, onVerdict: "COLD LLM SYNTH", offVerdict: "COLD LLM SYNTH" },
];

interface QueryVerdict {
  id: string;
  latency: string;
  verdict: string;
  isHit: boolean;
}

const CACHED_FEED: readonly QueryVerdict[] = [
  { id: "Q-0418", latency: "18ms", verdict: "cache hit", isHit: true },
  { id: "Q-0419", latency: "24ms", verdict: "cache hit", isHit: true },
  { id: "Q-0420", latency: "1.4s", verdict: "snowflake", isHit: false },
  { id: "Q-0421", latency: "12ms", verdict: "cache hit", isHit: true },
  { id: "Q-0422", latency: "31ms", verdict: "cache hit", isHit: true },
  { id: "Q-0423", latency: "19ms", verdict: "cache hit", isHit: true },
];

const UNCACHED_FEED: readonly QueryVerdict[] = [
  { id: "Q-0418", latency: "28.4s", verdict: "cold llm", isHit: false },
  { id: "Q-0419", latency: "31.9s", verdict: "cold llm", isHit: false },
  { id: "Q-0420", latency: "25.2s", verdict: "snowflake", isHit: false },
  { id: "Q-0421", latency: "29.7s", verdict: "cold llm", isHit: false },
  { id: "Q-0422", latency: "26.8s", verdict: "cross-db", isHit: false },
  { id: "Q-0423", latency: "30.5s", verdict: "cold llm", isHit: false },
];

export function CacheTelemetryPanel() {
  const [cacheOn, setCacheOn] = useState(true);
  const [activeBucketIndex, setActiveBucketIndex] = useState(1);
  const [feedOffset, setFeedOffset] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      return;
    }

    const interval = setInterval(() => {
      setFeedOffset((prev) => (prev + 1) % CACHED_FEED.length);
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  const maxQueries = Math.max(
    ...BUCKETS.map((b) => (cacheOn ? b.onQueries : b.offQueries)),
    1,
  );
  const activeBucket = BUCKETS[activeBucketIndex] ?? BUCKETS[1];
  const activeQueries = cacheOn
    ? activeBucket.onQueries
    : activeBucket.offQueries;
  const activeVerdict = cacheOn
    ? activeBucket.onVerdict
    : activeBucket.offVerdict;

  const sourceFeed = cacheOn ? CACHED_FEED : UNCACHED_FEED;
  const visibleFeed = Array.from({ length: 4 }, (_, idx) => {
    return sourceFeed[(feedOffset + idx) % sourceFeed.length];
  });

  function handleToggleCache() {
    setCacheOn((prev) => {
      const next = !prev;
      setActiveBucketIndex(next ? 1 : 14);
      return next;
    });
  }

  return (
    <section
      aria-label="Simulated Redis semantic cache telemetry"
      className="mt-4 py-8 sm:mt-8 sm:py-12"
    >
      <FadeIn>
        <div className="border border-[var(--ink)] bg-[var(--surface)] p-5 text-[var(--ink)] sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ink)]/20 pb-4">
            <p className="font-mono text-xs tracking-normal text-[var(--ink)]">
              SIMULATED TELEMETRY {"//"} REDIS SEMANTIC CACHE &amp; EDGE PIPELINE
            </p>
            <button
              type="button"
              onClick={handleToggleCache}
              aria-pressed={cacheOn}
              className="min-h-[34px] cursor-pointer border border-[var(--ink)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs text-[var(--ink)] transition-colors duration-150 hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {cacheOn ? (
                <span className="font-medium text-[var(--accent)]">[ CACHE: ON ]</span>
              ) : (
                <span className="text-[var(--muted)]">[ CACHE: OFF ]</span>
              )}
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 lg:col-span-8">
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-[var(--muted)]">
                <span>LATENCY DISTRIBUTION (10ms → 32s)</span>
                <span className="tabular-nums">
                  {cacheOn ? "10–50ms BAND" : "25–32s COLD BAND"}
                </span>
              </div>

              <div
                role="group"
                aria-label="Latency histogram buckets from 10ms to 32s"
                className="flex h-36 items-end gap-1 border border-[var(--ink)]/25 bg-[var(--bg)] p-3 sm:h-40 sm:gap-1.5"
              >
                {BUCKETS.map((bucket, idx) => {
                  const count = cacheOn ? bucket.onQueries : bucket.offQueries;
                  const heightPct =
                    count === 0 ? 4 : Math.max(8, Math.round((count / maxQueries) * 100));
                  const isSelected = idx === activeBucketIndex;
                  const isGreen = cacheOn && bucket.isCacheBand;

                  let barColor =
                    "bg-[var(--ink)]/25 hover:bg-[var(--ink)]/50";
                  if (isGreen) {
                    barColor = isSelected
                      ? "bg-[var(--accent)]"
                      : "bg-[var(--accent)]/80 hover:bg-[var(--accent)]";
                  } else if (isSelected) {
                    barColor = "bg-[var(--ink)]/75";
                  }

                  return (
                    <button
                      key={bucket.label}
                      type="button"
                      onMouseEnter={() => setActiveBucketIndex(idx)}
                      onFocus={() => setActiveBucketIndex(idx)}
                      onClick={() => setActiveBucketIndex(idx)}
                      aria-label={`${bucket.label} bucket, ${count} queries, ${cacheOn ? bucket.onVerdict : bucket.offVerdict}`}
                      aria-pressed={isSelected}
                      className="group flex h-full min-w-0 flex-1 cursor-pointer items-end focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                    >
                      <span
                        style={{ height: `${heightPct}%` }}
                        className={`block w-full transition-colors duration-150 ${barColor}`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-[var(--muted)]">
                <span>10ms</span>
                <span>1.2s</span>
                <span>32s</span>
              </div>

              <div className="mt-3 border border-[var(--ink)]/25 bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)] tabular-nums">
                <span className="text-[var(--muted)]">BUCKET:</span>{" "}
                <span>{activeBucket.label}</span>{" "}
                <span className="text-[var(--muted)]">·</span>{" "}
                <span className="text-[var(--muted)]">QUERIES:</span>{" "}
                <span>{activeQueries}</span>{" "}
                <span className="text-[var(--muted)]">·</span>{" "}
                <span className="text-[var(--muted)]">VERDICT:</span>{" "}
                <span
                  className={
                    cacheOn && activeBucket.isCacheBand
                      ? "font-medium text-[var(--accent)]"
                      : "text-[var(--ink)]"
                  }
                >
                  {activeVerdict}
                </span>
              </div>
            </div>

            <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-[var(--ink)]/25 bg-[var(--bg)] p-3">
                  <div className="font-mono text-[11px] text-[var(--muted)]">
                    SPEEDUP
                  </div>
                  <div
                    className={`mt-1 font-mono text-2xl font-semibold tabular-nums sm:text-3xl ${
                      cacheOn ? "text-[var(--accent)]" : "text-[var(--ink)]"
                    }`}
                  >
                    {cacheOn ? "801×" : "1.0×"}
                  </div>
                </div>

                <div className="border border-[var(--ink)]/25 bg-[var(--bg)] p-3">
                  <div className="font-mono text-[11px] text-[var(--muted)]">
                    HIT RATE
                  </div>
                  <div
                    className={`mt-1 font-mono text-2xl font-semibold tabular-nums sm:text-3xl ${
                      cacheOn ? "text-[var(--accent)]" : "text-[var(--muted)]"
                    }`}
                  >
                    {cacheOn ? "92%" : "0%"}
                  </div>
                </div>
              </div>

              <div className="border border-[var(--ink)]/25 bg-[var(--bg)] p-3">
                <div className="mb-2 font-mono text-[11px] text-[var(--muted)]">
                  QUERY VERDICT FEED
                </div>
                <ul className="space-y-1.5 font-mono text-xs tabular-nums">
                  {visibleFeed.map((entry) => (
                    <li
                      key={`${entry.id}-${entry.latency}`}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="truncate text-[var(--ink)]/85">
                        {entry.id} · {entry.latency}
                      </span>
                      <span
                        className={
                          entry.isHit
                            ? "shrink-0 font-medium text-[var(--accent)]"
                            : "shrink-0 text-[var(--muted)]"
                        }
                      >
                        {entry.verdict}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
