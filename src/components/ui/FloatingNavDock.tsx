"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Home, User, Layers, Mail } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { usePerformance } from "@/context/PerformanceContext";

type NavSectionId = "hero" | "about" | "projects" | "contact";

interface DockItem {
  id: string;
  label: string;
  sectionId?: NavSectionId;
  href?: string;
  activeBg: string;
  activeText: string;
  hoverRing: string;
  icon: React.ComponentType<{ className?: string }>;
}

const DOCK_ITEMS: DockItem[] = [
  {
    id: "home",
    label: "Home",
    sectionId: "hero",
    activeBg: "bg-[#F4B8A0] border-[#F4B8A0]",
    activeText: "text-[#1F1727]",
    hoverRing: "hover:border-[#F4B8A0]/70 hover:text-[#F3E9DC]",
    icon: Home,
  },
  {
    id: "about",
    label: "About",
    sectionId: "about",
    activeBg: "bg-[#C6B6F0] border-[#C6B6F0]",
    activeText: "text-[#1F1727]",
    hoverRing: "hover:border-[#C6B6F0]/70 hover:text-[#F3E9DC]",
    icon: User,
  },
  {
    id: "projects",
    label: "Projects",
    sectionId: "projects",
    activeBg: "bg-[#B7D3B0] border-[#B7D3B0]",
    activeText: "text-[#1F1727]",
    hoverRing: "hover:border-[#B7D3B0]/70 hover:text-[#F3E9DC]",
    icon: Layers,
  },
  {
    id: "contact",
    label: "Contact",
    sectionId: "contact",
    activeBg: "bg-[#F3E9DC] border-[#F3E9DC]",
    activeText: "text-[#1F1727]",
    hoverRing: "hover:border-[#F3E9DC]/70 hover:text-[#F3E9DC]",
    icon: Mail,
  },
  {
    id: "github",
    label: "GitHub",
    href: PERSONAL_INFO.links.github,
    activeBg: "bg-[#F3E9DC] border-[#F3E9DC]",
    activeText: "text-[#1F1727]",
    hoverRing: "hover:border-[#F3E9DC]/60 hover:text-[#F3E9DC]",
    icon: GithubIcon,
  },
];

const OBSERVED_SECTIONS: NavSectionId[] = ["hero", "about", "projects", "contact"];

export function FloatingNavDock() {
  const { prefersReducedMotion } = usePerformance();
  const [activeId, setActiveId] = useState<NavSectionId>("hero");

  useEffect(() => {
    const updateActiveFromScroll = () => {
      const viewportMid = window.scrollY + window.innerHeight * 0.42;
      let current: NavSectionId = "hero";

      for (const id of OBSERVED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        if (viewportMid >= top) {
          current = id;
        }
      }

      setActiveId(current);
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    window.addEventListener("resize", updateActiveFromScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveFromScroll);
      window.removeEventListener("resize", updateActiveFromScroll);
    };
  }, []);

  const scrollToSection = useCallback(
    (sectionId: NavSectionId) => {
      setActiveId(sectionId);
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    },
    [prefersReducedMotion]
  );

  return (
    <>
      {/* Desktop: Fixed Vertically Centered Left Dock */}
      <nav
        aria-label="Primary section navigation"
        className="hidden md:flex fixed left-4 lg:left-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-2 p-2 rounded-full bg-[#1F1727] border-[1.5px] border-[#F3E9DC]/25 shadow-[4px_4px_0px_0px_#140E1A]"
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.sectionId === activeId;

          if (item.href) {
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.label} (opens in new tab)`}
                className={`group relative w-9 h-9 rounded-full flex items-center justify-center border border-[#F3E9DC]/15 bg-[#1F1727] text-[#F3E9DC]/70 transition-all duration-300 ease-out hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E9DC]/60 ${item.hoverRing}`}
              >
                <Icon className="w-4 h-4 transition-transform duration-300 group-hover:scale-105" />
                <span
                  role="tooltip"
                  className="pointer-events-none absolute left-full ml-3.5 px-2.5 py-1 rounded-md bg-[#F3E9DC] text-[#1F1727] font-mono text-[11px] font-medium tracking-wide whitespace-nowrap opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200 shadow-[0_6px_18px_rgba(0,0,0,0.35)]"
                >
                  {item.label}
                </span>
              </a>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => item.sectionId && scrollToSection(item.sectionId)}
              aria-label={item.label}
              aria-current={isActive ? "location" : undefined}
              className={`group relative w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 ease-out hover:scale-110 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E9DC]/60 ${
                isActive
                  ? `${item.activeBg} ${item.activeText} shadow-[0_4px_14px_rgba(0,0,0,0.3)] scale-105`
                  : `border-[#F3E9DC]/15 bg-[#1F1727] text-[#F3E9DC]/70 ${item.hoverRing}`
              }`}
            >
              <Icon className="w-4 h-4 transition-transform duration-300 group-hover:scale-105" />

              {/* Active indicator pip */}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute -left-1 w-1 h-3 rounded-full bg-[#F3E9DC]"
                />
              )}

              {/* Hover tooltip */}
              <span
                role="tooltip"
                className="pointer-events-none absolute left-full ml-3.5 px-2.5 py-1 rounded-md bg-[#F3E9DC] text-[#1F1727] font-mono text-[11px] font-medium tracking-wide whitespace-nowrap opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200 shadow-[0_6px_18px_rgba(0,0,0,0.35)]"
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Mobile: Compact Bottom Floating Navigation */}
      <nav
        aria-label="Mobile section navigation"
        className="flex md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 items-center gap-2 px-3 py-2 rounded-full bg-[#1F1727] border-[1.5px] border-[#F3E9DC]/25 shadow-[4px_4px_0px_0px_#140E1A]"
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.sectionId === activeId;

          if (item.href) {
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.label} (opens in new tab)`}
                className="w-10 h-10 rounded-full flex items-center justify-center border border-[#F3E9DC]/15 bg-[#1F1727] text-[#F3E9DC]/70 active:scale-95 transition-transform"
              >
                <Icon className="w-4 h-4" />
              </a>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => item.sectionId && scrollToSection(item.sectionId)}
              aria-label={item.label}
              aria-current={isActive ? "location" : undefined}
              className={`relative w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-200 active:scale-95 cursor-pointer ${
                isActive
                  ? `${item.activeBg} ${item.activeText}`
                  : "border-[#F3E9DC]/15 bg-[#1F1727] text-[#F3E9DC]/70"
              }`}
            >
              <Icon className="w-4 h-4" />
            </button>
          );
        })}
      </nav>
    </>
  );
}
