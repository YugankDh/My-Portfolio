"use client";

import React, { useState } from "react";
import { ArrowUpRight, Film } from "lucide-react";
import { usePerformance } from "@/context/PerformanceContext";

interface HeroVideoCardProps {
  onClick: () => void;
  className?: string;
}

export function HeroVideoCard({ onClick, className = "" }: HeroVideoCardProps) {
  const { prefersReducedMotion } = usePerformance();
  const [videoError, setVideoError] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Preview neural architecture motion reel and jump to projects"
      className={`group relative text-left rounded-xl bg-[#F3E9DC] text-[#1F1727] border-[1.5px] border-[#1F1727] p-2.5 shadow-[4px_4px_0px_0px_#140E1A] hover:shadow-[7px_7px_0px_0px_#140E1A] transition-all duration-200 ease-out hover:scale-[1.02] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:rotate-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E9DC] ${className}`}
    >
      {/* Top Pin */}
      <span
        aria-hidden="true"
        className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#B7D3B0] border-[1.5px] border-[#1F1727] shadow-[1px_1px_0px_0px_#140E1A] z-10"
      />

      {/* Framed 16:9 Media Window */}
      <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-[#1F1727] border-[1.5px] border-[#1F1727]">
        {!prefersReducedMotion && !videoError ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/frames/ezgif-frame-001.jpg"
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover scale-[1.04]"
          >
            <source src="/videos/earth-rotating.mp4" type="video/mp4" />
          </video>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/frames/ezgif-frame-100.jpg"
            alt="Neural architecture layers preview frame"
            className="w-full h-full object-cover scale-[1.04]"
          />
        )}

        {/* Subtle corner registration marks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 left-1.5 w-2 h-2 border-t border-l border-[#F3E9DC]/45"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 right-1.5 w-2 h-2 border-b border-r border-[#F3E9DC]/45"
        />
      </div>

      {/* Contact-sheet Caption Bar */}
      <div className="mt-2 px-0.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <Film className="w-3 h-3 text-[#1F1727]/70 shrink-0" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#1F1727] truncate">
            Understanding Cosmos
          </span>
        </div>
        <ArrowUpRight className="w-3.5 h-3.5 text-[#1F1727]/75 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
      </div>
    </button>
  );
}
