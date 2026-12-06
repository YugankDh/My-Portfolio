"use client";

import React, { useState, useEffect } from "react";
import { usePerformance } from "@/context/PerformanceContext";

export function BootSequence() {
  const { isBooted, setIsBooted } = usePerformance();
  const [fading, setFading] = useState<boolean>(false);

  useEffect(() => {
    if (isBooted) return;

    const timer1 = setTimeout(() => {
      setFading(true);
    }, 1200);

    const timer2 = setTimeout(() => {
      setIsBooted(true);
    }, 1800);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "Enter") {
        setIsBooted(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isBooted, setIsBooted]);

  if (isBooted) return null;

  return (
    <div
      onClick={() => setIsBooted(true)}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1F1727] transition-opacity duration-700 cursor-pointer ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Pulsing primordial node */}
      <div className="relative flex items-center justify-center">
        <div className="absolute w-28 h-28 rounded-full border border-[#C6B6F0]/25 animate-ping" />
        <div className="w-4 h-4 rounded-full bg-[#B7D3B0]" />
      </div>

      <div className="mt-8 font-mono text-xs tracking-widest uppercase text-[#F3E9DC]/70 flex items-center gap-2">
        <span>Initializing Workbench</span>
        <span className="w-1.5 h-1.5 rounded-full bg-[#B7D3B0] animate-pulse" />
      </div>
    </div>
  );
}
