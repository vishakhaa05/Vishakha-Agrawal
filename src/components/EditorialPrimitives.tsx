"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Camera, Globe, Layers } from "lucide-react";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface MotionRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function MotionReveal({
  children,
  delay = 0,
  className = "",
  yOffset = 20,
}: MotionRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ChapterHeaderProps {
  number: string;
  kicker: string;
  title: React.ReactNode;
  subtitle?: string;
}

export function ChapterHeader({
  number,
  kicker,
  title,
  subtitle,
}: ChapterHeaderProps) {
  return (
    <div className="mb-12 border-b border-[#232B3A] pb-8 md:mb-16 md:pb-10">
      <div className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.12em] text-[#98A2B3] uppercase">
        <span className="inline-flex h-6 items-center border border-[#232B3A] bg-[#131822] px-2 text-[#F4F1EA]">
          {number}
        </span>
        <span className="h-[1px] w-6 bg-[#A6B5A5]" aria-hidden="true" />
        <span>{kicker}</span>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <h2 className="font-display text-3xl leading-[1.06] font-semibold tracking-[-0.025em] text-[#F4F1EA] sm:text-4xl lg:col-span-8 lg:text-[3.25rem]">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm leading-relaxed text-[#98A2B3] sm:text-base lg:col-span-4 lg:pb-1">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

interface EditorialImageSlotProps {
  src?: string;
  alt: string;
  placeholderTitle: string;
  placeholderHint: string;
  aspectClass?: string;
  caption?: string;
  priority?: boolean;
  isCutout?: boolean;
}

export function EditorialImageSlot({
  src,
  alt,
  placeholderTitle,
  placeholderHint,
  aspectClass = "aspect-[4/5]",
  caption,
  priority = false,
  isCutout = false,
}: EditorialImageSlotProps) {
  const prefersReduced = useReducedMotion();
  const imgRef = useRef<HTMLImageElement>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setImgError(true);
    }
  }, [src]);

  const showImage = Boolean(src) && !imgError;

  return (
    <figure className="group">
      <motion.div
        initial={
          prefersReduced || priority
            ? false
            : { opacity: 0, clipPath: "inset(6% 0% 0% 0%)" }
        }
        animate={priority ? { opacity: 1 } : undefined}
        whileInView={
          priority ? undefined : { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }
        }
        viewport={priority ? undefined : { once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className={`relative overflow-hidden border border-[#232B3A] ${
          isCutout
            ? "bg-gradient-to-b from-[#1A2130] via-[#131822] to-[#0C0F14]"
            : "bg-[#131822]"
        } ${aspectClass}`}
      >
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={imgRef}
            key={src}
            src={src}
            alt={alt}
            onError={() => setImgError(true)}
            className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.02] ${
              isCutout
                ? "object-contain object-bottom pt-4"
                : "object-cover object-top"
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#131822] via-[#0C0F14] to-[#19202D] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-dashed border-[#232B3A] pb-4">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.1em] text-[#98A2B3] uppercase">
                <Camera className="h-3.5 w-3.5 text-[#A6B5A5]" />
                Portrait / Photo Slot
              </span>
              <span className="h-2 w-2 rounded-full bg-[#DCD9F5]" />
            </div>

            <div className="my-auto flex flex-col items-start py-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center border border-[#232B3A] bg-[#19202D] text-[#F4F1EA]">
                <span className="font-serif-editorial text-xl italic">V.A.</span>
              </div>
              <p className="font-display text-base font-medium text-[#F4F1EA] sm:text-lg">
                {placeholderTitle}
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#98A2B3]">
                {placeholderHint}
              </p>
              {src && (
                <code className="mt-4 inline-block border border-[#232B3A] bg-[#0C0F14] px-2.5 py-1 font-mono text-[11px] text-[#DCD9F5]">
                  public{src}
                </code>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-dashed border-[#232B3A] pt-3 text-[11px] text-[#98A2B3]">
              <span>Configured in src/data/portfolio.ts</span>
              <span className="font-mono text-[10px]">[ADD FILE]</span>
            </div>
          </div>
        )}
      </motion.div>

      {caption && (
        <figcaption className="mt-3 flex items-center justify-between gap-3 text-xs text-[#98A2B3]">
          <span className="font-serif-editorial text-sm italic text-[#F4F1EA]/80">
            {caption}
          </span>
        </figcaption>
      )}
    </figure>
  );
}

interface BrowserFrameProps {
  title: string;
  liveUrl?: string;
  repoUrl?: string;
  screenshotPath?: string;
  placeholderLabel: string;
  status: "Live" | "In Development" | "Repository";
  stack: string[];
}

export function BrowserFrame({
  title,
  liveUrl,
  repoUrl,
  screenshotPath,
  placeholderLabel,
  status,
  stack,
}: BrowserFrameProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setImgError(true);
    }
  }, [screenshotPath]);

  const showScreenshot = Boolean(screenshotPath) && !imgError;

  const displayUrl = liveUrl
    ? liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : repoUrl
    ? repoUrl.replace(/^https?:\/\//, "")
    : title;

  return (
    <div className="group overflow-hidden rounded-[8px] border border-[#232B3A] bg-[#131822] transition-colors duration-300 hover:border-[#DCD9F5]/40">
      {/* Minimal editorial dark browser chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-[#232B3A] bg-[#0C0F14] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full border border-[#232B3A] bg-[#19202D]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[#232B3A] bg-[#19202D]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#A6B5A5]/70" />
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-center">
          <div className="flex max-w-full items-center gap-1.5 truncate rounded-[4px] border border-[#232B3A] bg-[#131822] px-3 py-1 text-[11px] text-[#98A2B3]">
            <Globe className="h-3 w-3 shrink-0 text-[#A6B5A5]" />
            <span className="truncate">{displayUrl}</span>
          </div>
        </div>

        <span
          className={`shrink-0 rounded-[2px] px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase ${
            status === "Live"
              ? "bg-[#A6B5A5]/20 text-[#A6B5A5]"
              : status === "In Development"
              ? "bg-[#DCD9F5] text-[#0C0F14]"
              : "bg-[#19202D] text-[#98A2B3]"
          }`}
        >
          {status}
        </span>
      </div>

      {/* Viewport surface */}
      <div
        className={`relative w-full overflow-hidden bg-[#0C0F14] ${
          showScreenshot ? "" : "aspect-[16/10]"
        }`}
      >
        {showScreenshot ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={imgRef}
            key={screenshotPath}
            src={screenshotPath}
            alt={`${title} application screenshot`}
            onError={() => setImgError(true)}
            className="block h-auto max-h-[480px] w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.01]"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#131822] via-[#0C0F14] to-[#19202D] p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.1em] text-[#98A2B3] uppercase">
                  Application Preview Frame
                </p>
                <h4 className="font-display mt-1 text-xl font-semibold text-[#F4F1EA] sm:text-2xl">
                  {title}
                </h4>
              </div>
              <Layers className="h-5 w-5 shrink-0 text-[#A6B5A5]" />
            </div>

            <div className="my-auto rounded-[4px] border border-dashed border-[#232B3A] bg-[#131822]/90 p-5">
              <p className="text-xs font-medium text-[#F4F1EA]">
                [Screenshot Slot — Drop Image File into Repository]
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#98A2B3]">
                {placeholderLabel}
              </p>
              {screenshotPath && (
                <code className="mt-3 inline-block border border-[#232B3A] bg-[#0C0F14] px-2.5 py-1 font-mono text-[11px] text-[#DCD9F5]">
                  public{screenshotPath}
                </code>
              )}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#232B3A] bg-[#19202D] px-2 py-0.5 text-[11px] text-[#F4F1EA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
              {liveUrl ? (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#F4F1EA] underline decoration-[#A6B5A5] underline-offset-4 transition-colors hover:text-[#DCD9F5]"
                >
                  Open Live Deployment
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="text-[#98A2B3]">Active build in repository</span>
              )}
              {repoUrl && (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#98A2B3] transition-colors hover:text-[#F4F1EA]"
                >
                  Inspect Source
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
