"use client";

import React from "react";
import { SKILL_GROUPS } from "@/data/portfolioData";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative min-h-[80vh] w-full bg-[#1F1727] flex flex-col justify-center px-6 sm:px-12 md:px-16 py-32 select-none z-10 border-t border-[#F3E9DC]/15"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Marker */}
        <div className="text-xs font-mono tracking-widest uppercase text-[#B7D3B0] mb-8 flex items-center gap-2">
          <span>02</span>
          <span className="w-8 h-[1px] bg-[#B7D3B0]/60 inline-block" />
          <span>Core Capabilities</span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#C6B6F0] mb-16">
          Technical Toolkit
        </h2>

        {/* Simple Grouped Text */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="flex flex-col">
              <h3 className="text-sm font-mono tracking-wider uppercase text-[#B7D3B0] pb-3 mb-6 border-b border-[#F3E9DC]/15">
                {group.category}
              </h3>

              <ul className="space-y-4">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-lg sm:text-xl text-[#F3E9DC]/70 font-light tracking-wide transition-colors duration-200 hover:text-[#F3E9DC] hover:translate-x-1 cursor-default"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
