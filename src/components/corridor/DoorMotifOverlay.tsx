"use client";

import React from "react";
import type { DoorMotif } from "@/data/doors";

interface DoorMotifOverlayProps {
  motif: DoorMotif;
  accentColor: string;
  active?: boolean;
}

export function DoorMotifOverlay({
  motif,
  accentColor,
  active = false,
}: DoorMotifOverlayProps) {
  const stroke = accentColor;
  const opacity = active ? 0.92 : 0.52;

  switch (motif) {
    case "terminal":
      return (
        <svg viewBox="0 0 180 280" className="h-full w-full" aria-hidden="true">
          <g stroke={stroke} strokeOpacity={opacity} fill="none" strokeWidth="1.2">
            <rect x="20" y="34" width="140" height="212" rx="4" strokeOpacity="0.22" />
            <path d="M36 62 L52 74 L36 86" strokeWidth="2" />
            <line x1="60" y1="86" x2="110" y2="86" strokeWidth="2" />
            <line x1="36" y1="112" x2="132" y2="112" strokeOpacity="0.45" />
            <line x1="36" y1="128" x2="104" y2="128" strokeOpacity="0.35" />
            <line x1="36" y1="144" x2="140" y2="144" strokeOpacity="0.45" />
            <line x1="36" y1="176" x2="90" y2="176" strokeOpacity="0.35" />
            <line x1="36" y1="192" x2="124" y2="192" strokeOpacity="0.55" />
            <text
              x="36"
              y="224"
              fill={stroke}
              fillOpacity={opacity}
              fontSize="9"
              fontFamily="monospace"
            >
              $ build --strict
            </text>
          </g>
        </svg>
      );

    case "layers":
      return (
        <svg viewBox="0 0 180 280" className="h-full w-full" aria-hidden="true">
          <g stroke={stroke} strokeOpacity={opacity} fill="none" strokeWidth="1.2">
            <rect x="28" y="48" width="124" height="54" rx="4" />
            <rect x="38" y="114" width="104" height="50" rx="4" strokeOpacity="0.65" />
            <rect x="48" y="176" width="84" height="48" rx="4" strokeOpacity="0.45" />
            <line x1="90" y1="102" x2="90" y2="114" />
            <line x1="90" y1="164" x2="90" y2="176" />
            <circle cx="44" cy="64" r="2.5" fill={stroke} />
            <circle cx="54" cy="64" r="2.5" fill={stroke} fillOpacity="0.5" />
            <line x1="42" y1="82" x2="120" y2="82" strokeOpacity="0.5" />
            <line x1="52" y1="138" x2="128" y2="138" strokeOpacity="0.45" />
          </g>
        </svg>
      );

    case "neural":
      return (
        <svg viewBox="0 0 180 280" className="h-full w-full" aria-hidden="true">
          <g stroke={stroke} strokeOpacity={opacity} fill="none" strokeWidth="1.1">
            {/* Layer connections */}
            {[72, 130, 188].map((y1) =>
              [96, 164].map((y2) => (
                <line
                  key={`a-${y1}-${y2}`}
                  x1="44"
                  y1={y1}
                  x2="90"
                  y2={y2}
                  strokeOpacity="0.35"
                />
              ))
            )}
            {[96, 164].map((y2) =>
              [82, 140, 198].map((y3) => (
                <line
                  key={`b-${y2}-${y3}`}
                  x1="90"
                  y1={y2}
                  x2="136"
                  y2={y3}
                  strokeOpacity="0.45"
                />
              ))
            )}
            {[72, 130, 188].map((y) => (
              <circle key={`n1-${y}`} cx="44" cy={y} r="5.5" fill="#111111" />
            ))}
            {[96, 164].map((y) => (
              <circle key={`n2-${y}`} cx="90" cy={y} r="6.5" fill={stroke} fillOpacity="0.25" />
            ))}
            {[82, 140, 198].map((y) => (
              <circle key={`n3-${y}`} cx="136" cy={y} r="5.5" fill="#111111" />
            ))}
          </g>
        </svg>
      );

    case "portal":
      return (
        <svg viewBox="0 0 180 280" className="h-full w-full" aria-hidden="true">
          <g stroke={stroke} strokeOpacity={opacity} fill="none" strokeWidth="1.2">
            <circle cx="90" cy="135" r="56" strokeDasharray="4 4" />
            <circle cx="90" cy="135" r="40" />
            <circle cx="90" cy="135" r="22" strokeOpacity="0.7" />
            <circle cx="90" cy="135" r="5" fill={stroke} />
            <line x1="90" y1="45" x2="90" y2="79" />
            <line x1="90" y1="191" x2="90" y2="225" />
            <line x1="26" y1="135" x2="34" y2="135" />
            <line x1="146" y1="135" x2="154" y2="135" />
          </g>
        </svg>
      );

    case "analytics":
      return (
        <svg viewBox="0 0 180 280" className="h-full w-full" aria-hidden="true">
          <g stroke={stroke} strokeOpacity={opacity} fill="none" strokeWidth="1.2">
            <line x1="32" y1="204" x2="148" y2="204" />
            <rect x="40" y="156" width="16" height="48" fill={stroke} fillOpacity="0.18" />
            <rect x="66" y="124" width="16" height="80" fill={stroke} fillOpacity="0.28" />
            <rect x="92" y="140" width="16" height="64" fill={stroke} fillOpacity="0.22" />
            <rect x="118" y="92" width="16" height="112" fill={stroke} fillOpacity="0.38" />
            <polyline points="40,120 74,94 100,108 134,64" strokeWidth="1.8" />
            <circle cx="134" cy="64" r="3.5" fill={stroke} />
          </g>
        </svg>
      );
  }
}
