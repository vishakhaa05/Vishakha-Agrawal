"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { EXPERIENCES, JOURNEY_MILESTONES } from "@/data/portfolio";
import { ChapterHeader, MotionReveal } from "@/components/EditorialPrimitives";

export function JourneySection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="journey"
      className="section-anchor border-t border-[#232B3A] bg-[#0C0F14] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          number="03"
          kicker="The Journey"
          title={
            <>
              How curiosity turned into{" "}
              <span className="font-serif-editorial font-normal italic text-[#DCD9F5]">
                engineering craft
              </span>
              .
            </>
          }
          subtitle="Each stage built directly on the last—from Computer Science & Cyber Security foundations to real-world product delivery."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Editorial Summary */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#98A2B3] uppercase">
                Progression Map
              </p>
              <p className="font-serif-editorial mt-3 text-2xl leading-snug italic text-[#F4F1EA]">
                &ldquo;Not a straight line of titles—a sequence of problems
                solved and foundations deepened.&rdquo;
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#98A2B3]">
                Verified milestones appear with confirmed details; unconfirmed
                academic dates are intentionally held as placeholders until
                supplied by Vishakha.
              </p>
            </div>
          </div>

          {/* Right Vertical Progressive Timeline */}
          <div ref={timelineRef} className="relative pl-8 sm:pl-12 lg:col-span-8">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2.5 w-[1.5px] bg-[#232B3A] sm:left-4"
            />
            <motion.div
              aria-hidden="true"
              style={prefersReduced ? {} : { scaleY: lineScaleY }}
              className="absolute top-2 bottom-2 left-2.5 w-[1.5px] origin-top bg-[#DCD9F5] sm:left-4"
            />

            <div className="space-y-10">
              {JOURNEY_MILESTONES.map((milestone, idx) => (
                <MotionReveal key={milestone.number} delay={idx * 0.06}>
                  <div className="relative border-b border-[#232B3A] pb-9 last:border-b-0">
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-[27px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#DCD9F5] bg-[#0C0F14] sm:-left-[39px]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#A6B5A5]" />
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold tracking-[0.1em] text-[#98A2B3]">
                          {milestone.number}
                        </span>
                        <span className="rounded-[2px] border border-[#232B3A] bg-[#19202D] px-2.5 py-0.5 text-[11px] font-medium text-[#DCD9F5]">
                          {milestone.tag}
                        </span>
                      </div>
                      <span
                        className={`text-xs ${
                          milestone.isTimeframePlaceholder
                            ? "font-mono text-[#98A2B3]"
                            : "font-medium text-[#A6B5A5]"
                        }`}
                      >
                        {milestone.timeframe}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-xl font-semibold text-[#F4F1EA] sm:text-2xl">
                      {milestone.title}
                    </h3>
                    <p className="mt-2.5 max-w-[62ch] text-sm leading-[1.7] text-[#98A2B3] sm:text-base">
                      {milestone.summary}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="section-anchor border-t border-[#232B3A] bg-[#131822]/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          number="04"
          kicker="Professional Experience"
          title={
            <>
              Practical exposure in{" "}
              <span className="font-serif-editorial font-normal italic text-[#DCD9F5]">
                real environments
              </span>
              .
            </>
          }
          subtitle="Two experience chapters presenting confirmed roles honestly, with clearly marked slots for verified project specifics."
        />

        <div className="space-y-10">
          {EXPERIENCES.map((exp, idx) => (
            <MotionReveal key={exp.id} delay={idx * 0.08}>
              <article className="border border-[#232B3A] bg-[#131822] p-6 sm:p-10">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#232B3A] pb-6">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.12em] text-[#98A2B3] uppercase">
                      {exp.chapterCode}
                    </p>
                    <h3 className="font-display mt-2 text-2xl font-semibold text-[#F4F1EA] sm:text-3xl">
                      {exp.organization}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[#DCD9F5]">
                      {exp.role}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <span className="inline-flex items-center gap-2 border border-[#232B3A] bg-[#19202D] px-3 py-1 text-xs font-medium text-[#F4F1EA]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#A6B5A5]" />
                      {exp.duration}
                    </span>
                    {exp.hasPlaceholders && (
                      <span className="text-[11px] text-[#98A2B3]">
                        Details awaiting Vishakha&apos;s verified notes
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <p className="text-[11px] font-semibold tracking-[0.1em] text-[#98A2B3] uppercase">
                      Context
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#F4F1EA]">
                      {exp.context}
                    </p>

                    <p className="mt-6 text-[11px] font-semibold tracking-[0.1em] text-[#98A2B3] uppercase">
                      Technologies Used
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-dashed border-[#232B3A] bg-[#0C0F14] px-2.5 py-1 text-xs text-[#98A2B3]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6 md:col-span-8 md:border-l md:border-[#232B3A] md:pl-8">
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.1em] text-[#98A2B3] uppercase">
                        Responsibilities &amp; Work Scope
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {exp.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[#98A2B3]"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#A6B5A5]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-[#232B3A] pt-5">
                      <p className="text-[11px] font-semibold tracking-[0.1em] text-[#98A2B3] uppercase">
                        Challenges &amp; Learning Outcomes
                      </p>
                      <ul className="mt-3 space-y-2">
                        {exp.outcomes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[#98A2B3]"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#DCD9F5]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
