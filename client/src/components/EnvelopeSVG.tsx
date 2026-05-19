// ============================================================
// MIDNIGHT VELVET LETTERS — Envelope SVG Component
// Renders a stylized envelope with wax seal and gold borders
// ============================================================

import React from "react";

interface EnvelopeSVGProps {
  bodyColor?: string;
  flapColor?: string;
  borderColor?: string;
  sealColor?: string;
  width?: number;
  height?: number;
  isOpen?: boolean;
  className?: string;
  style?: React.CSSProperties;
  variant?: number; // 0-5 for different designs
}

const SEAL_SYMBOLS = ["✦", "❋", "✿", "❀", "✾", "❁"];

export function EnvelopeSVG({
  bodyColor = "#6B2D8B",
  flapColor = "#5C1A7A",
  borderColor = "#D4AF37",
  sealColor = "#D4AF37",
  width = 120,
  height = 90,
  isOpen = false,
  className = "",
  style,
  variant = 0,
}: EnvelopeSVGProps) {
  const w = width;
  const h = height;
  const flapH = h * 0.42;
  const symbol = SEAL_SYMBOLS[variant % SEAL_SYMBOLS.length];

  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      {/* Drop shadow filter */}
      <defs>
        <filter id={`shadow-${variant}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor={borderColor} floodOpacity="0.3" />
        </filter>
        <filter id={`glow-${variant}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Envelope body */}
      <rect
        x="1" y={flapH * 0.5}
        width={w - 2} height={h - flapH * 0.5 - 1}
        rx="3"
        fill={bodyColor}
        stroke={borderColor}
        strokeWidth="1.5"
        filter={`url(#shadow-${variant})`}
      />

      {/* Bottom triangle fold lines */}
      <line x1="1" y1={h - 1} x2={w / 2} y2={h * 0.62} stroke={borderColor} strokeWidth="0.8" opacity="0.5" />
      <line x1={w - 1} y1={h - 1} x2={w / 2} y2={h * 0.62} stroke={borderColor} strokeWidth="0.8" opacity="0.5" />

      {/* Left and right fold lines */}
      <line x1="1" y1={flapH * 0.5} x2={w / 2} y2={h * 0.62} stroke={borderColor} strokeWidth="0.8" opacity="0.5" />
      <line x1={w - 1} y1={flapH * 0.5} x2={w / 2} y2={h * 0.62} stroke={borderColor} strokeWidth="0.8" opacity="0.5" />

      {/* Flap (top triangle) — rotates when open */}
      <g
        style={{
          transformOrigin: `${w / 2}px ${flapH * 0.5}px`,
          transform: isOpen ? "rotateX(-180deg)" : "rotateX(0deg)",
          transition: "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
        }}
      >
        <polygon
          points={`1,${flapH * 0.5} ${w - 1},${flapH * 0.5} ${w / 2},${flapH}`}
          fill={flapColor}
          stroke={borderColor}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </g>

      {/* Wax seal */}
      <circle
        cx={w / 2}
        cy={flapH * 0.5 + 2}
        r={flapH * 0.28}
        fill={sealColor}
        opacity="0.95"
      />
      <circle
        cx={w / 2}
        cy={flapH * 0.5 + 2}
        r={flapH * 0.22}
        fill="none"
        stroke={bodyColor}
        strokeWidth="1"
        opacity="0.6"
      />
      <text
        x={w / 2}
        y={flapH * 0.5 + 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={flapH * 0.22}
        fill={bodyColor}
        fontFamily="serif"
        opacity="0.9"
      >
        {symbol}
      </text>
    </svg>
  );
}

// ── Rose SVG (falling decoration) ──────────────────────────
interface RoseSVGProps {
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function RoseSVG({ size = 32, color = "#F2A7C3", className = "", style }: RoseSVGProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      {/* Stem */}
      <line x1="16" y1="26" x2="16" y2="32" stroke="#4A7A3A" strokeWidth="1.5" strokeLinecap="round" />
      {/* Leaf */}
      <path d="M16 28 Q12 25 13 22 Q16 24 16 28Z" fill="#5A8A4A" opacity="0.8" />
      {/* Outer petals */}
      <ellipse cx="16" cy="16" rx="9" ry="7" fill={color} opacity="0.7" transform="rotate(-20 16 16)" />
      <ellipse cx="16" cy="16" rx="9" ry="7" fill={color} opacity="0.7" transform="rotate(40 16 16)" />
      <ellipse cx="16" cy="16" rx="9" ry="7" fill={color} opacity="0.7" transform="rotate(100 16 16)" />
      <ellipse cx="16" cy="16" rx="9" ry="7" fill={color} opacity="0.7" transform="rotate(160 16 16)" />
      {/* Inner petals */}
      <ellipse cx="16" cy="16" rx="6" ry="5" fill={color} opacity="0.85" transform="rotate(10 16 16)" />
      <ellipse cx="16" cy="16" rx="6" ry="5" fill={color} opacity="0.85" transform="rotate(70 16 16)" />
      <ellipse cx="16" cy="16" rx="6" ry="5" fill={color} opacity="0.85" transform="rotate(130 16 16)" />
      {/* Center */}
      <circle cx="16" cy="16" r="4" fill={color} opacity="1" />
      <circle cx="16" cy="16" r="2.5" fill="#D4607A" opacity="0.8" />
      <circle cx="16" cy="16" r="1.2" fill="#A83050" opacity="0.9" />
    </svg>
  );
}

// ── Petal SVG (scattered decoration) ───────────────────────
export function PetalSVG({ size = 20, color = "#F2A7C3", className = "", style }: RoseSVGProps) {
  return (
    <svg
      width={size}
      height={size * 1.4}
      viewBox="0 0 20 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      <ellipse cx="10" cy="14" rx="8" ry="13" fill={color} opacity="0.75" />
      <ellipse cx="10" cy="14" rx="4" ry="9" fill={color} opacity="0.4" />
    </svg>
  );
}
