"use client";

import React, { useState } from "react";
import type { ArchitectureEdge, ArchitectureNode } from "@/data/projects";

interface ArchitectureDiagramProps {
  summary: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  accentColor: string;
}

const LAYER_META: Record<
  ArchitectureNode["layer"],
  { label: string; bg: string }
> = {
  client: { label: "INTERFACE", bg: "bg-white/10" },
  service: { label: "ORCHESTRATION", bg: "bg-white/5" },
  intelligence: { label: "INTELLIGENCE", bg: "bg-[#C8A45D]/25" },
  data: { label: "DATA / SOURCE", bg: "bg-white/5" },
};

export function ArchitectureDiagram({
  summary,
  nodes,
  edges,
  accentColor,
}: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string | null>(
    nodes[0]?.id ?? null
  );

  const selectedNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  return (
    <div className="rounded-[24px] border border-[#C8A45D]/25 bg-[#100E0C] p-6 text-[#EDE6D8] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8A45D]">
            SYSTEM ARCHITECTURE TOPOLOGY
          </p>
          <p className="mt-1 text-sm text-[#CEC5B4]">{summary}</p>
        </div>
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#938A7B]">
          Click node to inspect
        </span>
      </div>

      {/* Connected Flow Grid */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node, idx) => {
          const isSelected = selectedNode?.id === node.id;
          const layerInfo = LAYER_META[node.layer];
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={`group relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                isSelected
                  ? "border-[#C8A45D] bg-[#C8A45D]/15 shadow-lg"
                  : "border-white/12 bg-[#1E1B18] hover:border-[#C8A45D]/40"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] ${layerInfo.bg} text-[#EDE6D8]`}
                >
                  {layerInfo.label}
                </span>
                <span className="font-mono-tech text-[11px] text-[#938A7B]">
                  0{idx + 1}
                </span>
              </div>

              <div className="mt-5">
                <h4 className="font-display text-base font-semibold text-[#EDE6D8]">
                  {node.label}
                </h4>
                <p className="mt-1 text-xs text-[#CEC5B4]">{node.role}</p>
              </div>

              <div
                aria-hidden="true"
                className="mt-4 h-[2px] w-full rounded-full transition-opacity"
                style={{
                  backgroundColor: isSelected ? accentColor : "rgba(255,255,255,0.1)",
                }}
              />
            </button>
          );
        })}
      </div>

      {/* Data Flow Edges Readout */}
      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
        <span className="mr-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#938A7B]">
          FLOW PATHS:
        </span>
        {edges.map((edge, i) => {
          const fromNode = nodes.find((n) => n.id === edge.from);
          const toNode = nodes.find((n) => n.id === edge.to);
          const highlighted =
            selectedNode?.id === edge.from || selectedNode?.id === edge.to;
          return (
            <span
              key={`${edge.from}-${edge.to}-${i}`}
              className={`rounded-full border px-3 py-1 font-mono-tech text-[11px] transition-colors ${
                highlighted
                  ? "border-[#C8A45D]/65 bg-[#C8A45D]/18 text-[#EDE6D8]"
                  : "border-white/10 bg-[#1E1B18] text-[#CEC5B4]"
              }`}
            >
              {fromNode?.label} → {toNode?.label}
              {edge.label ? ` (${edge.label})` : ""}
            </span>
          );
        })}
      </div>
    </div>
  );
}
