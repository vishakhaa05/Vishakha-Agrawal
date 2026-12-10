"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { PROCESS_STAGES, TOOLKIT_CATEGORIES } from "@/data/portfolio";
import {
  ChapterHeader,
  EDITORIAL_EASE,
  MotionReveal,
} from "@/components/EditorialPrimitives";

export function ProcessSection() {
  const [activeStage, setActiveStage] = useState(0);
  const current = PROCESS_STAGES[activeStage];

  return (
    <section
      id="process"
      className="section-anchor border-t border-[#232B3A] bg-[#131822]/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          number="06"
          kicker="How I Think and Build"
          title={
            <>
              From an idea to{" "}
              <span className="font-serif-editorial font-normal italic text-[#DCD9F5]">
                something that works
              </span>
              .
            </>
          }
          subtitle="A guiding four-stage engineering philosophy for translating unclear requirements into dependable software."
        />

        {/* Interactive 4-Stage Horizontal Rail */}
        <MotionReveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STAGES.map((stage, idx) => {
              const isSelected = activeStage === idx;
              return (
                <button
                  key={stage.number}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  aria-pressed={isSelected}
                  className={`relative flex flex-col justify-between border p-6 text-left transition-colors duration-200 ${
                    isSelected
                      ? "border-[#DCD9F5] bg-[#19202D]"
                      : "border-[#232B3A] bg-[#131822] hover:border-[#98A2B3]/40 hover:bg-[#19202D]/60"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="active-process-bar"
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="absolute top-0 right-0 left-0 h-[3px] bg-[#DCD9F5]"
                    />
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#98A2B3]">
                      STAGE {stage.number}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isSelected ? "bg-[#A6B5A5]" : "bg-[#232B3A]"
                      }`}
                    />
                  </div>

                  <div className="mt-6">
                    <h3 className="font-display text-2xl font-semibold text-[#F4F1EA]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#98A2B3]">
                      {stage.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail Panel */}
          <div className="mt-6 border border-[#232B3A] bg-[#131822] p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <span className="inline-block rounded-[2px] bg-[#DCD9F5] px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-[#0C0F14] uppercase">
                  Stage {current.number} — {current.title}
                </span>
                <p className="mt-4 text-base leading-[1.7] text-[#F4F1EA] sm:text-lg">
                  {current.summary}
                </p>
              </div>

              <div className="lg:col-span-6 lg:border-l lg:border-[#232B3A] lg:pl-8">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#98A2B3] uppercase">
                  What happens in this stage
                </p>
                <ul className="mt-4 space-y-3">
                  {current.focusPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-[#F4F1EA]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A6B5A5]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

export function ToolkitSection() {
  return (
    <section
      id="toolkit"
      className="section-anchor border-t border-[#232B3A] bg-[#0C0F14] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          number="07"
          kicker="Technology & Toolkit"
          title={
            <>
              Tools used to{" "}
              <span className="font-serif-editorial font-normal italic text-[#DCD9F5]">
                build and ship
              </span>
              .
            </>
          }
          subtitle="An honest inventory of technologies used or explored in real projects—without arbitrary percentage bars."
        />

        <div className="divide-y divide-[#232B3A] border-y border-[#232B3A]">
          {TOOLKIT_CATEGORIES.map((group, idx) => (
            <MotionReveal key={group.category} delay={idx * 0.04}>
              <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:items-center md:py-7">
                <div className="md:col-span-4">
                  <h3 className="text-xs font-semibold tracking-[0.12em] text-[#98A2B3] uppercase">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5 md:col-span-8">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center border border-[#232B3A] bg-[#131822] px-3.5 py-2 text-sm font-medium text-[#F4F1EA] transition-colors duration-200 hover:border-[#DCD9F5]/60 hover:bg-[#19202D]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
