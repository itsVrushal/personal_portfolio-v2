import React from "react";

export interface AsciiDividerProps {
  label?: string;
  className?: string;
}

export function AsciiDivider({ label, className = "" }: AsciiDividerProps) {
  return (
    <div
      className={`flex w-full min-w-0 items-center gap-3 font-mono text-xs leading-none ${className}`}
    >
      {label ? (
        <span className="shrink-0 font-medium text-[#1A1A1A]">{label}</span>
      ) : null}
      <span
        aria-hidden="true"
        className="min-w-0 flex-1 overflow-hidden whitespace-nowrap text-[#1A1A1A]/35 select-none"
      >
        {"═".repeat(180)}
      </span>
    </div>
  );
}
