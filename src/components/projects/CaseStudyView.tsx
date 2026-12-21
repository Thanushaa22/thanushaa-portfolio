import React from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  GitBranch,
  Layers,
} from "lucide-react";
import { getDoorBySlug } from "@/data/doors";
import { PROJECTS, type ProjectCaseStudy } from "@/data/projects";
import { ArchitectureDiagram } from "./ArchitectureDiagram";

interface CaseStudyViewProps {
  project: ProjectCaseStudy;
  prevProject: ProjectCaseStudy;
  nextProject: ProjectCaseStudy;
}

export function CaseStudyView({
  project,
  prevProject,
  nextProject,
}: CaseStudyViewProps) {
  const primaryDoor = getDoorBySlug(project.categorySlugs[0]);

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Sticky Case Study Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 pl-4 pr-12 sm:pl-8 sm:pr-16">
          <div className="flex items-center gap-3">
            <Link
              href={primaryDoor ? `/doors/${primaryDoor.slug}` : "/#corridor"}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{primaryDoor ? `Door ${primaryDoor.number}` : "Corridor"}</span>
            </Link>
            <Link
              href="/#corridor"
              className="hidden font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] hover:text-[var(--text-primary)] sm:inline"
            >
              All Doors
            </Link>
          </div>

          <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
            CASE STUDY {project.number} / {String(PROJECTS.length).padStart(2, "0")}
          </span>
        </div>
      </header>

      <article className="mx-auto max-w-[1220px] px-4 pt-12 pb-20 sm:px-8 lg:pt-16">
        {/* Cinematic Project Introduction */}
        <div className="border-b border-[var(--border-hairline)] pb-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#1E1B18] px-3.5 py-1 font-mono-tech text-xs font-semibold text-[#C8A45D] dark:bg-[#C8A45D] dark:text-[#141210]">
              {project.primaryDomain}
            </span>
            <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-1 font-mono-tech text-xs text-[var(--text-secondary)]">
              {project.statusNote}
            </span>
            <span className="font-mono-tech text-xs text-[var(--text-muted)]">
              {project.year}
            </span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--text-secondary)] sm:text-xl">
            {project.subtitle}
          </p>

          {/* Direct Repository & Live Demo Links */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={project.links.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#141210] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#EDE6D8] transition-colors hover:bg-[#C8A45D] hover:text-[#141210] dark:bg-[#EDE6D8] dark:text-[#141210] dark:hover:bg-[#C8A45D]"
            >
              <GitBranch className="h-4 w-4" />
              <span>{project.links.githubLabel}</span>
            </a>

            {project.links.liveUrl && (
              <a
                href={project.links.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#C8A45D] bg-[#C8A45D] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#141210] transition-colors hover:bg-[#E4CA92]"
              >
                <ExternalLink className="h-4 w-4" />
                <span>{project.links.liveLabel}</span>
              </a>
            )}
          </div>
        </div>

        {/* Overview, Problem & Solution */}
        <section className="grid gap-8 border-b border-[var(--border-hairline)] py-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              01 // PROJECT OVERVIEW
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold">
              Context & Engineering Goal
            </h2>
          </div>
          <div className="space-y-6 lg:col-span-8">
            <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {project.overview}
            </p>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  PROBLEM STATEMENT
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.problemStatement}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                  PROPOSED SOLUTION
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.proposedSolution}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="grid gap-8 border-b border-[var(--border-hairline)] py-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              02 // TECHNOLOGY STACK
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold">
              Tools & Frameworks
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 lg:col-span-8">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 font-mono-tech text-xs font-medium text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Architecture Diagram */}
        <section className="border-b border-[var(--border-hairline)] py-12">
          <div className="mb-6">
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              03 // ARCHITECTURE DIAGRAM
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
              End-to-End System Flow
            </h2>
          </div>
          <ArchitectureDiagram
            summary={project.architecture.summary}
            nodes={project.architecture.nodes}
            edges={project.architecture.edges}
            accentColor={project.accentColor}
          />
        </section>

        {/* Key Features & Development Challenges */}
        <section className="grid gap-8 border-b border-[var(--border-hairline)] py-12 md:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8">
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              04 // KEY FEATURES
            </p>
            <ul className="mt-5 space-y-3.5">
              {project.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8">
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              05 // DEVELOPMENT CHALLENGES
            </p>
            <ul className="mt-5 space-y-3.5">
              {project.developmentChallenges.map((challenge) => (
                <li
                  key={challenge}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Interface Demonstrations */}
        <section className="border-b border-[var(--border-hairline)] py-12">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              06 // INTERFACE DEMONSTRATION
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
              System Modules & Interface Breakdown
            </h2>
          </div>

          <div className="mt-6 rounded-[24px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8">
            <p className="font-mono-tech text-xs text-[var(--text-muted)]">
              {project.interfacePreview.caption}
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {project.interfacePreview.modules.map((mod) => (
                <div
                  key={mod.title}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                      {mod.tag}
                    </span>
                    <Layers className="h-4 w-4 text-[var(--text-muted)]" />
                  </div>
                  <div className="mt-8">
                    <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                      {mod.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {mod.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Next / Previous Project Navigation */}
        <nav
          aria-label="Adjacent projects"
          className="grid gap-4 pt-12 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 transition-colors hover:border-[var(--border-strong)]"
          >
            <span className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              Previous Project
            </span>
            <span className="mt-3 font-display text-xl font-semibold text-[var(--text-primary)]">
              {prevProject.title}
            </span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex flex-col items-end justify-between rounded-2xl border border-[#C8A45D]/30 bg-[#100E0C] p-6 text-right text-[#EDE6D8] transition-transform hover:-translate-y-0.5"
          >
            <span className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C8A45D]">
              Next Project
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-3 font-display text-xl font-semibold text-white">
              {nextProject.title}
            </span>
          </Link>
        </nav>
      </article>
    </main>
  );
}
