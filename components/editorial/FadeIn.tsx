"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Scroll-triggered fade-in wrapper using IntersectionObserver.
 * Keeps content visible when scripting is disabled or prefers-reduced-motion
 * is set, and animates only compositor properties (opacity, transform).
 */
export function FadeIn({
  children,
  className = "",
  delayMs = 0,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hiddenForScroll, setHiddenForScroll] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.95) {
      return;
    }

    setHiddenForScroll(true);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHiddenForScroll(false);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionProperty: "opacity, transform",
        transitionDuration: "320ms",
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        transitionDelay: hiddenForScroll ? "0ms" : `${delayMs}ms`,
      }}
      className={`${
        hiddenForScroll
          ? "translate-y-2 opacity-0"
          : "translate-y-0 opacity-100"
      } motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${className}`.trim()}
    >
      {children}
    </div>
  );
}
