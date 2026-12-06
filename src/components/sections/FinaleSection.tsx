"use client";

import React, { useState } from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export function FinaleSection() {
  const [copied, setCopied] = useState<boolean>(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.links.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="contact"
      className="relative min-h-[85vh] w-full bg-[#1F1727] flex flex-col justify-between px-6 sm:px-12 md:px-16 pt-32 pb-16 select-none z-10 border-t border-[#F3E9DC]/15"
    >
      <div>
        {/* Section Marker */}
        <div className="text-xs font-mono tracking-widest uppercase text-[#B7D3B0] mb-8 flex items-center gap-2">
          <span>03</span>
          <span className="w-8 h-[1px] bg-[#B7D3B0]/60 inline-block" />
          <span>Contact</span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight text-[#F3E9DC] mb-6">
          Let&apos;s build intelligent systems.
        </h2>

        <p className="text-xl sm:text-2xl text-[#F3E9DC]/70 font-light max-w-2xl mb-12">
          Available for AI/ML engineering roles, research collaborations, and deep learning deployments.
        </p>

        {/* Large Monumental Email Link */}
        <div className="flex flex-wrap items-center gap-4 mb-16">
          <a
            href={`mailto:${PERSONAL_INFO.links.email}`}
            className="text-2xl sm:text-4xl md:text-5xl font-bold text-[#F3E9DC] hover:text-[#F4B8A0] transition-colors tracking-tight underline decoration-[#F4B8A0] underline-offset-8"
          >
            {PERSONAL_INFO.links.email}
          </a>

          <button
            onClick={copyEmail}
            className="px-4 py-2 rounded-full bg-[#F4B8A0] border border-[#F4B8A0] text-xs font-mono text-[#1F1727] hover:bg-[#F3E9DC] hover:border-[#F3E9DC] transition-all flex items-center gap-2 cursor-pointer"
            title="Copy email to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#1F1727]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* GitHub & LinkedIn Links */}
        <div className="flex flex-wrap items-center gap-8 text-base font-mono">
          <a
            href={PERSONAL_INFO.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#F3E9DC]/70 hover:text-[#F3E9DC] transition-colors"
          >
            <GithubIcon className="w-5 h-5 text-[#B7D3B0]" />
            <span>GitHub Profile</span>
            <ArrowUpRight className="w-4 h-4 text-[#F3E9DC]/50" />
          </a>

          <a
            href={PERSONAL_INFO.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#F3E9DC]/70 hover:text-[#F3E9DC] transition-colors"
          >
            <LinkedinIcon className="w-5 h-5 text-[#C6B6F0]" />
            <span>LinkedIn Network</span>
            <ArrowUpRight className="w-4 h-4 text-[#F3E9DC]/50" />
          </a>
        </div>
      </div>

      {/* Footer Colophon */}
      <div className="pt-16 mt-16 border-t border-[#F3E9DC]/15 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-mono text-[#F3E9DC]/70">
        <div>
          © 2026 Yugank Dhanderiya • Neural Cosmos
        </div>
        <div>
          B.Tech CSE (AI & ML) • Jaipur, India
        </div>
      </div>
    </footer>
  );
}
