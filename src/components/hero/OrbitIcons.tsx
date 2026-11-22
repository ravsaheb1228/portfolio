"use client";

import React, { useRef, useEffect } from "react";
import {
  SiCss,
  SiHtml5,
  SiNodedotjs,
  SiGithub,
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiMongodb,
  SiPython,
  SiExpress,
  SiPostgresql,
} from "react-icons/si";

// =============================================================================
// SHARED ORBIT CONSTANTS (Used by both SVG paths and JS math)
// =============================================================================
export const VB_W = 700;
export const VB_H = 280;
export const CX = 350;
export const CY = 140;
export const RX = 330;
export const RY = 95;
export const TILT_DEG = -10;

export interface TechOrbitBadge {
  name: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
}

// Exactly 13 authentic technologies in the order specified:
// CSS3, HTML5, Node.js, GitHub, JavaScript, TypeScript, Next.js, React, Tailwind, MongoDB, Python, Express, PostgreSQL
export const ORBIT_TECH_LIST: TechOrbitBadge[] = [
  { name: "CSS3", icon: SiCss, color: "#264de4" },
  { name: "HTML5", icon: SiHtml5, color: "#e34c26" },
  { name: "Node.js", icon: SiNodedotjs, color: "#68a063" },
  { name: "GitHub", icon: SiGithub, color: "#ffffff" },
  { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "React", icon: SiReact, color: "#61dafb" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#38bdf8" },
  { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
  { name: "Python", icon: SiPython, color: "#ffd43b" },
  { name: "Express", icon: SiExpress, color: "#ffffff" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
];

const N = ORBIT_TECH_LIST.length;

// Small glowing and moving star dots that travel precisely along the orbital ring line
export interface OrbitStarConfig {
  id: number;
  offset: number; // initial position along the orbit [0, 1)
  size: number;   // size in px (3 to 5 px)
  speed: number;  // speed multiplier relative to base orbit
  hasCrossGlint?: boolean;
  glowColor: string;
}

export const ORBIT_STARS: OrbitStarConfig[] = [
  { id: 1, offset: 0.04, size: 4, speed: 1.08, hasCrossGlint: true, glowColor: "#ffffff" },
  { id: 2, offset: 0.16, size: 3, speed: 0.94, hasCrossGlint: false, glowColor: "#c084fc" },
  { id: 3, offset: 0.28, size: 5, speed: 1.12, hasCrossGlint: true, glowColor: "#e879f9" },
  { id: 4, offset: 0.41, size: 3.5, speed: 0.88, hasCrossGlint: false, glowColor: "#818cf8" },
  { id: 5, offset: 0.54, size: 4.5, speed: 1.05, hasCrossGlint: true, glowColor: "#67e8f9" },
  { id: 6, offset: 0.67, size: 3, speed: 0.92, hasCrossGlint: false, glowColor: "#c084fc" },
  { id: 7, offset: 0.79, size: 5, speed: 1.15, hasCrossGlint: true, glowColor: "#ffffff" },
  { id: 8, offset: 0.92, size: 3.5, speed: 0.86, hasCrossGlint: false, glowColor: "#d8b4fe" },
];

// Compute position on the tilted ellipse
export function computeOrbitPosition(angleRad: number) {
  const x0 = RX * Math.cos(angleRad);
  const y0 = RY * Math.sin(angleRad);
  const t = (TILT_DEG * Math.PI) / 180;
  const x = CX + x0 * Math.cos(t) - y0 * Math.sin(t);
  const y = CY + x0 * Math.sin(t) + y0 * Math.cos(t);
  return {
    left: `${(x / VB_W) * 100}%`,
    top: `${(y / VB_H) * 100}%`,
    depth: Math.sin(angleRad),
  };
}

export function getPointOnOrbit(deg: number) {
  return computeOrbitPosition((deg * Math.PI) / 180);
}

// Fixed positions for sparkles on the front/lower arc of the ring line:
// 1) Lower-left lens flare at fixed angle 142 deg
// 2) Lower-right small glowing white dot at fixed angle 35 deg
const FLARE_POS = getPointOnOrbit(142);
const SPARK_POS = getPointOnOrbit(35);

interface OrbitIconsProps {
  children?: React.ReactNode;
}

export function OrbitIcons({ children }: OrbitIconsProps) {
  const backBadgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const backInnerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frontBadgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const backStarRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frontStarRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    function updatePositions(progress: number) {
      // 1) Update tech orbit badges
      for (let i = 0; i < N; i++) {
        const angle = (i / N + progress) * 2 * Math.PI;
        const pos = computeOrbitPosition(angle);

        const backEl = backBadgeRefs.current[i];
        const backInner = backInnerRefs.current[i];
        const frontEl = frontBadgeRefs.current[i];

        if (pos.depth < 0) {
          // Upper half: behind person (show BACK copy, hide FRONT copy)
          const scale = 0.85 + 0.1 * (pos.depth + 1); // 0.85 to 0.95
          if (backEl) {
            backEl.style.display = "flex";
            backEl.style.left = pos.left;
            backEl.style.top = pos.top;
          }
          if (backInner) {
            backInner.style.transform = `scale(${scale})`;
          }
          if (frontEl) {
            frontEl.style.display = "none";
          }
        } else {
          // Lower half: in front of person (show FRONT copy, hide BACK copy)
          if (frontEl) {
            frontEl.style.display = "flex";
            frontEl.style.left = pos.left;
            frontEl.style.top = pos.top;
          }
          if (backEl) {
            backEl.style.display = "none";
          }
        }
      }

      // 2) Update moving glowing star dots along the orbital ring
      for (let s = 0; s < ORBIT_STARS.length; s++) {
        const star = ORBIT_STARS[s];
        const angle = (star.offset + progress * star.speed) * 2 * Math.PI;
        const pos = computeOrbitPosition(angle);

        const backStar = backStarRefs.current[s];
        const frontStar = frontStarRefs.current[s];

        if (pos.depth < 0) {
          // Upper half: behind person
          if (backStar) {
            backStar.style.display = "flex";
            backStar.style.left = pos.left;
            backStar.style.top = pos.top;
          }
          if (frontStar) {
            frontStar.style.display = "none";
          }
        } else {
          // Lower half: in front of person
          if (frontStar) {
            frontStar.style.display = "flex";
            frontStar.style.left = pos.left;
            frontStar.style.top = pos.top;
          }
          if (backStar) {
            backStar.style.display = "none";
          }
        }
      }
    }

    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      updatePositions(0);
      return;
    }

    let animId: number;
    let startTime: number | null = null;
    const duration = 44000; // 44s for one full revolution

    function animate(time: number) {
      if (!startTime) startTime = time;
      const elapsed = (time - startTime) % duration;
      const progress = elapsed / duration;

      updatePositions(progress);
      animId = requestAnimationFrame(animate);
    }

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* =====================================================================
          LAYER z-10: ORBIT BACK (Upper arc of ring + Back copies of icons)
         ===================================================================== */}
      <div
        className="absolute left-1/2 top-[63%] -translate-x-1/2 -translate-y-1/2 w-[115%] pointer-events-none overflow-visible z-10"
        style={{ aspectRatio: "700 / 280" }}
      >
        {/* SVG Upper Arc Only (z-1) */}
        <svg
          className="absolute inset-0 w-full h-full overflow-visible pointer-events-none opacity-60 z-[1]"
          viewBox="0 0 700 280"
        >
          <defs>
            <linearGradient id="orbitBackNeonGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="25%" stopColor="#c084fc" />
              <stop offset="50%" stopColor="#e879f9" />
              <stop offset="75%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>

            <filter id="orbitBackGlowFilter" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="6" result="blur1" />
              <feGaussianBlur stdDeviation="16" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g transform={`rotate(${TILT_DEG} ${CX} ${CY})`}>
            {/* 1) diffuse halo */}
            <path
              d={`M ${CX - RX} ${CY} A ${RX} ${RY} 0 0 1 ${CX + RX} ${CY}`}
              stroke="#a855f7"
              strokeWidth={9}
              strokeOpacity={0.45}
              filter="url(#orbitBackGlowFilter)"
              fill="none"
            />
            {/* 2) crisp gradient line */}
            <path
              d={`M ${CX - RX} ${CY} A ${RX} ${RY} 0 0 1 ${CX + RX} ${CY}`}
              stroke="url(#orbitBackNeonGrad)"
              strokeWidth={2.8}
              fill="none"
            />
            {/* 3) thin white specular line */}
            <path
              d={`M ${CX - RX} ${CY} A ${RX} ${RY} 0 0 1 ${CX + RX} ${CY}`}
              stroke="#ffffff"
              strokeWidth={1.2}
              strokeOpacity={0.85}
              fill="none"
            />
          </g>
        </svg>

        {/* Back copies of icons (depth < 0, behind person, z-5) */}
        {ORBIT_TECH_LIST.map((item, index) => {
          const Icon = item.icon;
          const initialPos = computeOrbitPosition((index / N) * 2 * Math.PI);
          const isInitialBack = initialPos.depth < 0;
          const initialScale = 0.85 + 0.1 * (initialPos.depth + 1);

          return (
            <div
              key={`back-${item.name}`}
              ref={(el) => {
                backBadgeRefs.current[index] = el;
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[5]"
              style={{
                left: initialPos.left,
                top: initialPos.top,
                display: isInitialBack ? "flex" : "none",
                opacity: 0.75,
                zIndex: 5,
              }}
            >
              <div
                ref={(el) => {
                  backInnerRefs.current[index] = el;
                }}
                className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white dark:bg-[#140e2b] border border-[#E9DDFB] dark:border-purple-400/50 shadow-[0_4px_16px_rgba(139,0,245,0.12)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.5),0_0_16px_rgba(168,85,247,0.35)] flex items-center justify-center transition-transform duration-200"
                style={{
                  transform: `scale(${initialScale})`,
                }}
              >
                <Icon
                  className="w-5 h-5 sm:w-5.5 sm:h-5.5"
                  style={item.color === "#ffffff" ? undefined : { color: item.color }}
                />
              </div>
            </div>
          );
        })}

        {/* Back copies of moving glowing star dots (depth < 0, behind person, z-4) */}
        {ORBIT_STARS.map((star, sIdx) => {
          const initialPos = computeOrbitPosition(star.offset * 2 * Math.PI);
          const isInitialBack = initialPos.depth < 0;

          return (
            <div
              key={`back-star-${star.id}`}
              ref={(el) => {
                backStarRefs.current[sIdx] = el;
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[4]"
              style={{
                left: initialPos.left,
                top: initialPos.top,
                display: isInitialBack ? "flex" : "none",
                zIndex: 4,
              }}
            >
              <div
                className="relative flex items-center justify-center"
                style={{
                  width: star.size * 3,
                  height: star.size * 3,
                  opacity: 0.65,
                  transform: "scale(0.8)",
                }}
              >
                {/* Glowing star core */}
                <div
                  className="rounded-full bg-white"
                  style={{
                    width: star.size,
                    height: star.size,
                    boxShadow: `0 0 ${star.size * 2}px 1px #ffffff, 0 0 ${star.size * 3.5}px 2px ${star.glowColor}, 0 0 ${star.size * 5}px 3px rgba(168, 85, 247, 0.5)`,
                  }}
                />

                {/* 4-point cross sparkle */}
                {star.hasCrossGlint && (
                  <>
                    <div
                      className="absolute bg-white/90 rounded-full"
                      style={{
                        width: star.size * 3.5,
                        height: 1,
                        filter: `drop-shadow(0 0 2px ${star.glowColor})`,
                      }}
                    />
                    <div
                      className="absolute bg-white/90 rounded-full"
                      style={{
                        width: 1,
                        height: star.size * 3.5,
                        filter: `drop-shadow(0 0 2px ${star.glowColor})`,
                      }}
                    />
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* =====================================================================
          LAYER z-20: PORTRAIT (Passed in as children)
         ===================================================================== */}
      <div className="relative z-20 w-full flex items-end justify-center pointer-events-none">
        {children}
      </div>

      {/* =====================================================================
          LAYER z-30: ORBIT FRONT (Lower arc of ring + Sparkles + Front icons)
          - SVG neon ring: z-1
          - Fixed sparkles: z-2 (BEHIND the badges so they never cover logos)
          - Front tech badges: z-10 (ALWAYS in front of sparkles and ring)
         ===================================================================== */}
      <div
        className="absolute left-1/2 top-[63%] -translate-x-1/2 -translate-y-1/2 w-[115%] pointer-events-none overflow-visible z-30"
        style={{ aspectRatio: "700 / 280" }}
      >
        {/* SVG Lower Arc Only (z-1) */}
        <svg
          className="absolute inset-0 w-full h-full overflow-visible pointer-events-none z-[1]"
          viewBox="0 0 700 280"
        >
          <defs>
            <linearGradient id="orbitFrontNeonGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="25%" stopColor="#c084fc" />
              <stop offset="50%" stopColor="#e879f9" />
              <stop offset="75%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>

            <filter id="orbitFrontGlowFilter" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="6" result="blur1" />
              <feGaussianBlur stdDeviation="16" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g transform={`rotate(${TILT_DEG} ${CX} ${CY})`}>
            {/* 1) diffuse halo */}
            <path
              d={`M ${CX - RX} ${CY} A ${RX} ${RY} 0 0 0 ${CX + RX} ${CY}`}
              stroke="#a855f7"
              strokeWidth={9}
              strokeOpacity={0.45}
              filter="url(#orbitFrontGlowFilter)"
              fill="none"
            />
            {/* 2) crisp gradient line */}
            <path
              d={`M ${CX - RX} ${CY} A ${RX} ${RY} 0 0 0 ${CX + RX} ${CY}`}
              stroke="url(#orbitFrontNeonGrad)"
              strokeWidth={2.8}
              fill="none"
            />
            {/* 3) thin white specular line */}
            <path
              d={`M ${CX - RX} ${CY} A ${RX} ${RY} 0 0 0 ${CX + RX} ${CY}`}
              stroke="#ffffff"
              strokeWidth={1.2}
              strokeOpacity={0.85}
              fill="none"
            />
          </g>
        </svg>

        {/* 
          Sparkles: Fixed position on the ring line.
          z-[2] ensures they sit on the ring line BEHIND passing badges (z-[10]),
          so the white core and glow NEVER cover or hide the technology logos!
        */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[2]"
          style={{ left: FLARE_POS.left, top: FLARE_POS.top, zIndex: 2 }}
        >
          <div className="relative">
            {/* 14px white core with purple bloom */}
            <div className="w-3.5 h-3.5 rounded-full bg-white shadow-[0_0_15px_4px_#ffffff,0_0_35px_12px_#c084fc,0_0_65px_22px_#a855f7]" />
            {/* 190px horizontal beam rotated -12deg */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-12 w-[190px] h-[2px] bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_12px_rgba(192,132,252,0.9)]" />
            {/* Soft radial halo */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-radial from-white/70 via-purple-400/40 to-transparent" />
          </div>
        </div>

        {/* Lower-right small glowing white dot (10px) at fixed angle (z-[2]) */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[2]"
          style={{ left: SPARK_POS.left, top: SPARK_POS.top, zIndex: 2 }}
        >
          <div className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_12px_3px_#c084fc,0_0_24px_8px_#a855f7]" />
        </div>

        {/* Front copies of moving glowing star dots (depth >= 0, in front of person, z-[3]) */}
        {ORBIT_STARS.map((star, sIdx) => {
          const initialPos = computeOrbitPosition(star.offset * 2 * Math.PI);
          const isInitialFront = initialPos.depth >= 0;

          return (
            <div
              key={`front-star-${star.id}`}
              ref={(el) => {
                frontStarRefs.current[sIdx] = el;
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[3]"
              style={{
                left: initialPos.left,
                top: initialPos.top,
                display: isInitialFront ? "flex" : "none",
                zIndex: 3,
              }}
            >
              <div
                className="relative flex items-center justify-center animate-pulse"
                style={{
                  width: star.size * 3.5,
                  height: star.size * 3.5,
                  opacity: 0.95,
                }}
              >
                {/* Glowing star core */}
                <div
                  className="rounded-full bg-white"
                  style={{
                    width: star.size,
                    height: star.size,
                    boxShadow: `0 0 ${star.size * 2}px 1px #ffffff, 0 0 ${star.size * 4}px 2px ${star.glowColor}, 0 0 ${star.size * 6}px 3px rgba(168, 85, 247, 0.7)`,
                  }}
                />

                {/* 4-point cross sparkle */}
                {star.hasCrossGlint && (
                  <>
                    <div
                      className="absolute bg-white rounded-full"
                      style={{
                        width: star.size * 4,
                        height: 1,
                        filter: `drop-shadow(0 0 3px ${star.glowColor})`,
                      }}
                    />
                    <div
                      className="absolute bg-white rounded-full"
                      style={{
                        width: 1,
                        height: star.size * 4,
                        filter: `drop-shadow(0 0 3px ${star.glowColor})`,
                      }}
                    />
                  </>
                )}
              </div>
            </div>
          );
        })}

        {/* 
          Front copies of icons (depth >= 0, in front of person, z-[10])
          Always stacked IN FRONT of the sparkles (z-[2]) so logos are 100% visible!
        */}
        {ORBIT_TECH_LIST.map((item, index) => {
          const Icon = item.icon;
          const initialPos = computeOrbitPosition((index / N) * 2 * Math.PI);
          const isInitialFront = initialPos.depth >= 0;

          return (
            <div
              key={`front-${item.name}`}
              ref={(el) => {
                frontBadgeRefs.current[index] = el;
              }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer z-[10]"
              style={{
                left: initialPos.left,
                top: initialPos.top,
                display: isInitialFront ? "flex" : "none",
                zIndex: 10,
              }}
            >
              <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white dark:bg-[#140e2b] border border-[#E9DDFB] dark:border-purple-400/50 shadow-[0_4px_16px_rgba(139,0,245,0.12)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.5),0_0_16px_rgba(168,85,247,0.35)] flex items-center justify-center transition-all duration-300 group-hover:scale-125 group-hover:border-[#8B00F5] dark:group-hover:border-purple-300 group-hover:shadow-[0_0_20px_rgba(139,0,245,0.35)] dark:group-hover:shadow-[0_0_24px_rgba(192,132,252,0.85)]">
                <Icon
                  className="w-5 h-5 sm:w-5.5 sm:h-5.5 transition-transform duration-200 text-[#111126] dark:text-white"
                  style={item.color === "#ffffff" ? undefined : { color: item.color }}
                />

                {/* Tooltip with tech name on hover */}
                <div className="absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-white/95 dark:bg-[#181033]/95 border border-[#E9DDFB] dark:border-purple-400/40 text-[#111126] dark:text-white text-[11px] font-semibold tracking-wide whitespace-nowrap shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50">
                  {item.name}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default OrbitIcons;
