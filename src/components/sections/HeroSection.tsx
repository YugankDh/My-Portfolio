"use client";

import React, { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import { PERSONAL_INFO, PROJECTS, SKILL_GROUPS } from "@/data/portfolioData";
import { usePerformance } from "@/context/PerformanceContext";
import { RotatingResumeBadge } from "@/components/ui/RotatingResumeBadge";
import { HeroBoardCard } from "@/components/sections/hero/HeroBoardCard";
import { HeroVideoCard } from "@/components/sections/hero/HeroVideoCard";

const potatoProject = PROJECTS[0]; // Potato Leaf Pathology Classifier
const brainMriProject = PROJECTS[1]; // Brain Tumor MRI Diagnostic
const fakeFaceProject = PROJECTS[2]; // AI vs Fake Face Detector
const t5SummarizerProject = PROJECTS[3]; // T5 Abstractive Text Summarizer

const CURATED_TOOLKIT = [
  SKILL_GROUPS[0].skills[0], // PyTorch
  SKILL_GROUPS[0].skills[1], // TensorFlow
  SKILL_GROUPS[1].skills[0], // OpenCV
  SKILL_GROUPS[2].skills[1], // T5-Small
  SKILL_GROUPS[2].skills[2], // RAG Pipelines
  SKILL_GROUPS[3].skills[2], // FastAPI
];

export function HeroSection() {
  const { isBooted, prefersReducedMotion } = usePerformance();
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimatedRef = useRef(false);

  const scrollToTarget = useCallback(
    (elementId: string) => {
      const target = document.getElementById(elementId);
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    },
    [prefersReducedMotion]
  );

  // Staggered GSAP entrance + subtle idle drift + lightweight pointer parallax
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    // Respect reduced motion immediately
    if (prefersReducedMotion) {
      gsap.set(root.querySelectorAll("[data-hero-reveal], [data-board-item]"), {
        opacity: 1,
        y: 0,
        scale: 1,
      });
      return;
    }

    if (!isBooted) return;

    const ctx = gsap.context(() => {
      if (!hasAnimatedRef.current) {
        hasAnimatedRef.current = true;

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(
          "[data-hero-reveal]",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.09 }
        );

        tl.fromTo(
          "[data-board-item]",
          { opacity: 0, y: 18, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power2.out",
          },
          "-=0.45"
        );

        tl.fromTo(
          "[data-board-thread]",
          { strokeDashoffset: 500, opacity: 0 },
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 1.1,
            stagger: 0.12,
            ease: "power2.inOut",
          },
          "-=0.5"
        );
      }

      // Extremely subtle idle float on only 3 selected artifacts
      gsap.to("[data-idle-float='a']", {
        y: -5,
        duration: 5.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to("[data-idle-float='b']", {
        y: 5,
        duration: 6.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.6,
      });
      gsap.to("[data-idle-float='c']", {
        y: -4,
        duration: 6.0,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.2,
      });
    }, root);

    // Lightweight cursor parallax on desktop fine-pointer devices
    let cleanupParallax: (() => void) | undefined;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const isDesktop = window.innerWidth >= 1024;

    if (isFinePointer && isDesktop) {
      const layers = Array.from(
        root.querySelectorAll<HTMLElement>("[data-parallax-depth]")
      );
      const quickHandlers = layers.map((el) => ({
        depth: Number(el.dataset.parallaxDepth || "10"),
        xTo: gsap.quickTo(el, "x", { duration: 0.6, ease: "power2.out" }),
        yTo: gsap.quickTo(el, "y", { duration: 0.6, ease: "power2.out" }),
      }));

      const handlePointerMove = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        for (const item of quickHandlers) {
          item.xTo(nx * item.depth);
          item.yTo(ny * item.depth);
        }
      };

      const handlePointerLeave = () => {
        for (const item of quickHandlers) {
          item.xTo(0);
          item.yTo(0);
        }
      };

      root.addEventListener("pointermove", handlePointerMove, { passive: true });
      root.addEventListener("pointerleave", handlePointerLeave, { passive: true });

      cleanupParallax = () => {
        root.removeEventListener("pointermove", handlePointerMove);
        root.removeEventListener("pointerleave", handlePointerLeave);
      };
    }

    return () => {
      cleanupParallax?.();
      ctx.revert();
    };
  }, [isBooted, prefersReducedMotion]);

  const initialHiddenClass = !isBooted && !prefersReducedMotion ? "opacity-0" : "";

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full min-h-screen lg:min-h-[max(100vh,780px)] bg-[#1F1727] text-[#F3E9DC] overflow-hidden select-none z-10"
    >
      {/* Subtle Board Surface: Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-board-grid"
      />

      {/* Delicate Hairline Registration Crosshairs */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-24 left-[28%] text-[#F3E9DC]/20 font-mono text-xs"
      >
        +
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-[34%] right-[30%] text-[#F3E9DC]/20 font-mono text-xs"
      >
        +
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute bottom-[26%] left-[31%] text-[#F3E9DC]/20 font-mono text-xs"
      >
        +
      </div>

      {/* Desktop SVG Connecting Threads Linking Pinned Artifacts */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 860"
        preserveAspectRatio="none"
        className="pointer-events-none hidden lg:block absolute inset-0 w-full h-full z-10"
      >
        {/* Top-left CV card pin to Top-right Video card pin */}
        
        <path
          data-board-thread
          d="M 266 100 Q 720 180 1196 92"
          fill="none"
          stroke="rgba(243, 233, 220, 0.16)"
          strokeWidth="1"
          strokeDasharray="500"
        />
        {/* Mid-left Forensics card to Bottom-left Resume Circle */}
        <path
          data-board-thread
          d="M 235 425 Q 175 560 295 720"
          fill="none"
          stroke="rgba(198, 182, 240, 0.25)"
          strokeWidth="1"
          strokeDasharray="500"
        />
        {/* Mid-right MRI card to Bottom-right T5 card */}
        <path
          data-board-thread
          d="M 1196 355 Q 1255 540 1182 695"
          fill="none"
          stroke="rgba(244, 184, 160, 0.25)"
          strokeWidth="1"
          strokeDasharray="500"
        />
        {/* Bottom-left Resume badge toward Bottom-center Toolkit */}
        <path
          data-board-thread
          d="M 355 735 Q 515 770 660 740"
          fill="none"
          stroke="rgba(183, 211, 176, 0.25)"
          strokeWidth="1"
          strokeDasharray="500"
        />
      </svg>

      {/* ==================== DESKTOP COMPOSITION (lg+) ==================== */}
      <div className="hidden lg:flex relative z-20 w-full min-h-[max(100vh,780px)] items-center justify-center px-24 py-24">
        {/* Central Editorial Introduction */}
        <div className="relative z-20 max-w-[460px] xl:max-w-[540px] text-center flex flex-col items-center">
          {/* Introductory Pill */}
          <div
            data-hero-reveal
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1F1727] border-[1.5px] border-[#F3E9DC]/25 shadow-[3px_3px_0px_0px_#140E1A] text-[11px] font-mono tracking-wider uppercase text-[#F3E9DC] ${initialHiddenClass}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#B7D3B0]" />
            <span>AI &amp; ML Student · {PERSONAL_INFO.location.split(",")[0]}</span>
          </div>

          {/* Dominant Mixed Sans + Expressive Serif Headline */}
          <h1
            data-hero-reveal
            className={`mt-6 text-[44px] xl:text-[58px] 2xl:text-[64px] font-bold tracking-[-0.03em] leading-[1.03] text-[#F3E9DC] ${initialHiddenClass}`}
          >
            Teaching machines
            <br />
            to see, read &amp;{" "}
            <span className="font-serif italic font-normal text-[#F4B8A0] tracking-normal">
              reason.
            </span>
          </h1>

          {/* Supporting Description */}
          <p
            data-hero-reveal
            className={`mt-5 max-w-md text-sm xl:text-base text-[#F3E9DC]/70 font-normal leading-relaxed ${initialHiddenClass}`}
          >
            I&apos;m{" "}
            <span className="text-[#F3E9DC] font-medium">
              {PERSONAL_INFO.name}
            </span>
            , building end-to-end projects in machine learning, computer vision,
            and neural experiments.
          </p>

          {/* Subtle Action + Status */}
          <div
            data-hero-reveal
            className={`mt-7 flex items-center gap-4 ${initialHiddenClass}`}
          >
            <button
              type="button"
              onClick={() => scrollToTarget("projects")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F3E9DC] hover:bg-[#F4B8A0] text-[#1F1727] border-[1.5px] border-[#1F1727] font-semibold text-xs tracking-wide transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 shadow-[3px_3px_0px_0px_#B7D3B0] hover:shadow-[5px_5px_0px_0px_#B7D3B0] cursor-pointer"
            >
              <span>Explore 07 Projects</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-[11px] text-[#F3E9DC]/70 tracking-wide">
              Vision · Transformers · RAG
            </span>
          </div>
        </div>

        {/* ---- Floating Pinned Artifacts Around Perimeter ---- */}

        {/* 1. Top-Left: Featured Computer Vision Card (Potato Leaf Pathology) */}
        <div
          data-parallax-depth="12"
          data-idle-float="a"
          className="absolute top-[11.5%] left-[8%] xl:left-[10%] z-20"
        >
          <div data-board-item className={initialHiddenClass}>
            <HeroBoardCard
              tone="slate"
              eyebrow={`${potatoProject.index} · ${potatoProject.category}`}
              title={potatoProject.title}
              description={potatoProject.description}
              tags={potatoProject.stack.slice(0, 3)}
              onClick={() => scrollToTarget(`project-${potatoProject.id}`)}
              className="w-[205px] xl:w-[244px] -rotate-[4deg]"
            />
          </div>
        </div>

        {/* 2. Top-Right: Looping Video Artifact Card */}
        <div
          data-parallax-depth="-14"
          data-idle-float="b"
          className="absolute top-[10.5%] right-[6.5%] xl:right-[8.5%] z-20"
        >
          <div data-board-item className={initialHiddenClass}>
            <HeroVideoCard
              onClick={() => scrollToTarget("projects")}
              className="w-[205px] xl:w-[244px] rotate-[2.5deg]"
            />
          </div>
        </div>

        {/* 3. Mid-Left: Generative Forensics Experiment Card */}
        <div
          data-parallax-depth="10"
          className="absolute top-[45%] left-[7.5%] xl:left-[8.5%] z-20"
        >
          <div data-board-item className={initialHiddenClass}>
            <HeroBoardCard
              tone="lavender-dark"
              eyebrow={`${fakeFaceProject.index} · ${fakeFaceProject.category}`}
              title={fakeFaceProject.title}
              description={fakeFaceProject.description}
              tags={["MobileNetV2", "StyleGAN3"]}
              onClick={() => scrollToTarget(`project-${fakeFaceProject.id}`)}
              className="w-[196px] xl:w-[228px] rotate-[3deg]"
            />
          </div>
        </div>

        {/* 4. Bottom-Left: Rotating Resume Portrait Badge */}
        <div
          data-parallax-depth="8"
          className="absolute bottom-[7%] left-[12.5%] xl:left-[16%] z-30"
        >
          <div data-board-item className={initialHiddenClass}>
            <RotatingResumeBadge className="-rotate-[4deg]" />
          </div>
        </div>

        {/* 5. Bottom-Center: Technical Toolkit Specimen Card */}
        <div
          data-parallax-depth="-8"
          className="absolute bottom-[6%] left-1/2 -translate-x-1/2 z-20"
        >
          <div data-board-item className={initialHiddenClass}>
            <button
              type="button"
              onClick={() => scrollToTarget("skills")}
              aria-label="View full technical toolkit"
              className="group relative w-[310px] xl:w-[368px] rounded-xl bg-[#B7D3B0] border-[1.5px] border-[#1F1727] p-4 text-left text-[#1F1727] shadow-[4px_4px_0px_0px_#140E1A] hover:shadow-[7px_7px_0px_0px_#140E1A] -rotate-[1.5deg] hover:rotate-0 hover:scale-[1.02] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E9DC]"
            >
              <span
                aria-hidden="true"
                className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#F4B8A0] border-[1.5px] border-[#1F1727] shadow-[1px_1px_0px_0px_#140E1A]"
              />
              <div className="flex items-center justify-between mb-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#1F1727]/75">
                  Core Toolkit · {SKILL_GROUPS.length} Domains
                </span>
                <span className="font-mono text-[10px] text-[#1F1727] opacity-75 group-hover:opacity-100">
                  Stack ↗
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {CURATED_TOOLKIT.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 rounded-full bg-[#F3E9DC] border border-[#1F1727]/25 font-mono text-[10px] text-[#1F1727] text-center truncate"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </button>
          </div>
        </div>

        {/* 6. Mid-Right: Medical AI Card with Overlapping Scan Specimen Badge */}
        <div
          data-parallax-depth="-12"
          data-idle-float="c"
          className="absolute top-[40%] right-[6.5%] xl:right-[8.5%] z-20"
        >
          <div data-board-item className={`relative ${initialHiddenClass}`}>
            {/* Tucked miniature artifact behind card corner */}
            <div
              aria-hidden="true"
              className="hidden xl:flex flex-col justify-center items-start px-3 py-2 rounded-lg bg-[#F3E9DC] border-[1.5px] border-[#1F1727] text-[#1F1727] shadow-[3px_3px_0px_0px_#140E1A] -rotate-[8deg] absolute -left-14 -top-4 z-0 pointer-events-none"
            >
              <span className="font-serif italic text-lg leading-none text-[#1F1727]">
                5,600
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-[#1F1727]/75">
                MRI Scans
              </span>
            </div>

            <HeroBoardCard
              tone="terracotta"
              eyebrow={`${brainMriProject.index} · ${brainMriProject.category}`}
              title={brainMriProject.title}
              description={brainMriProject.description}
              tags={["TensorFlow", "Flask API"]}
              onClick={() => scrollToTarget(`project-${brainMriProject.id}`)}
              className="relative z-10 w-[205px] xl:w-[244px] rotate-[3.5deg]"
            />
          </div>
        </div>

        {/* 7. Bottom-Right: NLP Transformer Card (T5 Summarizer) */}
        <div
          data-parallax-depth="-10"
          className="absolute bottom-[7%] right-[7.5%] xl:right-[9.5%] z-20"
        >
          <div data-board-item className={initialHiddenClass}>
            <HeroBoardCard
              tone="ivory"
              eyebrow={`${t5SummarizerProject.index} · ${t5SummarizerProject.category}`}
              title={t5SummarizerProject.title}
              description={t5SummarizerProject.description}
              tags={["T5-Small", "PyTorch"]}
              onClick={() => scrollToTarget(`project-${t5SummarizerProject.id}`)}
              className="w-[205px] xl:w-[242px] -rotate-[3deg]"
            />
          </div>
        </div>
      </div>

      {/* ==================== MOBILE & TABLET FLOW (< lg) ==================== */}
      <div className="lg:hidden relative z-20 w-full px-5 sm:px-10 pt-24 pb-28 max-w-2xl mx-auto flex flex-col">
        {/* Top Row: Intro Label + Rotating Resume Badge */}
        <div className="flex items-center justify-between gap-4">
          <div
            data-hero-reveal
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1F1727] border-[1.5px] border-[#F3E9DC]/25 shadow-[3px_3px_0px_0px_#140E1A] text-[11px] font-mono tracking-wider uppercase text-[#F3E9DC] ${initialHiddenClass}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#B7D3B0]" />
            <span>AI &amp; ML Student · Jaipur</span>
          </div>

          <div data-board-item className={initialHiddenClass}>
            <RotatingResumeBadge />
          </div>
        </div>

        {/* Central Introduction */}
        <div className="mt-8">
          <h1
            data-hero-reveal
            className={`text-[40px] sm:text-5xl font-bold tracking-[-0.03em] leading-[1.04] text-[#F3E9DC] ${initialHiddenClass}`}
          >
            Teaching machines to see, read &amp;{" "}
            <span className="font-serif italic font-normal text-[#F4B8A0] tracking-normal">
              reason.
            </span>
          </h1>

          <p
            data-hero-reveal
            className={`mt-4 text-base text-[#F3E9DC]/70 leading-relaxed ${initialHiddenClass}`}
          >
            I&apos;m{" "}
            <span className="text-[#F3E9DC] font-medium">
              {PERSONAL_INFO.name}
            </span>
            , building end-to-end projects in machine learning, computer vision,
            and neural experiments.
          </p>

          <div
            data-hero-reveal
            className={`mt-6 flex flex-wrap items-center gap-3 ${initialHiddenClass}`}
          >
            <button
              type="button"
              onClick={() => scrollToTarget("projects")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F3E9DC] text-[#1F1727] border-[1.5px] border-[#1F1727] font-semibold text-xs tracking-wide shadow-[3px_3px_0px_0px_#B7D3B0] active:scale-95 transition-transform cursor-pointer"
            >
              <span>Explore 07 Projects</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Curated Non-Overlapping Cards Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div data-board-item className={initialHiddenClass}>
            <HeroBoardCard
              tone="slate"
              eyebrow={`${potatoProject.index} · ${potatoProject.category}`}
              title={potatoProject.title}
              description={potatoProject.description}
              tags={potatoProject.stack.slice(0, 3)}
              onClick={() => scrollToTarget(`project-${potatoProject.id}`)}
              className="w-full -rotate-[1deg]"
            />
          </div>

          <div data-board-item className={initialHiddenClass}>
            <HeroVideoCard
              onClick={() => scrollToTarget("projects")}
              className="w-full rotate-[1deg]"
            />
          </div>

          <div data-board-item className={initialHiddenClass}>
            <HeroBoardCard
              tone="terracotta"
              eyebrow={`${brainMriProject.index} · ${brainMriProject.category}`}
              title={brainMriProject.title}
              description={brainMriProject.description}
              tags={["5,600 Scans", "Flask API"]}
              onClick={() => scrollToTarget(`project-${brainMriProject.id}`)}
              className="w-full rotate-[1deg]"
            />
          </div>

          <div data-board-item className={initialHiddenClass}>
            <HeroBoardCard
              tone="ivory"
              eyebrow={`${t5SummarizerProject.index} · ${t5SummarizerProject.category}`}
              title={t5SummarizerProject.title}
              description={t5SummarizerProject.description}
              tags={["T5-Small", "PyTorch"]}
              onClick={() => scrollToTarget(`project-${t5SummarizerProject.id}`)}
              className="w-full -rotate-[1deg]"
            />
          </div>
        </div>

        {/* Compact Toolkit Artifact */}
        <div data-board-item className={`mt-4 ${initialHiddenClass}`}>
          <button
            type="button"
            onClick={() => scrollToTarget("skills")}
            className="w-full rounded-xl bg-[#B7D3B0] border-[1.5px] border-[#1F1727] p-4 text-left text-[#1F1727] shadow-[4px_4px_0px_0px_#140E1A] cursor-pointer"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#1F1727]/75">
                Core Toolkit
              </span>
              <span className="font-mono text-[10px] text-[#1F1727]">
                View All ↗
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CURATED_TOOLKIT.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-full bg-[#F3E9DC] border border-[#1F1727]/25 font-mono text-[10px] text-[#1F1727]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
