"use client";

import { useEffect, useRef, useState } from "react";
import { AsciiDivider } from "./AsciiDivider";
import { FadeIn } from "./FadeIn";

const EMAIL = "pvrushal.2005@gmail.com";

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/itsVrushal" },
  { label: "LinkedIn", href: "https://linkedin.com/in/vrushal-patil" },
  { label: "Live Site", href: "https://vrushalpatil.vercel.app" },
] as const;

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = EMAIL;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 pt-10 pb-14 sm:pt-14 sm:pb-18"
    >
      <AsciiDivider label="//05 CONTACT" className="mb-8" />

      <FadeIn>
        <div className="mb-6">
          <h2
            id="contact-heading"
            className="font-sans text-2xl font-semibold tracking-tight text-[#1A1A1A] text-balance sm:text-3xl"
          >
            Contact
          </h2>
        </div>

        <div className="border border-[#1A1A1A]/20 p-5 sm:p-6">
          <p className="font-mono text-sm text-[#1A1A1A]">
            <span className="text-[#2F9E44]">&gt;</span> contact --me
          </p>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={`mailto:${EMAIL}`}
              className="font-mono text-base font-medium text-[#1A1A1A] underline decoration-[#1A1A1A]/30 underline-offset-4 transition-colors duration-150 hover:decoration-[#2F9E44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F9E44] break-all sm:text-lg"
            >
              {EMAIL}
            </a>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className="cursor-pointer border border-[#1A1A1A] bg-[#F1F0EC] px-3 py-1.5 font-mono text-xs text-[#1A1A1A] transition-colors duration-150 hover:border-[#2F9E44] hover:text-[#2F9E44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F9E44]"
              >
                {copied ? (
                  <span className="text-[#2F9E44]">[ copied ]</span>
                ) : (
                  "[ copy email ]"
                )}
              </button>

              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex items-center gap-1 border border-[#1A1A1A]/30 px-3 py-1.5 font-mono text-xs text-[#1A1A1A] transition-colors duration-150 hover:border-[#1A1A1A] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F9E44]"
              >
                <span>mailto:</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-150 ease-out group-hover:translate-x-1 motion-reduce:transform-none"
                >
                  →
                </span>
              </a>
            </div>
          </div>

          <nav
            aria-label="External profiles"
            className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#1A1A1A]/20 pt-4"
          >
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 font-mono text-sm text-[#1A1A1A] underline decoration-[#1A1A1A]/30 underline-offset-4 transition-colors duration-150 hover:text-[#2F9E44] hover:decoration-[#2F9E44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F9E44]"
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-150 ease-out group-hover:translate-x-1 motion-reduce:transform-none"
                >
                  →
                </span>
              </a>
            ))}
          </nav>
        </div>
      </FadeIn>

      <FadeIn delayMs={120}>
        <footer className="mt-12 border-t border-[#1A1A1A]/20 pt-6 font-mono text-xs text-[#555555]">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span>┌─ VRUSHAL PATIL // PUNE, IN ─┐</span>
            <span>EOF // ZERO BLOAT EDITORIAL</span>
          </div>
        </footer>
      </FadeIn>
    </section>
  );
}
