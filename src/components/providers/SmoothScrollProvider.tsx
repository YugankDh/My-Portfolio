"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import { usePerformance } from "@/context/PerformanceContext";

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { setScrollProgress, setActiveSection, prefersReducedMotion } =
    usePerformance();

  useEffect(() => {
    if (prefersReducedMotion) {
      const handleScroll = () => {
        const totalHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = totalHeight > 0 ? window.scrollY / totalHeight : 0;
        setScrollProgress(Math.min(1, Math.max(0, progress)));
      };
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", (e: { progress: number; scroll: number }) => {
      const progress = e.progress;
      setScrollProgress(progress);

      // Map progress to active section
      if (progress < 0.15) {
        setActiveSection("hero");
      } else if (progress < 0.38) {
        setActiveSection("about");
      } else if (progress < 0.72) {
        setActiveSection("projects");
      } else if (progress < 0.92) {
        setActiveSection("skills");
      } else {
        setActiveSection("finale");
      }
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const animId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animId);
      lenis.destroy();
    };
  }, [setScrollProgress, setActiveSection, prefersReducedMotion]);

  return <>{children}</>;
}
