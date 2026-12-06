"use client";

import React, { useMemo } from "react";
import { usePerformance } from "@/context/PerformanceContext";

export function FallingLossCurve() {
  const { scrollProgress } = usePerformance();

  const width = 36;
  const height = 200;

  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const { pathData, activePoint } = useMemo(() => {
    const points: [number, number][] = [];
    const steps = 30;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = Number((t * height).toFixed(2));
      const x = Number(((Math.exp(-t * 3.2)) * (width - 12) + 6).toFixed(2));
      points.push([x, y]);
    }

    const d = points.reduce((acc, pt, idx) => {
      return idx === 0 ? `M ${pt[0]} ${pt[1]}` : `${acc} L ${pt[0]} ${pt[1]}`;
    }, "");

    const activeIndex = Math.min(steps, Math.floor(scrollProgress * steps));
    const active = points[activeIndex] || [6, 0];

    return { pathData: d, activePoint: active };
  }, [scrollProgress]);

  if (!mounted) {
    return null;
  }

  return (
    <aside
      aria-label="Scroll Progress Indicator"
      className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center select-none pointer-events-none"
    >
      <div className="flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity">
        <span className="text-[9px] font-mono text-[#B7D3B0] tracking-widest uppercase">
          EPOCH
        </span>

        {/* Minimal SVG Curve */}
        <div className="relative w-9 h-[200px]">
          <svg
            width={width}
            height={height}
            className="overflow-visible"
            viewBox={`0 0 ${width} ${height}`}
          >
            {/* Guide line */}
            <path
              d={pathData}
              fill="none"
              stroke="rgba(243, 233, 220, 0.16)"
              strokeWidth="1.5"
            />

            {/* Active loss line */}
            <path
              d={pathData}
              fill="none"
              stroke="#C6B6F0"
              strokeWidth="2"
              strokeDasharray="200"
              strokeDashoffset={200 * (1 - scrollProgress)}
              strokeLinecap="round"
            />

            {/* Active riding checkpoint dot */}
            <circle
              cx={activePoint[0]}
              cy={activePoint[1]}
              r="3.5"
              fill="#F4B8A0"
            />
          </svg>
        </div>

        <span className="text-[9px] font-mono text-[#F3E9DC]/70">
          {Math.round(scrollProgress * 100)}%
        </span>
      </div>
    </aside>
  );
}
