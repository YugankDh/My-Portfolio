"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PROJECTS, Project } from "@/data/portfolioData";
import { usePerformance } from "@/context/PerformanceContext";
import { ArrowUpRight, ExternalLink, Terminal, ChevronDown } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

const PASTEL_ROTATION = [
  {
    card: "bg-[#F3E9DC]",
    hoverShadow: "hover:shadow-[8px_8px_0px_0px_#F4B8A0]",
  },
  {
    card: "bg-[#F4B8A0]",
    hoverShadow: "hover:shadow-[8px_8px_0px_0px_#C6B6F0]",
  },
  {
    card: "bg-[#B7D3B0]",
    hoverShadow: "hover:shadow-[8px_8px_0px_0px_#F3E9DC]",
  },
  {
    card: "bg-[#C6B6F0]",
    hoverShadow: "hover:shadow-[8px_8px_0px_0px_#B7D3B0]",
  },
];

interface PipelineDetails {
  header: string;
  meta: string;
  code: string;
}

function getPipelineDetails(type: Project["visualType"]): PipelineDetails {
  switch (type) {
    case "log-pipeline":
      return {
        header: "HYBRID_LOG_ROUTER // 3-TIER",
        meta: "Tiers: Regex Rules -> Sentence-Transformers -> Groq LLM  ·  FastAPI",
        code: "$ uvicorn server:app --reload\n[ROUTER] Tier 2 Embedding Match  |  Served via FastAPI",
      };
    case "resume-match":
      return {
        header: "RESUMEMATCH_AI // CHATGROQ",
        meta: "Pipeline: pdfplumber + LangChain + ChatGroq  ·  Streamlit UI",
        code: "$ streamlit run app.py\n[ANALYSIS] Match score, missing skills & feedback generated",
      };
    case "cnn-foliage":
      return {
        header: "PATHOLOGY_CLASSIFIER // CONV2D",
        meta: "Framework: TensorFlow / Keras  ·  Input: RGB Foliage Imagery",
        code: "$ python main.py --infer sample_leaf.jpg\n[INFERENCE] Class: Early Blight  |  Served via FastAPI",
      };
    case "mri-classifier":
      return {
        header: "NEUROLOGICAL_MRI // 4-CLASS",
        meta: "Dataset: 5,600 MRI Scans (Kaggle)  ·  API: Flask REST Server",
        code: "$ curl -X POST /predict -F 'file=@brain_scan.dcm'\n[RESULT] Category: Glioma  |  Feature map generated",
      };
    case "gan-forensics":
      return {
        header: "STYLEGAN3_DETECTION // MOBILENETV2",
        meta: "Model: MobileNetV2 Transfer Learning  ·  Dataset: Real vs Fake Faces",
        code: "$ python detect_synthetic.py --img face_01.png\n[RESULT] Synthetic Artifact Isolated  |  Spectral pass",
      };
    case "t5-transformer":
      return {
        header: "T5_TRANSFORMER // SEQ2SEQ",
        meta: "Backbone: Pretrained Google T5-Small  ·  Task: Abstractive Summarization",
        code: "$ python app.py --text research_paper.txt\n[GENERATING] Multi-head attention synthesis complete",
      };
    case "rag-pdf":
      return {
        header: "RAG_RETRIEVAL // VECTOR_SEARCH",
        meta: "Pipeline: PDF Vectorization & LangChain  ·  Ground: Page-level Citations",
        code: "$ streamlit run main.py\n[RAG] Vectorized ml.pdf  |  Matched Page 24, Para 2",
      };
    case "stylometry":
      return {
        header: "STYLOMETRY // PATTERN_ANALYSIS",
        meta: "Features: Perplexity, Burstiness & Syntactic Variance  ·  Scikit-Learn",
        code: "$ python analyze.py --input essay.txt\n[EVALUATION] High Lexical Entropy  |  Human Signatures",
      };
    case "linear-regression":
      return {
        header: "MULTIVARIATE_REGRESSION // STREAMLIT",
        meta: "Features: Study Hours, Attendance, Engagement  ·  Streamlit UI",
        code: "$ streamlit run app.py\n[MODEL] Trained on student records  |  Weight tuning ready",
      };
  }
}

export function ProjectsSection() {
  const { setHoveredProject, prefersReducedMotion } = usePerformance();
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const cards = root.querySelectorAll("[data-project-card]");
    if (prefersReducedMotion) {
      gsap.set(cards, { opacity: 1, y: 0, scale: 1 });
      return;
    }

    let hasPlayed = false;
    const ctx = gsap.context(() => {
      gsap.set(cards, { opacity: 0, y: 26, scale: 0.97 });
    }, root);

    const observer = new IntersectionObserver(
      (entries) => {
        const isIntersecting = entries.some((entry) => entry.isIntersecting);
        if (isIntersecting && !hasPlayed) {
          hasPlayed = true;
          gsap.to(cards, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
          });
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(root);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full bg-[#1F1727] px-6 sm:px-12 md:px-20 lg:px-24 py-28 select-none z-10 border-t border-[#F3E9DC]/15"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1F1727] border-[1.5px] border-[#B7D3B0]/50 text-[11px] font-mono tracking-widest uppercase text-[#B7D3B0] shadow-[3px_3px_0px_0px_#140E1A] mb-5">
              <span>01</span>
              <span className="w-1 h-1 rounded-full bg-[#B7D3B0]" />
              <span>Selected Work</span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F3E9DC] leading-[1.05]">
              Built from{" "}
              <span className="font-serif italic font-normal text-[#F3E9DC]">
                first principles.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm sm:text-base text-[#F3E9DC]/70 font-normal leading-relaxed">
            Seven end-to-end projects spanning computer vision, medical imaging,
            transformers, and applied machine learning.
          </p>
        </div>

        {/* Single Section Animated Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => {
            const pastel = PASTEL_ROTATION[idx % PASTEL_ROTATION.length];
            const isFeaturedSpan = idx === 0 || idx === 6;
            const isExpanded = expandedId === project.id;
            const pipeline = getPipelineDetails(project.visualType);

            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                data-project-card
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                className={`group relative flex flex-col justify-between rounded-2xl ${pastel.card} text-[#1F1727] border-[1.5px] border-[#1F1727] p-6 shadow-[5px_5px_0px_0px_#140E1A] ${pastel.hoverShadow} hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200 scroll-mt-24 ${
                  isFeaturedSpan ? "lg:col-span-2" : ""
                }`}
              >
                <div>
                  {/* Top Row: Index + Category Badge */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="font-serif italic text-3xl leading-none text-[#1F1727]">
                      {project.index}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1F1727] text-[#F3E9DC] border border-[#1F1727] font-mono text-[10px] font-semibold uppercase tracking-wider shadow-[2px_2px_0px_0px_#140E1A]">
                      {project.category}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1F1727] mb-2.5">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#1F1727]/80 leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full bg-[#1F1727]/10 border border-[#1F1727]/25 font-mono text-[11px] text-[#1F1727]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Expandable Pipeline Preview */}
                  {isExpanded && (
                    <div className="mb-5 rounded-xl bg-[#1F1727] border border-[#1F1727] p-3.5 font-mono text-[11px] text-[#F3E9DC]/70 space-y-2">
                      <div className="flex items-center gap-1.5 text-[#B7D3B0] text-[10px] tracking-wider uppercase">
                        <Terminal className="w-3 h-3" />
                        <span>{pipeline.header}</span>
                      </div>
                      <p className="text-[#F3E9DC]/70 text-[11px]">{pipeline.meta}</p>
                      <pre className="whitespace-pre-wrap text-[11px] text-[#F3E9DC] leading-relaxed pt-1 border-t border-[#F3E9DC]/15">
                        {pipeline.code}
                      </pre>
                    </div>
                  )}
                </div>

                {/* Card Footer Actions */}
                <div className="pt-4 border-t border-[#1F1727]/20 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1F1727] hover:bg-[#1F1727]/90 text-[#F3E9DC] border border-[#1F1727] font-mono text-xs font-semibold shadow-[2px_2px_0px_0px_#140E1A] transition-all active:translate-x-0.5 active:translate-y-0.5"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Repo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#1F1727] text-[#1F1727] hover:bg-[#1F1727] hover:text-[#F3E9DC] font-mono text-xs transition-colors"
                      >
                        <span>Live</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : project.id)
                    }
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#1F1727]/80 hover:text-[#1F1727] transition-colors cursor-pointer"
                  >
                    <span>{isExpanded ? "Hide specs" : "Pipeline"}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
