"use client";

import React, { useState } from "react";
import { ArrowUp, ArrowUpRight, Award, Check, Copy, Download, ExternalLink, Mail, X } from "lucide-react";
import {
  ACHIEVEMENTS,
  AchievementItem,
  FUTURE_PILLARS,
  SITE_META,
} from "@/data/portfolio";
import { ChapterHeader, MotionReveal } from "@/components/EditorialPrimitives";

export function LearningSection() {
  const [previewCert, setPreviewCert] = useState<AchievementItem | null>(null);

  return (
    <section
      id="learning"
      className="section-anchor border-t border-[#232B3A] bg-[#131822]/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          number="08"
          kicker="Achievements & Continuous Learning"
          title={
            <>
              Programs, open source &amp;{" "}
              <span className="font-serif-editorial font-normal italic text-[#DCD9F5]">
                steady practice
              </span>
              .
            </>
          }
          subtitle="Verified milestones and ongoing habits that keep fundamentals sharp."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => (
            <MotionReveal
              key={item.number}
              delay={idx * 0.05}
              className="h-full"
            >
              {item.certificateImagePath ? (
                <article
                  tabIndex={0}
                  onClick={() => setPreviewCert(item)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setPreviewCert(item);
                    }
                  }}
                  aria-label={`${item.title} — hover for details, click to enlarge certificate`}
                  className="group relative flex h-full min-h-[280px] cursor-pointer flex-col justify-between overflow-hidden border border-[#232B3A] bg-[#131822] transition-colors duration-300 hover:border-[#DCD9F5]/60 focus:outline-none focus-visible:border-[#DCD9F5]"
                >
                  {/* Full-bleed Certificate Background */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.certificateImagePath}
                    alt={`${item.title} certificate`}
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  {/* Translucent Black Hover Overlay (Text Hidden Until Hover/Focus) */}
                  <div className="relative z-10 flex h-full flex-col justify-between bg-[#07090D]/82 p-6 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100 group-focus-within:opacity-100">
                    <div>
                      <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
                        <span className="font-mono text-xs font-semibold text-[#F4F1EA]">
                          {item.number}
                        </span>
                        <span className="rounded-[2px] bg-[#A6B5A5]/25 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#A6B5A5] uppercase">
                          {item.category}
                        </span>
                      </div>

                      <h3 className="font-display mt-5 text-xl font-semibold text-[#F4F1EA]">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#F4F1EA]/85">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-2 border-t border-dashed border-white/20 pt-4 text-[11px] text-[#F4F1EA]/85">
                      <span className="flex items-center gap-2">
                        <Award className="h-3.5 w-3.5 shrink-0 text-[#A6B5A5]" />
                        <span>{item.assetPlaceholder}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#DCD9F5]">
                        <span>Enlarge</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              ) : (
                <article className="flex h-full flex-col justify-between border border-[#232B3A] bg-[#131822] p-6 transition-colors duration-200 hover:border-[#DCD9F5]/40">
                  <div>
                    <div className="flex items-center justify-between gap-3 border-b border-[#232B3A] pb-4">
                      <span className="font-mono text-xs font-semibold text-[#98A2B3]">
                        {item.number}
                      </span>
                      <span className="rounded-[2px] bg-[#A6B5A5]/20 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#A6B5A5] uppercase">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="font-display mt-5 text-xl font-semibold text-[#F4F1EA]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#98A2B3]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-dashed border-[#232B3A] pt-4">
                    {item.credentialUrl ? (
                      <a
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-2 border border-[#232B3A] bg-[#19202D] px-3.5 py-2 text-xs font-medium text-[#F4F1EA] transition-colors hover:border-[#DCD9F5] hover:bg-[#DCD9F5] hover:text-[#0C0F14]"
                      >
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        <span>
                          {item.credentialLabel ||
                            (item.credentialUrl.includes("linkedin.com") ||
                            item.credentialUrl.includes("lnkd.in")
                              ? "View LinkedIn Post"
                              : "View Link")}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    ) : (
                      <div className="flex items-center gap-2 text-[11px] text-[#98A2B3]">
                        <Award className="h-3.5 w-3.5 shrink-0 text-[#A6B5A5]" />
                        <span>{item.assetPlaceholder}</span>
                      </div>
                    )}
                  </div>
                </article>
              )}
            </MotionReveal>
          ))}
        </div>

        {/* Certificate Lightbox Modal */}
        {previewCert?.certificateImagePath && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={previewCert.title}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#07090D]/90 p-5 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl border border-[#232B3A] bg-[#131822] p-4 sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#232B3A] pb-3">
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-[#A6B5A5] uppercase">
                    {previewCert.category}
                  </p>
                  <h4 className="font-display text-lg font-semibold text-[#F4F1EA]">
                    {previewCert.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#232B3A] bg-[#0C0F14] text-[#F4F1EA] hover:border-[#DCD9F5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewCert.certificateImagePath}
                alt={`${previewCert.title} certificate`}
                className="max-h-[75vh] w-full object-contain bg-[#0C0F14]"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function BeyondSection() {
  return (
    <section
      id="future"
      className="section-anchor border-t border-[#232B3A] bg-[#0C0F14] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          number="09"
          kicker="Beyond the Current Version of Me"
          title={
            <>
              Still learning. Still building.{" "}
              <span className="font-serif-editorial font-normal italic text-[#DCD9F5]">
                Still becoming
              </span>
              .
            </>
          }
          subtitle="An honest look at where curiosity is pointing next—without exaggerated claims."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {FUTURE_PILLARS.map((pillar, idx) => (
            <MotionReveal key={pillar.index} delay={idx * 0.08}>
              <div className="h-full border-t-2 border-[#DCD9F5] bg-[#131822] p-6 sm:p-8">
                <span className="font-mono text-xs font-semibold text-[#98A2B3]">
                  {pillar.index}
                </span>
                <h3 className="font-display mt-3 text-xl font-semibold text-[#F4F1EA] sm:text-2xl">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-sm leading-[1.75] text-[#98A2B3] sm:text-base">
                  {pillar.description}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClosingSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <footer
      id="contact"
      className="section-anchor border-t border-[#232B3A] bg-[#07090D] pt-20 pb-12 text-[#F4F1EA] sm:pt-24 lg:pt-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-[#232B3A] pb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#A6B5A5] uppercase">
              10 / The Closing
            </p>
            <h2 className="font-display mt-4 text-3xl leading-[1.08] font-semibold tracking-[-0.025em] text-[#F4F1EA] sm:text-5xl">
              Every idea starts somewhere.{" "}
              <span className="font-serif-editorial font-normal italic text-[#DCD9F5]">
                Here&apos;s where mine continue.
              </span>
            </h2>
            <p className="mt-6 max-w-[54ch] text-sm leading-[1.75] text-[#98A2B3] sm:text-base">
              Thank you for reading through this story in progress. If you are
              hiring, collaborating on a product, or building thoughtful
              software, I would love to connect.
            </p>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-between border border-[#232B3A] bg-[#131822] px-4 py-3 text-sm font-medium text-[#F4F1EA] transition-colors hover:border-[#DCD9F5] hover:bg-[#19202D]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 text-[#DCD9F5]" />
              </a>

              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-between border border-[#232B3A] bg-[#131822] px-4 py-3 text-sm font-medium text-[#F4F1EA] transition-colors hover:border-[#DCD9F5] hover:bg-[#19202D]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 text-[#DCD9F5]" />
              </a>
            </div>

            <div className="flex items-center justify-between gap-2 border border-[#232B3A] bg-[#131822] px-4 py-3 text-sm text-[#F4F1EA]">
              <a
                href={`mailto:${SITE_META.email}`}
                className="flex min-w-0 flex-1 items-center gap-2.5 truncate transition-colors hover:text-[#DCD9F5]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#A6B5A5]" />
                <span className="truncate">{SITE_META.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 border border-[#232B3A] bg-[#19202D] px-2.5 py-1 text-[11px] font-medium text-[#98A2B3] transition-colors hover:border-[#DCD9F5] hover:text-[#F4F1EA]"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[#A6B5A5]" />
                    <span className="text-[#A6B5A5]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={SITE_META.resumePath}
              download="Vishakha_Agrawal_Resume.pdf"
              className="flex min-h-[48px] items-center justify-between border border-[#232B3A] bg-[#131822] px-4 py-3 text-sm font-medium text-[#F4F1EA] transition-colors hover:border-[#DCD9F5] hover:bg-[#19202D]"
            >
              <span className="flex items-center gap-2.5">
                <Download className="h-4 w-4 shrink-0 text-[#DCD9F5]" />
                <span>Download Resume (PDF)</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#DCD9F5]" />
            </a>
          </div>
        </div>

        {/* Bottom Utility Row */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-[#98A2B3] sm:flex-row sm:items-center">
          <p>
            © 2026 {SITE_META.name}. The Making of a Builder — A story in
            progress.
          </p>

          <a
            href="#top"
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold tracking-wider text-[#F4F1EA] uppercase transition-colors hover:text-[#DCD9F5]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
