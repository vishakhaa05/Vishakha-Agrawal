"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { CHAPTERS } from "@/data/portfolio";

const NAV_LINKS = CHAPTERS.filter((c) => c.navLabel);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState("01 / THE OPENING");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = CHAPTERS.map((ch) => {
        const el = document.getElementById(ch.id);
        if (!el) return { ch, top: Infinity };
        return { ch, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) {
        setActiveChapter(
          `${offsets[0].ch.number} / ${offsets[0].ch.label.toUpperCase()}`
        );
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-[#232B3A] bg-[#0C0F14]/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#top"
            className="group flex items-baseline gap-2.5 focus:outline-none"
          >
            <span className="font-display text-base font-semibold tracking-tight text-[#F4F1EA] sm:text-lg">
              Vishakha Agrawal
            </span>
            <span className="hidden text-[11px] font-medium tracking-[0.08em] text-[#98A2B3] uppercase sm:inline">
              / Builder&apos;s Monograph
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group relative py-1 text-sm font-medium text-[#98A2B3] transition-colors hover:text-[#F4F1EA]"
              >
                <span>{item.navLabel}</span>
                <span className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] origin-left scale-x-0 bg-[#DCD9F5] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#232B3A] bg-[#131822] text-[#F4F1EA] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Hair-thin reading progress indicator */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] origin-left bg-[#DCD9F5]"
          aria-hidden="true"
        />
      </header>

      {/* Subtle Desktop Chapter Indicator Pill */}
      <div
        className="pointer-events-none fixed right-6 bottom-6 z-40 hidden items-center gap-2 border border-[#232B3A] bg-[#131822]/95 px-3 py-1.5 text-[11px] font-semibold tracking-[0.1em] text-[#F4F1EA] backdrop-blur-sm lg:inline-flex"
        aria-live="polite"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#A6B5A5]" />
        <span>{activeChapter}</span>
      </div>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0C0F14] px-6 pt-24 pb-10 md:hidden"
          >
            <div className="space-y-1 border-t border-[#232B3A] pt-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between border-b border-[#232B3A] py-4 text-[#F4F1EA]"
                >
                  <span className="font-display text-2xl font-semibold">
                    {item.navLabel}
                  </span>
                  <span className="text-xs font-semibold tracking-[0.1em] text-[#98A2B3]">
                    {item.number}
                  </span>
                </a>
              ))}
            </div>

            <div className="space-y-2 text-xs text-[#98A2B3]">
              <p className="font-serif-editorial text-base italic text-[#DCD9F5]">
                &ldquo;Curiosity became code. Code became creation.&rdquo;
              </p>
              <p>Vishakha Agrawal — Full Stack Developer</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
