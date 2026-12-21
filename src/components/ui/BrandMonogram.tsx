"use client";

import React, { useId } from "react";

interface BrandMonogramProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

export function BrandMonogram({
  size = 36,
  className = "",
  animated = false,
}: BrandMonogramProps) {
  const rawId = useId();
  const goldGradId = `tm-gold-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="TM Monogram"
      className={className}
    >
      <defs>
        <linearGradient
          id={goldGradId}
          x1="10"
          y1="8"
          x2="40"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F3DFAC" />
          <stop offset="52%" stopColor="#C8A45D" />
          <stop offset="100%" stopColor="#9A742B" />
        </linearGradient>
      </defs>

      {/* Outer Architectural Chamfered Octagonal Seal */}
      <path
        d="M14.5 3.5 H33.5 L44.5 14.5 V33.5 L33.5 44.5 H14.5 L3.5 33.5 V14.5 Z"
        stroke="currentColor"
        strokeOpacity="0.88"
        strokeWidth="1.5"
        strokeLinejoin="miter"
        className={animated ? "transition-all duration-500" : ""}
      />

      {/* Inner Champagne Gold Hairline Bevel */}
      <path
        d="M16 6.5 H32 L41.5 16 V32 L32 41.5 H16 L6.5 32 V16 Z"
        stroke={`url(#${goldGradId})`}
        strokeOpacity="0.48"
        strokeWidth="0.9"
      />

      {/* Sculpted Architectural T */}
      <path
        d="M10.5 18.2 V16.2 H22.5 V18.2 M16.5 16.2 V33.5 M14.2 33.5 H18.8"
        stroke="currentColor"
        strokeWidth="2.15"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />

      {/* Architectural M Pillars & Base Serifs */}
      <path
        d="M24.5 33.5 V16.2 M23 33.5 H26 M37.5 33.5 V16.2 M36 33.5 H39"
        stroke="currentColor"
        strokeWidth="2.15"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />

      {/* 24K Champagne Gold Interlocking M Chevron */}
      <path
        d="M24.5 16.4 L31 26.2 L37.5 16.4"
        stroke={`url(#${goldGradId})`}
        strokeWidth="2.25"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />

      {/* Faceted Diamond Keystone Crest */}
      <path
        d="M24 9 L26.1 11.2 L24 13.4 L21.9 11.2 Z"
        fill={`url(#${goldGradId})`}
        className={animated ? "animate-pulse" : ""}
      />
    </svg>
  );
}
