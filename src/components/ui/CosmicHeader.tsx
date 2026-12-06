"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export function CosmicHeader() {
  return (
    <header className="fixed top-5 left-5 sm:left-8 z-40 pointer-events-none select-none">
      <a
        href="#hero"
        aria-label={`${PERSONAL_INFO.name} — Back to top`}
        className="pointer-events-auto group inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#1F1727] border-[1.5px] border-[#F3E9DC]/25 shadow-[3px_3px_0px_0px_#140E1A] hover:shadow-[4px_4px_0px_0px_#B7D3B0] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200"
      >
        <span className="w-6 h-6 rounded-full bg-[#F3E9DC] text-[#1F1727] font-serif italic text-sm font-normal flex items-center justify-center leading-none">
          YD
        </span>
        <span className="font-sans text-xs sm:text-sm font-semibold tracking-tight text-[#F3E9DC] pr-1">
          {PERSONAL_INFO.name}
        </span>
      </a>
    </header>
  );
}
