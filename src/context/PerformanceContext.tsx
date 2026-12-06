"use client";

import React, { createContext, useContext, useState, useSyncExternalStore } from "react";

interface PerformanceContextType {
  isEcoMode: boolean;
  qualityLevel: "low";
  isBooted: boolean;
  setIsBooted: (booted: boolean) => void;
  scrollProgress: number;
  setScrollProgress: (progress: number) => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  activeSkillHover: string | null;
  setActiveSkillHover: (skillId: string | null) => void;
  hoveredProject: string | null;
  setHoveredProject: (projectId: string | null) => void;
  prefersReducedMotion: boolean;
}

const PerformanceContext = createContext<PerformanceContextType | null>(null);

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function PerformanceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isBooted, setIsBooted] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeSection, setActiveSection] = useState<string>("boot");
  const [activeSkillHover, setActiveSkillHover] = useState<string | null>(null);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  return (
    <PerformanceContext.Provider
      value={{
        // Eco mode is permanently enabled for smooth performance across all devices
        isEcoMode: true,
        qualityLevel: "low",
        isBooted,
        setIsBooted,
        scrollProgress,
        setScrollProgress,
        activeSection,
        setActiveSection,
        activeSkillHover,
        setActiveSkillHover,
        hoveredProject,
        setHoveredProject,
        prefersReducedMotion,
      }}
    >
      {children}
    </PerformanceContext.Provider>
  );
}

export function usePerformance() {
  const context = useContext(PerformanceContext);
  if (!context) {
    throw new Error(
      "usePerformance must be used within a PerformanceProvider"
    );
  }
  return context;
}
