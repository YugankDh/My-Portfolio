"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export type BoardCardTone =
  | "slate"
  | "terracotta"
  | "ivory"
  | "lavender-dark"
  | "sage";

const TONE_STYLES: Record<
  BoardCardTone,
  {
    surface: string;
    eyebrow: string;
    title: string;
    body: string;
    tag: string;
    pin: string;
    arrow: string;
  }
> = {
  slate: {
    surface: "bg-[#C6B6F0] border-[#1F1727] text-[#1F1727]",
    eyebrow: "text-[#1F1727]/75",
    title: "text-[#1F1727]",
    body: "text-[#1F1727]/80",
    tag: "bg-[#1F1727]/10 text-[#1F1727] border-[#1F1727]/25",
    pin: "bg-[#B7D3B0] border-[#1F1727]",
    arrow: "text-[#1F1727]",
  },
  terracotta: {
    surface: "bg-[#F4B8A0] border-[#1F1727] text-[#1F1727]",
    eyebrow: "text-[#1F1727]/75",
    title: "text-[#1F1727]",
    body: "text-[#1F1727]/80",
    tag: "bg-[#1F1727]/10 text-[#1F1727] border-[#1F1727]/25",
    pin: "bg-[#F3E9DC] border-[#1F1727]",
    arrow: "text-[#1F1727]",
  },
  ivory: {
    surface: "bg-[#F3E9DC] border-[#1F1727] text-[#1F1727]",
    eyebrow: "text-[#1F1727]/75",
    title: "text-[#1F1727]",
    body: "text-[#1F1727]/80",
    tag: "bg-[#1F1727]/10 text-[#1F1727] border-[#1F1727]/25",
    pin: "bg-[#C6B6F0] border-[#1F1727]",
    arrow: "text-[#1F1727]",
  },
  "lavender-dark": {
    surface: "bg-[#1F1727] border-[#C6B6F0] text-[#F3E9DC]",
    eyebrow: "text-[#C6B6F0]",
    title: "text-[#F3E9DC]",
    body: "text-[#F3E9DC]/70",
    tag: "bg-[#1F1727] text-[#C6B6F0] border-[#C6B6F0]/40",
    pin: "bg-[#C6B6F0] border-[#1F1727]",
    arrow: "text-[#C6B6F0]",
  },
  sage: {
    surface: "bg-[#B7D3B0] border-[#1F1727] text-[#1F1727]",
    eyebrow: "text-[#1F1727]/75",
    title: "text-[#1F1727]",
    body: "text-[#1F1727]/80",
    tag: "bg-[#F3E9DC] text-[#1F1727] border-[#1F1727]/25",
    pin: "bg-[#F4B8A0] border-[#1F1727]",
    arrow: "text-[#1F1727]",
  },
};

interface HeroBoardCardProps {
  tone: BoardCardTone;
  eyebrow: string;
  title: string;
  description?: string;
  tags?: string[];
  onClick: () => void;
  className?: string;
  ariaLabel?: string;
}

export function HeroBoardCard({
  tone,
  eyebrow,
  title,
  description,
  tags,
  onClick,
  className = "",
  ariaLabel,
}: HeroBoardCardProps) {
  const styles = TONE_STYLES[tone];

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel ?? `${title} — ${eyebrow}`}
      className={`group relative text-left rounded-xl border-[1.5px] p-4 shadow-[4px_4px_0px_0px_#140E1A] hover:shadow-[7px_7px_0px_0px_#140E1A] transition-all duration-200 ease-out hover:scale-[1.02] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:rotate-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E9DC] ${styles.surface} ${className}`}
    >
      {/* Pin Dot */}
      <span
        aria-hidden="true"
        className={`absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-[1.5px] shadow-[1px_1px_0px_0px_#140E1A] ${styles.pin}`}
      />

      {/* Eyebrow + Interactive Arrow */}
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.14em] truncate ${styles.eyebrow}`}
        >
          {eyebrow}
        </span>
        <ArrowUpRight
          className={`w-3.5 h-3.5 shrink-0 opacity-65 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all ${styles.arrow}`}
        />
      </div>

      {/* Card Title */}
      <h2
        className={`text-[15px] xl:text-base font-bold tracking-tight leading-snug ${styles.title}`}
      >
        {title}
      </h2>

      {/* Concise Description */}
      {description && (
        <p
          className={`mt-1.5 text-xs leading-relaxed line-clamp-2 ${styles.body}`}
        >
          {description}
        </p>
      )}

      {/* Optional Tags */}
      {tags && tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className={`px-2 py-0.5 rounded-full border font-mono text-[10px] leading-tight ${styles.tag}`}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </button>
  );
}
