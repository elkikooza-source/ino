import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { STORY_IMAGES } from '../data/storyContent';
import { daysSinceApril20 } from '../utils/countdown';

interface AprilRevealSectionProps {
  nowMs: number;
}

const EASE_CINEMATIC: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function AprilRevealSection({ nowMs }: AprilRevealSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const dateScale = useTransform(scrollYProgress, [0.1, 0.5], [0.94, 1.02]);
  const elapsedDays = daysSinceApril20(nowMs);

  return (
    <section
      ref={sectionRef}
      id="april-20"
      aria-labelledby="april-20-heading"
      className="relative z-10 flex min-h-[100svh] w-full flex-col justify-center overflow-hidden px-6 py-28 sm:px-10 md:py-36"
    >
      {/* Subtle wine-burgundy bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[38rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(61,20,36,0.42)_0%,rgba(227,192,136,0.06)_48%,transparent_75%)] blur-3xl"
      />

      <div className="mx-auto w-full max-w-5xl">
        {/* Opening poetic contrast */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, ease: EASE_CINEMATIC }}
            className="text-xs tracking-[0.26em] text-[#CBB8B2]"
          >
            Chapter I
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE_CINEMATIC }}
            className="mt-8 font-serif text-[clamp(1.65rem,3.4vw,2.45rem)] font-normal leading-[1.35] text-[#D7C4BD]"
          >
            Everyone’s new year begins on January{'\u00A0'}1st...
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.95, delay: 0.28, ease: EASE_CINEMATIC }}
            className="mt-4 font-serif text-[clamp(1.65rem,3.4vw,2.45rem)] italic text-[#FAF3EB]"
          >
            But mine begins on April{'\u00A0'}20th.
          </motion.p>
        </div>

        {/* Monumental golden glowing date */}
        <motion.div
          style={{ scale: dateScale }}
          className="relative my-16 flex flex-col items-center text-center sm:my-20"
        >
          <div className="hairline-gold mb-10 h-px w-32 sm:w-48" aria-hidden="true" />

          <motion.h2
            id="april-20-heading"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.15, ease: EASE_CINEMATIC }}
            className="font-serif serif-lining text-[clamp(4.2rem,15vw,10.5rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#F2D9AD] champagne-glow"
          >
            April 20
          </motion.h2>

          {elapsedDays > 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="mt-9 text-xs tracking-[0.2em] text-[#CBB8B2] tabular-nums"
            >
              {elapsedDays} days ago <span aria-hidden="true" className="mx-2 text-[#E3C088]/60">·</span> the real start of my 2026
            </motion.p>
          )}

          <div className="hairline-gold mt-10 h-px w-32 sm:w-48" aria-hidden="true" />
        </motion.div>

        {/* Emotional prose paired with Moody Fine-Art Rose Petal photograph */}
        <div className="mt-14 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.95, ease: EASE_CINEMATIC }}
            className="relative overflow-hidden rounded-2xl border border-[#E3C088]/15 bg-[#12080E] lg:col-span-6"
          >
            <motion.img
              style={{ y: imageY }}
              src={STORY_IMAGES.aprilRose}
              alt="Soft blush rose petals resting on dark silk illuminated by warm candlelight"
              referrerPolicy="no-referrer"
              className="h-full w-full scale-110 object-cover aspect-[4/3] lg:aspect-auto"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090609]/65 via-transparent to-[#090609]/15"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.95, delay: 0.14, ease: EASE_CINEMATIC }}
            className="glass-veil flex flex-col justify-center rounded-2xl p-8 sm:p-11 lg:col-span-6"
          >
            <p className="font-serif text-[clamp(1.35rem,2.4vw,1.75rem)] leading-[1.6] text-[#FAF3EB]">
              Because that’s when we found our way back to talking again. After all that time,
              somehow, we found ourselves talking again.
            </p>
            <p className="mt-6 text-[15px] leading-[1.85] text-[#D7C4BD] sm:text-base">
              And honestly, I didn’t know that a simple moment like that would become one of my
              favorite parts of the year.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
