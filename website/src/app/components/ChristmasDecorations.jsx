"use client";

import { useEffect, useState } from "react";

const SNOWFLAKES = [
  { left: "3%", size: 12, duration: 11, delay: -2, drift: 18, opacity: 0.72 },
  { left: "7%", size: 8, duration: 14, delay: -7, drift: -14, opacity: 0.55 },
  { left: "11%", size: 14, duration: 12, delay: -4, drift: 22, opacity: 0.78 },
  { left: "15%", size: 9, duration: 16, delay: -9, drift: -18, opacity: 0.5 },
  { left: "19%", size: 11, duration: 13, delay: -1, drift: 15, opacity: 0.68 },
  { left: "24%", size: 7, duration: 15, delay: -11, drift: -12, opacity: 0.48 },
  { left: "28%", size: 13, duration: 10.5, delay: -5, drift: 20, opacity: 0.75 },
  { left: "33%", size: 9, duration: 14.5, delay: -3, drift: -16, opacity: 0.6 },
  { left: "37%", size: 15, duration: 12.5, delay: -8, drift: 24, opacity: 0.8 },
  { left: "42%", size: 8, duration: 17, delay: -6, drift: -14, opacity: 0.5 },
  { left: "46%", size: 11, duration: 11.5, delay: -10, drift: 16, opacity: 0.7 },
  { left: "51%", size: 10, duration: 13.5, delay: -2.5, drift: -20, opacity: 0.65 },
  { left: "55%", size: 14, duration: 12, delay: -7.5, drift: 18, opacity: 0.75 },
  { left: "60%", size: 7, duration: 16.5, delay: -4.5, drift: -12, opacity: 0.46 },
  { left: "64%", size: 12, duration: 11, delay: -12, drift: 22, opacity: 0.72 },
  { left: "69%", size: 9, duration: 15, delay: -3.5, drift: -18, opacity: 0.58 },
  { left: "73%", size: 13, duration: 12.5, delay: -9.5, drift: 14, opacity: 0.74 },
  { left: "78%", size: 8, duration: 14, delay: -1.5, drift: -15, opacity: 0.54 },
  { left: "82%", size: 15, duration: 11.5, delay: -6.5, drift: 20, opacity: 0.78 },
  { left: "87%", size: 9, duration: 16, delay: -8.5, drift: -16, opacity: 0.56 },
  { left: "91%", size: 12, duration: 13, delay: -5.5, drift: 15, opacity: 0.7 },
  { left: "95%", size: 10, duration: 14.5, delay: -10.5, drift: -14, opacity: 0.62 },
];

const LIGHT_COLORS = [
  "#dc2626", // Cranberry Red
  "#16a34a", // Pine Green
  "#f59e0b", // Warm Gold
  "#fef3c7", // Warm Frost White
  "#dc2626",
  "#16a34a",
  "#f59e0b",
  "#fef3c7",
  "#dc2626",
  "#16a34a",
  "#f59e0b",
  "#fef3c7",
  "#dc2626",
  "#16a34a",
  "#f59e0b",
  "#fef3c7",
  "#dc2626",
  "#16a34a",
  "#f59e0b",
  "#fef3c7",
];

const STORAGE_KEY = "acp_christmas_snow_paused";

export default function ChristmasDecorations() {
  const [snowPaused, setSnowPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPref = () => setPrefersReducedMotion(mediaQuery.matches);
    updateMotionPref();

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "true") {
        setSnowPaused(true);
      } else if (saved === null && mediaQuery.matches) {
        setSnowPaused(true);
      }
    } catch {
      // ignore storage errors
    }

    mediaQuery.addEventListener("change", updateMotionPref);
    return () => mediaQuery.removeEventListener("change", updateMotionPref);
  }, []);

  const toggleSnow = () => {
    setSnowPaused((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const showSnow = mounted && !snowPaused && !prefersReducedMotion;

  return (
    <>
      {/* Subtle Top Holiday Fairy Lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-[70] h-4 overflow-hidden select-none"
      >
        <svg
          viewBox="0 0 1200 20"
          preserveAspectRatio="none"
          className="w-full h-4 block"
        >
          <path
            d="M0,2 Q30,10 60,2 T120,2 T180,2 T240,2 T300,2 T360,2 T420,2 T480,2 T540,2 T600,2 T660,2 T720,2 T780,2 T840,2 T900,2 T960,2 T1020,2 T1080,2 T1140,2 T1200,2"
            fill="none"
            stroke="#14532d"
            strokeWidth="1.5"
            strokeOpacity="0.6"
          />
          {LIGHT_COLORS.map((color, idx) => {
            const cx = 30 + idx * 60;
            return (
              <g key={idx}>
                <rect x={cx - 2} y="3" width="4" height="3" rx="0.8" fill="#1f2937" />
                <circle
                  cx={cx}
                  cy="10"
                  r="4.2"
                  fill={color}
                  className={idx % 2 === 0 ? "xmas-bulb-even" : "xmas-bulb-odd"}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Falling Snow Overlay */}
      {showSnow && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[60] overflow-hidden select-none"
        >
          {SNOWFLAKES.map((flake, i) => (
            <span
              key={i}
              className="xmas-snowflake"
              style={{
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                opacity: flake.opacity,
                animationDuration: `${flake.duration}s`,
                animationDelay: `${flake.delay}s`,
                "--snow-drift": `${flake.drift}px`,
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" className="w-full h-full drop-shadow-[0_1px_2px_rgba(185,28,28,0.18)]">
                <path
                  d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"
                  stroke="#ffffff"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="12" r="2.2" fill="#e0f2fe" />
              </svg>
            </span>
          ))}
        </div>
      )}

      {/* Accessible Pause/Play Control for Persistent Snow Animation (WCAG 2.2.2) */}
      {mounted && !prefersReducedMotion && (
        <button
          type="button"
          onClick={toggleSnow}
          className="fixed bottom-4 left-4 z-[65] inline-flex items-center gap-2 rounded-full border border-red-200 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#991b1b] shadow-lg backdrop-blur-sm transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c]"
          aria-label={snowPaused ? "Play holiday snow animation" : "Pause holiday snow animation"}
        >
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-[#166534]"
          />
          <span>{snowPaused ? "Play Snow" : "Pause Snow"}</span>
        </button>
      )}
    </>
  );
}
