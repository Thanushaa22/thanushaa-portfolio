"use client";

import React from "react";
import type { ProjectCaseStudy } from "@/data/projects";

interface StudioDisplayMockupProps {
  project: ProjectCaseStudy;
  flip?: boolean;
}

export function StudioDisplayMockup({
  project,
  flip = false,
}: StudioDisplayMockupProps) {
  return (
    <div className="studio-stage mx-auto w-full max-w-[600px] py-4">
      <div className={`studio-mon ${flip ? "studio-mon--flip" : ""}`}>
        {/* 16:10 Studio Display Bezel & Screen */}
        <div className="studio-mon__screen aspect-[16/10] w-full p-4 text-[#F5F3EE] sm:p-5">
          {/* Simulated Window / Console Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/30" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="ml-2 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#858585]">
                {project.primaryDomain}
              </span>
            </div>
            <span
              className="rounded-full px-2 py-0.5 font-mono-tech text-[9px] font-semibold uppercase tracking-[0.14em] text-[#111111]"
              style={{ backgroundColor: project.accentColor }}
            >
              {project.number}
            </span>
          </div>

          {/* Architectural Screen Interior */}
          <div className="mt-3 flex h-[calc(100%-2.6rem)] flex-col justify-between gap-2.5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display text-sm font-semibold text-white sm:text-base">
                  {project.title}
                </p>
                <p className="mt-0.5 font-mono-tech text-[10px] text-[#9A9A9A]">
                  {project.architecture.summary}
                </p>
              </div>
            </div>

            {/* Interactive Module Cards inside Monitor */}
            <div className="grid grid-cols-3 gap-2">
              {project.interfacePreview.modules.map((mod) => (
                <div
                  key={mod.title}
                  className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.04] p-2.5"
                >
                  <span
                    className="font-mono-tech text-[8px] uppercase tracking-[0.14em]"
                    style={{ color: project.accentColor }}
                  >
                    {mod.tag}
                  </span>
                  <div className="mt-3">
                    <p className="text-[11px] font-semibold leading-tight text-white">
                      {mod.title}
                    </p>
                    <p className="mt-1 hidden text-[9px] leading-snug text-[#9A9A9A] sm:block">
                      {mod.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Caption */}
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#858585]">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C8A45D]" />
                System Module Preview · {project.primaryDomain}
              </span>
              <span className="hidden sm:inline">{project.year}</span>
            </div>
          </div>
        </div>

        {/* Aluminum Neck & Foot Stand */}
        <div className="studio-mon__neck" aria-hidden="true" />
        <div className="studio-mon__foot" aria-hidden="true" />
      </div>
    </div>
  );
}
