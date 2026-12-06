"use client";

import React, { useState, useId } from "react";
import { FileText } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

const HERO_RESUME_ASSETS = {
  portraitSrc: "/images/portrait.jpg",
  ringText: "VIEW MY RESUME • VIEW MY RESUME • ",
};

interface RotatingResumeBadgeProps {
  className?: string;
}

export function RotatingResumeBadge({ className = "" }: RotatingResumeBadgeProps) {
  const pathId = useId().replace(/:/g, "");
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <button
      type="button"
      aria-label="Resume badge"
      className={`group relative inline-flex items-center justify-center rounded-full p-1 transition-all duration-200 ease-out hover:scale-[1.04] hover:-translate-x-0.5 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6B6F0] ${className}`}
    >
      {/* Outer Lavender Ring */}
      <div className="relative w-[118px] h-[118px] sm:w-[132px] sm:h-[132px] xl:w-[144px] xl:h-[144px] rounded-full bg-[#C6B6F0] border-[1.5px] border-[#1F1727] shadow-[4px_4px_0px_0px_#140E1A] group-hover:shadow-[6px_6px_0px_0px_#140E1A] transition-shadow duration-200 flex items-center justify-center">
        {/* Rotating Circular Text Ring (24s full rotation) */}
        <svg
          viewBox="0 0 140 140"
          className="absolute inset-0 w-full h-full animate-resume-ring group-hover:[animation-play-state:paused] pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <path
              id={`resume-circle-${pathId}`}
              d="M 70, 70 m -52, 0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
            />
          </defs>
          <text
            fill="#1F1727"
            fontSize="10"
            fontWeight="600"
            letterSpacing="3.15"
            className="font-mono uppercase"
          >
            <textPath href={`#resume-circle-${pathId}`} startOffset="0%">
              {HERO_RESUME_ASSETS.ringText}
            </textPath>
          </text>
        </svg>

        {/* Inner Portrait Frame */}
        <div className="relative w-[74px] h-[74px] sm:w-[82px] sm:h-[82px] xl:w-[90px] xl:h-[90px] rounded-full overflow-hidden border border-[#1F1727]/30 bg-[#1F1727] flex items-center justify-center">
          {!portraitFailed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={HERO_RESUME_ASSETS.portraitSrc}
              alt={PERSONAL_INFO.name}
              onError={() => setPortraitFailed(true)}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div
              aria-hidden="true"
              className="w-full h-full flex flex-col items-center justify-center bg-[#1F1727] text-[#F3E9DC] relative"
            >
              <div className="absolute inset-1.5 rounded-full border border-dashed border-[#F3E9DC]/25" />
              <span className="font-serif italic text-2xl sm:text-[26px] leading-none tracking-tight text-[#F3E9DC]">
                YD
              </span>
              <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.2em] text-[#C6B6F0]">
                Resume
              </span>
            </div>
          )}

          <div className="absolute inset-0 bg-[#1F1727]/65 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
            <FileText className="w-4 h-4 text-[#F3E9DC]" />
          </div>
        </div>
      </div>
    </button>
  );
}
