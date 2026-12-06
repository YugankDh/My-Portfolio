"use client";

import React, { useEffect, useState, useRef } from "react";
import { usePerformance } from "@/context/PerformanceContext";

export function NeuralCursor() {
  const { isEcoMode } = usePerformance();
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState<{ x: number; y: number }>({
    x: -100,
    y: -100,
  });
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isClicked, setIsClicked] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const posRef = useRef({ x: -100, y: -100 });
  const trailingRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Only show on non-touch devices
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      // Check if target is interactive
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.tagName === "INPUT" ||
          target.closest("button") ||
          target.closest("a") ||
          target.getAttribute("data-interactive") === "true")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);
    const onMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);

    // Trailing synapse animation loop
    let animId: number;
    const animateTrailing = () => {
      trailingRef.current.x += (posRef.current.x - trailingRef.current.x) * 0.18;
      trailingRef.current.y += (posRef.current.y - trailingRef.current.y) * 0.18;
      setTrailingPos({ x: trailingRef.current.x, y: trailingRef.current.y });
      animId = requestAnimationFrame(animateTrailing);
    };

    animId = requestAnimationFrame(animateTrailing);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(animId);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Central Synapse Core */}
      <div
        className="fixed rounded-full transition-transform duration-75 ease-out"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          transform: `translate(-50%, -50%) scale(${
            isClicked ? 0.8 : isHovered ? 1.6 : 1
          })`,
          width: isHovered ? "16px" : "8px",
          height: isHovered ? "16px" : "8px",
          backgroundColor: isHovered ? "#F4B8A0" : "#C6B6F0",
        }}
      />

      {/* Trailing Neural Filament Ring */}
      {!isEcoMode && (
        <div
          className="fixed rounded-full border border-[#C6B6F0]/40 transition-transform duration-150 ease-out"
          style={{
            left: `${trailingPos.x}px`,
            top: `${trailingPos.y}px`,
            transform: `translate(-50%, -50%) scale(${
              isClicked ? 0.7 : isHovered ? 2.4 : 1.3
            })`,
            width: "28px",
            height: "28px",
            borderColor: isHovered
              ? "rgba(244, 184, 160, 0.7)"
              : "rgba(198, 182, 240, 0.4)",
          }}
        />
      )}
    </div>
  );
}
