"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PERSON_CHAPTERS, SITE_IMAGES, SITE_META } from "@/data/portfolio";
import {
  ChapterHeader,
  EDITORIAL_EASE,
  EditorialImageSlot,
  MotionReveal,
} from "@/components/EditorialPrimitives";

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const reveal = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EDITORIAL_EASE },
        };

  return (
    <section
      id="top"
      className="section-anchor relative pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Top Meta Bar */}
        <motion.div
          {...reveal(0)}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#232B3A] pb-5"
        >
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.12em] text-[#98A2B3] uppercase">
            <span className="border border-[#232B3A] bg-[#131822] px-2 py-0.5 text-[#F4F1EA]">
              01
            </span>
            <span>{SITE_META.conceptTitle}</span>
          </div>

          <div className="inline-flex items-center gap-2 border border-[#232B3A] bg-[#131822] px-3 py-1 text-xs font-medium text-[#F4F1EA]">
            <span className="h-2 w-2 rounded-full bg-[#A6B5A5]" />
            <span>{SITE_META.statusBadge}</span>
          </div>
        </motion.div>

        {/* Main Asymmetric 12-Col Editorial Split */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <motion.p
              {...reveal(0.06)}
              className="mb-4 text-xs font-semibold tracking-[0.14em] text-[#98A2B3] uppercase"
            >
              {SITE_META.name} — {SITE_META.role}
            </motion.p>

            <motion.h1
              {...reveal(0.12)}
              className="font-display text-[2.5rem] leading-[1.03] font-semibold tracking-[-0.03em] text-[#F4F1EA] sm:text-6xl lg:text-[4.5rem]"
            >
              Curiosity became{" "}
              <span className="font-serif-editorial relative inline-block font-normal italic text-[#DCD9F5]">
                <span className="relative z-10">code</span>
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-1 left-0 h-[2px] bg-[#DCD9F5]/55"
                />
              </span>
              .
              <br />
              Code became{" "}
              <span className="font-serif-editorial relative inline-block font-normal italic text-[#A6B5A5]">
                <span className="relative z-10">creation</span>
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-1 left-0 h-[2px] bg-[#A6B5A5]/55"
                />
              </span>
              .
            </motion.h1>

            <motion.p
              {...reveal(0.2)}
              className="mt-7 max-w-[58ch] text-base leading-[1.7] text-[#98A2B3] sm:text-lg"
            >
              Building ideas into digital experiences. I&apos;m{" "}
              <strong className="font-semibold text-[#F4F1EA]">
                {SITE_META.name}
              </strong>
              , a Full Stack Developer shaped by Computer Science &amp; Cyber
              Security foundations, hands-on MERN builds, and a continuous habit
              of turning questions into working products.
            </motion.p>

            {/* Primary Actions & Social Proof Links */}
            <motion.div
              {...reveal(0.28)}
              className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6"
            >
              <a
                href="#work"
                className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#DCD9F5] px-6 py-3 text-sm font-semibold text-[#0C0F14] transition-colors duration-200 hover:bg-[#F4F1EA]"
              >
                <span>Explore Selected Work</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href="#about"
                className="inline-flex min-h-[46px] items-center border border-[#232B3A] bg-[#131822] px-5 py-3 text-sm font-medium text-[#F4F1EA] transition-colors hover:border-[#DCD9F5]"
              >
                Read the Story
              </a>

              <div className="flex items-center gap-5 pl-1 text-sm font-medium text-[#F4F1EA]">
                <a
                  href={SITE_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline decoration-[#232B3A] underline-offset-4 transition-colors hover:text-[#DCD9F5] hover:decoration-[#DCD9F5]"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE_META.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline decoration-[#232B3A] underline-offset-4 transition-colors hover:text-[#DCD9F5] hover:decoration-[#DCD9F5]"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE_META.resumePath}
                  download="Vishakha_Agrawal_Resume.pdf"
                  className="inline-flex items-center gap-1 underline decoration-[#A6B5A5]/60 underline-offset-4 transition-colors hover:text-[#A6B5A5] hover:decoration-[#A6B5A5]"
                >
                  Resume <ArrowDown className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>

            {/* Editorial Footnote */}
            <motion.div
              {...reveal(0.35)}
              className="mt-12 grid grid-cols-2 gap-6 border-t border-[#232B3A] pt-6 sm:grid-cols-3"
            >
              <div>
                <p className="text-[11px] font-semibold tracking-[0.1em] text-[#98A2B3] uppercase">
                  Focus
                </p>
                <p className="mt-1 text-sm font-medium text-[#F4F1EA]">
                  MERN, Next.js &amp; AI Apps
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.1em] text-[#98A2B3] uppercase">
                  Academic Track
                </p>
                <p className="mt-1 text-sm font-medium text-[#F4F1EA]">
                  B.Tech CSE (Cyber Security)
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[11px] font-semibold tracking-[0.1em] text-[#98A2B3] uppercase">
                  Edition Note
                </p>
                <p className="font-serif-editorial mt-1 text-base italic text-[#DCD9F5]">
                  {SITE_META.subStatement}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Portrait Column (Compact Frame) */}
          <motion.div
            {...reveal(0.22)}
            className="mx-auto w-full max-w-[300px] sm:max-w-[330px] lg:col-span-5 lg:ml-auto lg:mr-0"
          >
            <EditorialImageSlot
              src={SITE_IMAGES.portrait}
              alt="Vishakha Agrawal portrait"
              placeholderTitle="Vishakha Agrawal — Portrait"
              placeholderHint="Save your portrait photo at public/images/vishakha.jpg or change SITE_IMAGES.portrait in src/data/portfolio.ts."
              aspectClass="aspect-square"
              caption="Vishakha Agrawal — Full Stack Developer"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function PersonSection() {
  return (
    <section
      id="about"
      className="section-anchor border-t border-[#232B3A] bg-[#131822]/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          number="02"
          kicker="The Person Behind the Code"
          title={
            <>
              Before the code, there was{" "}
              <span className="font-serif-editorial font-normal italic text-[#DCD9F5]">
                curiosity
              </span>
              .
            </>
          }
          subtitle="Understanding the mindset, questions, and creative interests behind the software."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Narrative Chapters */}
          <div className="space-y-8 lg:col-span-7">
            {PERSON_CHAPTERS.map((chapter, idx) => (
              <MotionReveal key={chapter.code} delay={idx * 0.08}>
                <article className="border-b border-[#232B3A] pb-8 last:border-b-0">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold tracking-[0.12em] text-[#98A2B3] uppercase">
                      {chapter.code}
                    </span>
                    <span className="font-serif-editorial rounded-[2px] border border-[#232B3A] bg-[#19202D] px-2.5 py-0.5 text-sm italic text-[#DCD9F5]">
                      {chapter.annotation}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#F4F1EA] sm:text-2xl">
                    {chapter.promptTitle}
                  </h3>
                  <p className="mt-3 max-w-[64ch] border-l-2 border-[#A6B5A5] pl-4 text-sm leading-[1.75] text-[#98A2B3] sm:text-base">
                    {chapter.body}
                  </p>
                </article>
              </MotionReveal>
            ))}
          </div>

          {/* Personal & Workspace Visual Collage */}
          <div className="space-y-8 lg:col-span-5">
            <MotionReveal delay={0.12}>
              <EditorialImageSlot
                src={SITE_IMAGES.workspace}
                alt="Vishakha workspace environment"
                placeholderTitle="Personal Workspace & Desk Setup"
                placeholderHint="Save your desk/workspace photo at public/images/workspace.jpg or update SITE_IMAGES.workspace in src/data/portfolio.ts."
                aspectClass="aspect-[3/2]"
                caption="Where ideas get sketched, debugged, and shipped."
              />
            </MotionReveal>

            <MotionReveal delay={0.2}>
              <EditorialImageSlot
                src={SITE_IMAGES.inspiration}
                alt="Personal inspiration or notebook"
                placeholderTitle="Personal Inspiration / Notebook"
                placeholderHint="Save an optional inspiration photo at public/images/inspiration.jpg or update SITE_IMAGES.inspiration in src/data/portfolio.ts."
                aspectClass="aspect-[16/10]"
                caption="Curiosity outside the terminal."
              />
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
