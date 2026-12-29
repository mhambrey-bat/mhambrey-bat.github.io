"use client";

import React, { useRef, useState } from "react";
import type { TriptychPanel } from "@/data/site-content";
import { usePageTransition } from "@/components/ui/page-transition";

interface HeroTriptychProps {
  panels: TriptychPanel[];
}

/**
 * Pure geometric recreation of IMG_2472.png (viewBox 900x1080).
 * Rendered once in black ink and once in white ink clipped per column
 * so cross-divider crossbar arms invert seamlessly with zero seam artifacts.
 */
function EmblemGeometry({
  stroke,
  fill,
  animate = false,
  hoveredId,
  showAmbient = false,
}: {
  stroke: string;
  fill: string;
  animate?: boolean;
  hoveredId: string | null;
  showAmbient?: boolean;
}) {
  const drawClass = animate ? "triptych-draw" : "";
  const dotClass = animate ? "triptych-dot-pop" : "";
  const leftPanWrap = animate ? "triptych-pan-left" : "";
  const rightPanWrap = animate ? "triptych-pan-right" : "";

  // Real balanced-scale physics: hovering one side dips it while lifting the opposite side
  const leftDip =
    hoveredId === "complainant"
      ? "translateY(14px)"
      : hoveredId === "accused"
      ? "translateY(-8px)"
      : "translateY(0px)";
  const rightDip =
    hoveredId === "accused"
      ? "translateY(14px)"
      : hoveredId === "complainant"
      ? "translateY(-8px)"
      : "translateY(0px)";
  const hexTransform =
    hoveredId === "about" ? "scale(1.06)" : "scale(1)";

  return (
    <g
      fill="none"
      stroke={stroke}
      strokeWidth={19}
      strokeLinejoin="miter"
      strokeLinecap="round"
    >
      {/* Center Hexagon Node */}
      <g
        style={{
          transformOrigin: "450px 240px",
          transform: hexTransform,
          transition: "transform 340ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* Subtle ambient expanding pulse ring around the hex */}
        {showAmbient && (
          <path
            d="M 450 132 L 526 194 L 526 286 L 450 348 L 374 286 L 374 194 Z"
            stroke="#AA3531"
            strokeWidth={6}
            className="triptych-hex-pulse"
          />
        )}

        <path
          pathLength={1}
          d="M 450 132 L 526 194 L 526 286 L 450 348 L 374 286 L 374 194 Z"
          className={drawClass}
          style={animate ? { animationDelay: "120ms" } : undefined}
        />

        {/* Cyber core node illuminates on hover */}
        {showAmbient && (
          <circle
            cx="450"
            cy="240"
            r={hoveredId === "about" ? 14 : 6}
            fill={hoveredId === "about" ? "#AA3531" : "#1B1B1B"}
            opacity={hoveredId === "about" ? 1 : 0.25}
            stroke="none"
            style={{
              transition:
                "r 280ms cubic-bezier(0.22, 1, 0.36, 1), fill 240ms ease, opacity 240ms ease",
            }}
          />
        )}
      </g>

      {/* Central Vertical Shaft starting inside lower hexagon */}
      <path
        pathLength={1}
        d="M 450 238 L 450 818"
        className={drawClass}
        style={animate ? { animationDelay: "280ms" } : undefined}
      />

      {/* Sleek scanning accent glint running subtly along the central shaft */}
      {showAmbient && hoveredId === "about" && (
        <line
          x1="450"
          y1="260"
          x2="450"
          y2="340"
          stroke="#AA3531"
          strokeWidth={8}
          className="triptych-shaft-scan"
        />
      )}

      {/* Central Outer U-Blade / Shield converging to bottom chevron */}
      <path
        pathLength={1}
        d="M 366 456 L 366 856 L 450 940 L 534 856 L 534 456"
        className={drawClass}
        style={animate ? { animationDelay: "380ms" } : undefined}
      />

      {/* Left Horizontal Crossbar Arm (crosses Divider 1) */}
      <path
        pathLength={1}
        d="M 142 392 L 392 392"
        className={drawClass}
        style={animate ? { animationDelay: "480ms" } : undefined}
      />

      {/* Right Horizontal Crossbar Arm (crosses Divider 2) */}
      <path
        pathLength={1}
        d="M 508 392 L 758 392"
        className={drawClass}
        style={animate ? { animationDelay: "480ms" } : undefined}
      />

      {/* Left Scale Assembly — Complainant */}
      <g
        style={{
          transform: leftDip,
          transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <g
          className={leftPanWrap}
          style={animate ? { animationDelay: "560ms" } : undefined}
        >
          <circle
            cx="158"
            cy="466"
            r="26"
            fill={fill}
            stroke="none"
            className={dotClass}
            style={animate ? { animationDelay: "520ms" } : undefined}
          />
          <path
            pathLength={1}
            d="M 142 482 L 62 764"
            className={drawClass}
            style={animate ? { animationDelay: "580ms" } : undefined}
          />
          <path
            pathLength={1}
            d="M 174 482 L 254 764"
            className={drawClass}
            style={animate ? { animationDelay: "580ms" } : undefined}
          />
          <path
            pathLength={1}
            d="M 62 764 L 254 764"
            className={drawClass}
            style={animate ? { animationDelay: "680ms" } : undefined}
          />
          <path
            pathLength={1}
            d="M 62 764 A 96 96 0 0 0 254 764"
            className={drawClass}
            style={animate ? { animationDelay: "720ms" } : undefined}
          />
        </g>
      </g>

      {/* Right Scale Assembly — Accused */}
      <g
        style={{
          transform: rightDip,
          transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <g
          className={rightPanWrap}
          style={animate ? { animationDelay: "560ms" } : undefined}
        >
          <circle
            cx="742"
            cy="466"
            r="26"
            fill={fill}
            stroke="none"
            className={dotClass}
            style={animate ? { animationDelay: "520ms" } : undefined}
          />
          <path
            pathLength={1}
            d="M 726 482 L 646 764"
            className={drawClass}
            style={animate ? { animationDelay: "580ms" } : undefined}
          />
          <path
            pathLength={1}
            d="M 758 482 L 838 764"
            className={drawClass}
            style={animate ? { animationDelay: "580ms" } : undefined}
          />
          <path
            pathLength={1}
            d="M 646 764 L 838 764"
            className={drawClass}
            style={animate ? { animationDelay: "680ms" } : undefined}
          />
          <path
            pathLength={1}
            d="M 646 764 A 96 96 0 0 0 838 764"
            className={drawClass}
            style={animate ? { animationDelay: "720ms" } : undefined}
          />
        </g>
      </g>
    </g>
  );
}

/**
 * Pure full-viewport interactive logo stage.
 * Zero visible text at rest — hovering any of the 3 panels triggers a sleek vertical
 * monochrome curtain fill, real scale balance physics, and reveals only the hovered
 * section title (Complainant / About Us / Accused). Clicking launches the 3-panel page wipe.
 */
export function HeroTriptych({ panels }: HeroTriptychProps) {
  const { navigate } = usePageTransition();
  const stageRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const clipBounds: Record<number, { x: number; width: number }> = {
    0: { x: 22, width: 272 },
    1: { x: 314, width: 272 },
    2: { x: 606, width: 272 },
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 10, y: ny * 8 });
  };

  const handleMouseLeave = () => {
    setHoveredId(null);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div className="w-full flex flex-col items-center gap-gutter-md">
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full max-w-[min(92vw,580px,calc(72svh*0.8333))] aspect-[900/1080] mx-auto select-none triptych-stage-enter"
      >
      <div
        className="relative w-full h-full will-change-transform"
        style={{
          transform: `translate3d(${tilt.x.toFixed(1)}px, ${tilt.y.toFixed(1)}px, 0)`,
          transition:
            hoveredId !== null
              ? "transform 160ms ease-out"
              : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* Master SVG Emblem Layer */}
        <svg
          viewBox="0 0 900 1080"
          className="w-full h-full block"
          role="img"
          aria-label="Mhambrey & Co. three-panel emblem — Complainant, Our Team, and Accused"
        >
          <defs>
            <clipPath id="triptych-clip-0">
              <rect x="22" y="22" width="272" height="1036" />
            </clipPath>
            <clipPath id="triptych-clip-1">
              <rect x="314" y="22" width="272" height="1036" />
            </clipPath>
            <clipPath id="triptych-clip-2">
              <rect x="606" y="22" width="272" height="1036" />
            </clipPath>
          </defs>

          {/* Base white background */}
          <rect x="22" y="22" width="856" height="1036" fill="#FFFFFF" />

          {/* Vertical curtain fill inside hovered panel */}
          {panels.map((panel, idx) => {
            const isHovered = hoveredId === panel.id;
            const bounds = clipBounds[idx];
            return (
              <rect
                key={`wipe-${panel.id}`}
                x={bounds.x}
                y={22}
                width={bounds.width}
                height={1036}
                fill="#000000"
                style={{
                  transformOrigin: `${bounds.x + bounds.width / 2}px 1058px`,
                  transform: isHovered ? "scaleY(1)" : "scaleY(0)",
                  transition: "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            );
          })}

          {/* Complete black ink emblem */}
          <EmblemGeometry
            stroke="#000000"
            fill="#000000"
            animate
            hoveredId={hoveredId}
            showAmbient
          />

          {/* Inverted white ink overlay clipped cleanly to hovered panel */}
          {panels.map((panel, idx) => {
            const isHovered = hoveredId === panel.id;
            return (
              <g
                key={`inv-${panel.id}`}
                clipPath={`url(#triptych-clip-${idx})`}
                style={{
                  opacity: isHovered ? 1 : 0,
                  transition: "opacity 240ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <EmblemGeometry
                  stroke="#FFFFFF"
                  fill="#FFFFFF"
                  hoveredId={hoveredId}
                  showAmbient
                />
              </g>
            );
          })}

          {/* Outer frame & two vertical panel dividers */}
          <g fill="#000000">
            <rect x="0" y="0" width="900" height="22" />
            <rect x="0" y="1058" width="900" height="22" />
            <rect x="0" y="0" width="22" height="1080" />
            <rect x="878" y="0" width="22" height="1080" />
            <rect x="294" y="22" width="20" height="1036" />
            <rect x="586" y="22" width="20" height="1036" />
          </g>
        </svg>

        {/* 3 Full-Height Clickable Hyperlink Panels — zero resting text, whisper reveal on hover */}
        <div className="absolute inset-[2.037%_2.444%] grid grid-cols-3 gap-x-[2.27%]">
          {panels.map((panel) => {
            const isHovered = hoveredId === panel.id;
            return (
              <a
                key={panel.id}
                href={panel.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(panel.href, { title: panel.transitionTitle });
                }}
                onMouseEnter={() => setHoveredId(panel.id)}
                onFocus={() => setHoveredId(panel.id)}
                onBlur={() => setHoveredId(null)}
                aria-label={panel.label}
                className="relative h-full flex flex-col justify-end items-center pb-[3%] px-2 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-light-accent"
              >
                <span
                  aria-hidden="true"
                  className={`font-mono text-[10px] sm:text-label-sm uppercase tracking-[0.2em] text-light-on-primary-container text-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isHovered
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-2 pointer-events-none"
                  }`}
                >
                  {panel.label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
      </div>

      {/* Subtle tap-friendly panel strip shown only on touch/mobile screens where hover isn't available */}
      <div className="sm:hidden w-full max-w-[min(92vw,580px)] grid grid-cols-3 border-t border-b border-light-outline-variant divide-x divide-light-outline-variant">
        {panels.map((panel) => (
          <a
            key={`mob-${panel.id}`}
            href={panel.href}
            onClick={(e) => {
              e.preventDefault();
              navigate(panel.href, { title: panel.transitionTitle });
            }}
            className={`py-gutter-sm px-1 text-center font-mono text-[10px] uppercase tracking-wider transition-colors duration-state-change hover:bg-light-primary hover:text-light-on-primary-container ${
              panel.accent ? "text-light-accent" : "text-light-on-surface"
            }`}
          >
            {panel.label}
          </a>
        ))}
      </div>
    </div>
  );
}
