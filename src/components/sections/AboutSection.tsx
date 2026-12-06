"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-[85vh] w-full bg-[#1F1727] flex flex-col justify-center px-6 sm:px-12 md:px-16 py-32 select-none z-10"
    >
      <div className="max-w-5xl">
        {/* Section Index Marker */}
        <div className="text-xs font-mono tracking-widest uppercase text-[#B7D3B0] mb-8 flex items-center gap-2">
          <span>00</span>
          <span className="w-8 h-[1px] bg-[#B7D3B0]/60 inline-block" />
          <span>About</span>
        </div>

        {/* Big Editorial Heading */}
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#F3E9DC] mb-12">
          Understanding intelligence by{" "}
          <span className="text-[#F4B8A0]">
            building it.
          </span>
        </h2>

        {/* 3-4 Grounded Authentic Sentences */}
        <div className="space-y-8 text-xl sm:text-2xl text-[#F3E9DC]/70 font-light leading-relaxed max-w-4xl">
          <p>
            {PERSONAL_INFO.aboutText[0]}
          </p>
          <p>
            {PERSONAL_INFO.aboutText[1]}
          </p>
          <p>
            {PERSONAL_INFO.aboutText[2]}
          </p>
        </div>

        {/* Clean Education Line */}
        <div className="mt-14 pt-8 border-t border-[#F3E9DC]/15 flex flex-wrap items-center justify-between gap-4 text-sm font-mono text-[#F3E9DC]/70">
          <span>{PERSONAL_INFO.education}</span>
          <span className="text-[#B7D3B0]">Jaipur, Rajasthan, India</span>
        </div>
      </div>
    </section>
  );
}
