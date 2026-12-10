"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, Minus, Plus } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import {
  BrowserFrame,
  ChapterHeader,
  EDITORIAL_EASE,
  MotionReveal,
} from "@/components/EditorialPrimitives";

function CaseStudyDrawer({ project }: { project: ProjectItem }) {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
      className="overflow-hidden"
    >
      <div className="mt-8 border-t border-[#232B3A] pt-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.1em] text-[#98A2B3] uppercase">
                01 / Problem &amp; Purpose
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#F4F1EA] sm:text-base">
                {project.purpose}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold tracking-[0.1em] text-[#98A2B3] uppercase">
                02 / My Contribution
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#98A2B3]">
                {project.contribution}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold tracking-[0.1em] text-[#98A2B3] uppercase">
                03 / Technical Challenges
              </p>
              <p className="mt-2 border-l-2 border-[#DCD9F5] pl-3 text-sm leading-relaxed text-[#98A2B3]">
                {project.challenges}
              </p>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5 lg:border-l lg:border-[#232B3A] lg:pl-8">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.1em] text-[#98A2B3] uppercase">
                04 / Implemented Features
              </p>
              <ul className="mt-3 space-y-2.5">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F4F1EA]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A6B5A5]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.architectureSteps && (
              <div className="border-t border-[#232B3A] pt-5">
                <p className="text-[11px] font-semibold tracking-[0.1em] text-[#98A2B3] uppercase">
                  05 / System Snapshot
                </p>
                <div className="mt-3 space-y-2">
                  {project.architectureSteps.map((step, i) => (
                    <div
                      key={step.label}
                      className="flex items-center justify-between gap-3 border border-[#232B3A] bg-[#0C0F14] px-3 py-2 text-xs"
                    >
                      <span className="font-semibold text-[#DCD9F5]">
                        0{i + 1}. {step.label}
                      </span>
                      <span className="text-right text-[#98A2B3]">
                        {step.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function SelectedWorkSection() {
  const [expandedId, setExpandedId] = useState<string | null>("bigmarket");

  const toggleProject = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="work"
      className="section-anchor border-t border-[#232B3A] bg-[#0C0F14] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          number="05"
          kicker="Selected Work / Things I've Built"
          title={
            <>
              Real applications,{" "}
              <span className="font-serif-editorial font-normal italic text-[#DCD9F5]">
                from code to live URL
              </span>
              .
            </>
          }
          subtitle="Every build is presented in full editorial format—with browser preview frames, tech stack, repository proof, and expandable case-study context."
        />

        {/* Uniform Full-Width Showcase Spreads for All 6 Projects */}
        <div className="space-y-16 lg:space-y-24">
          {PROJECTS.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            const flipLayout = idx % 2 === 1;

            return (
              <MotionReveal key={project.id} delay={0.05}>
                <article className="border border-[#232B3A] bg-[#131822] p-5 sm:p-8 lg:p-10">
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                    {/* Browser Mockup / Real Screenshot Column */}
                    <div
                      className={`lg:col-span-7 ${
                        flipLayout ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <BrowserFrame
                        title={project.title}
                        liveUrl={project.liveUrl}
                        repoUrl={project.repoUrl}
                        screenshotPath={project.screenshotPath}
                        placeholderLabel={project.screenshotPlaceholderLabel}
                        status={project.status}
                        stack={project.stack}
                      />
                    </div>

                    {/* Editorial Spec Column */}
                    <div
                      className={`lg:col-span-5 ${
                        flipLayout ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold tracking-[0.12em] text-[#98A2B3] uppercase">
                          PROJECT {project.number}
                        </span>
                        <span
                          className={`rounded-[2px] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${
                            project.status === "Live"
                              ? "bg-[#A6B5A5]/20 text-[#A6B5A5]"
                              : project.status === "In Development"
                              ? "bg-[#DCD9F5] text-[#0C0F14]"
                              : "bg-[#19202D] text-[#98A2B3]"
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-3xl font-semibold tracking-[-0.02em] text-[#F4F1EA] sm:text-4xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-[1.7] text-[#98A2B3] sm:text-base">
                        {project.oneLiner}
                      </p>

                      {/* Structured Metadata */}
                      <dl className="mt-6 space-y-3 border-y border-[#232B3A] py-4 text-xs">
                        <div className="flex justify-between gap-4">
                          <dt className="font-semibold tracking-wider text-[#98A2B3] uppercase">
                            Role
                          </dt>
                          <dd className="text-right font-medium text-[#F4F1EA]">
                            {project.role}
                          </dd>
                        </div>
                        <div className="flex items-start justify-between gap-4">
                          <dt className="font-semibold tracking-wider text-[#98A2B3] uppercase">
                            Stack
                          </dt>
                          <dd className="text-right font-medium text-[#F4F1EA]">
                            {project.stack.join(" · ")}
                          </dd>
                        </div>
                      </dl>

                      {/* Action Row */}
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => toggleProject(project.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex min-h-[44px] items-center gap-2 bg-[#DCD9F5] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#0C0F14] uppercase transition-colors hover:bg-[#F4F1EA]"
                        >
                          <span>
                            {isExpanded ? "Close Case Study" : "Read Case Study"}
                          </span>
                          {isExpanded ? (
                            <Minus className="h-3.5 w-3.5" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" />
                          )}
                        </button>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#232B3A] bg-[#19202D] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#F4F1EA] uppercase transition-colors hover:border-[#DCD9F5]"
                          >
                            <span>Live Site</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}

                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#232B3A] bg-[#0C0F14] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#98A2B3] uppercase transition-colors hover:border-[#DCD9F5] hover:text-[#F4F1EA]"
                          >
                            <Code2 className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Expandable Case Study */}
                  <AnimatePresence initial={false}>
                    {isExpanded && <CaseStudyDrawer project={project} />}
                  </AnimatePresence>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
