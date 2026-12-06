"use client";

import React from "react";
import { PerformanceProvider } from "@/context/PerformanceContext";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { NeuralCursor } from "@/components/ui/NeuralCursor";
import { CosmicHeader } from "@/components/ui/CosmicHeader";
import { FloatingNavDock } from "@/components/ui/FloatingNavDock";
import { FallingLossCurve } from "@/components/ui/FallingLossCurve";
import { BootSequence } from "@/components/ui/BootSequence";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { FinaleSection } from "@/components/sections/FinaleSection";

export default function Home() {
  return (
    <PerformanceProvider>
      <SmoothScrollProvider>
        {/* Custom Glowing Neural Synapse Cursor */}
        <NeuralCursor />

        {/* Boot Sequence / Genesis Initializer */}
        <BootSequence />

        {/* Top Cosmic HUD Header */}
        <CosmicHeader />

        {/* Floating Left Navigation Dock (Desktop) / Compact Bottom Dock (Mobile) */}
        <FloatingNavDock />

        {/* Side Falling Loss Curve Progress Tracker */}
        <FallingLossCurve />

        {/* Main Fly-Through Sections Content */}
        <main className="relative z-10 w-full flex flex-col">
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <FinaleSection />
        </main>
      </SmoothScrollProvider>
    </PerformanceProvider>
  );
}
