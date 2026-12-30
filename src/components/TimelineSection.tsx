import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TIMELINE_CHAPTERS } from '../data/storyContent';

const EASE_CINEMATIC: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function TimelineSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TIMELINE_CHAPTERS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TIMELINE_CHAPTERS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TIMELINE_CHAPTERS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="moments"
      aria-labelledby="moments-heading"
      className="relative z-10 w-full scroll-mt-20 px-6 py-28 sm:px-10 md:py-36"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs tracking-[0.26em] text-[#CBB8B2]">Chapter III</p>
          <h2
            id="moments-heading"
            className="mt-5 font-serif serif-lining text-[clamp(2.15rem,5vw,3.5rem)] font-normal leading-[1.15] text-[#FAF3EB]"
          >
            2026, through my favorite little moments.
          </h2>
        </motion.div>

        {/* Horizontal interactive timeline rail */}
        <div
          role="tablist"
          aria-label="Moments of 2026"
          className="relative mt-16 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
        >
          {TIMELINE_CHAPTERS.map((chapter, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={chapter.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`timeline-panel-${chapter.id}`}
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex min-h-[48px] flex-col items-start rounded-xl px-4 py-3.5 text-left transition-all duration-300 sm:items-center sm:text-center cursor-pointer ${
                  isActive
                    ? 'bg-[#280E19]/80 text-[#FAF3EB] ring-1 ring-[#E3C088]/48'
                    : 'bg-[#12090F]/55 text-[#CBB8B2] ring-1 ring-[#E3C088]/10 hover:bg-[#1E0C15]/70 hover:text-[#FAF3EB]'
                }`}
              >
                <span
                  className={`font-serif serif-lining text-xs tracking-[0.2em] transition-colors ${
                    isActive ? 'text-[#E3C088]' : 'text-[#CBB8B2]/75'
                  }`}
                >
                  {chapter.index}
                </span>
                <span className="mt-1.5 text-sm font-medium whitespace-nowrap">
                  {chapter.dateLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected moment showcase panel */}
        <div className="glass-veil relative mt-8 overflow-hidden rounded-2xl p-8 sm:p-12 md:p-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              id={`timeline-panel-${current.id}`}
              role="tabpanel"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: EASE_CINEMATIC }}
              className="flex flex-col justify-between gap-10 md:flex-row md:items-end"
            >
              <div className="max-w-2xl">
                <p className="text-xs tracking-[0.2em] text-[#E3C088]/85">
                  {current.dateLabel}
                  <span aria-hidden="true" className="mx-2 text-[#E3C088]/40">
                    ·
                  </span>
                  {current.note}
                </p>

                <h3 className="mt-4 font-serif text-[clamp(1.8rem,3.6vw,2.75rem)] font-normal leading-[1.18] text-[#FAF3EB]">
                  {current.title}
                </h3>

                {current.paragraphs && current.paragraphs.length > 0 ? (
                  <div className="mt-6 space-y-4">
                    {current.paragraphs.map((paragraph, pIdx) => {
                      const isClosing = pIdx === current.paragraphs!.length - 1;
                      return (
                        <motion.p
                          key={`${current.id}-p-${pIdx}`}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.15 }}
                          transition={{
                            duration: 0.72,
                            delay: Math.min(pIdx * 0.12, 0.55),
                            ease: EASE_CINEMATIC,
                          }}
                          className={
                            isClosing
                              ? 'pt-2 font-serif text-lg italic leading-[1.7] text-[#F2D9AD] sm:text-xl'
                              : 'text-[15px] leading-[1.85] text-[#D7C4BD] sm:text-base'
                          }
                        >
                          {paragraph}
                        </motion.p>
                      );
                    })}
                  </div>
                ) : (
                  <p className="mt-6 text-[15px] leading-[1.85] text-[#D7C4BD] sm:text-base">
                    {current.body}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 flex-col items-start justify-between gap-8 self-start md:items-end md:self-stretch">
                {current.visualMotif === 'study-note' ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12, rotate: -2 }}
                    animate={{ opacity: 1, y: 0, rotate: -1.5 }}
                    transition={{ duration: 0.85, delay: 0.25, ease: EASE_CINEMATIC }}
                    aria-hidden="true"
                    className="relative w-48 overflow-hidden rounded-lg border border-[#E3C088]/28 bg-gradient-to-br from-[#2A131F]/80 via-[#180B12]/88 to-[#12070D]/92 p-4 shadow-[0_0_32px_rgba(227,192,136,0.12)] backdrop-blur-sm md:mt-10"
                  >
                    {/* Subtle folded top-right paper corner */}
                    <div className="absolute top-0 right-0 h-5 w-5 border-b border-l border-[#E3C088]/25 bg-[#E3C088]/8" />

                    {/* Delicate ruled note lines */}
                    <div className="space-y-2.5 pt-1">
                      <p className="font-serif text-[13px] italic tracking-[0.02em] text-[#F2D9AD]/90">
                        Bac 2026
                      </p>
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.7, delay: 0.45, ease: EASE_CINEMATIC }}
                        className="h-px w-full origin-left bg-[#E3C088]/30"
                      />
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.75, delay: 0.6, ease: EASE_CINEMATIC }}
                        className="h-px w-5/6 origin-left bg-[#E5A9B4]/28"
                      />
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.75, delay: 0.75, ease: EASE_CINEMATIC }}
                        className="h-px w-4/6 origin-left bg-[#E3C088]/22"
                      />
                      <p className="pt-1 font-serif text-[11.5px] italic text-[#CBB8B2]/85">
                        Waiting for me · Exam day
                      </p>
                    </div>

                    {/* Gentle soft glow pulse resting on the paper edge */}
                    <motion.div
                      animate={{ opacity: [0.18, 0.42, 0.18] }}
                      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                      className="pointer-events-none absolute -right-6 -bottom-6 h-16 w-16 rounded-full bg-[radial-gradient(circle,rgba(227,192,136,0.35)_0%,transparent_70%)]"
                    />
                  </motion.div>
                ) : (
                  <div className="hidden md:block" aria-hidden="true" />
                )}

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous moment"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E3C088]/28 bg-[#0E070C]/55 text-[#FAF3EB] transition-colors hover:border-[#E3C088]/65 hover:bg-[#280E19]/70 cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next moment"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E3C088]/28 bg-[#0E070C]/55 text-[#FAF3EB] transition-colors hover:border-[#E3C088]/65 hover:bg-[#280E19]/70 cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Subtle progress line indicating chapter position */}
          <div className="mt-10 h-px w-full overflow-hidden bg-[#E3C088]/12" aria-hidden="true">
            <motion.div
              className="h-full bg-gradient-to-r from-[#E3C088]/40 via-[#E3C088] to-[#E5A9B4]/75"
              initial={false}
              animate={{
                width: `${((activeIndex + 1) / TIMELINE_CHAPTERS.length) * 100}%`,
              }}
              transition={{ duration: 0.45, ease: EASE_CINEMATIC }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
