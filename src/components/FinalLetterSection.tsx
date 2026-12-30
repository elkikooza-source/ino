import { motion } from 'framer-motion';
import { FINAL_LETTER_PARAGRAPHS } from '../data/storyContent';

const EASE_CINEMATIC: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function FinalLetterSection() {
  return (
    <section
      id="letter"
      aria-labelledby="letter-heading"
      className="relative z-10 flex min-h-[100svh] w-full scroll-mt-20 flex-col items-center justify-center px-6 pt-28 pb-32 sm:px-10 md:pt-36 md:pb-40"
    >
      {/* Tender burgundy-gold radiance behind the letter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(61,20,36,0.34)_0%,rgba(229,169,180,0.06)_48%,transparent_72%)] blur-3xl"
      />

      <div className="mx-auto w-full max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
          className="mb-14 text-center"
        >
          <p className="text-xs tracking-[0.26em] text-[#CBB8B2]">The Final Letter</p>
          <h2
            id="letter-heading"
            className="mt-5 font-serif text-[clamp(2.15rem,5vw,3.4rem)] font-normal leading-[1.15] text-[#FAF3EB]"
          >
            A little prayer for us
          </h2>
          <div className="hairline-gold mx-auto mt-8 h-px w-24" aria-hidden="true" />
        </motion.div>

        {/* Glass letter sheet */}
        <motion.article
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.0, ease: EASE_CINEMATIC }}
          className="glass-veil rounded-3xl px-7 py-12 sm:px-14 sm:py-16"
        >
          <div className="space-y-7">
            {FINAL_LETTER_PARAGRAPHS.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.9,
                  delay: Math.min(index * 0.08, 0.35),
                  ease: EASE_CINEMATIC,
                }}
                className="font-serif text-[clamp(1.22rem,2.4vw,1.5rem)] font-normal leading-[1.72] text-[#F5EAE0]"
              >
                {paragraph}
              </motion.p>
            ))}

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.0, delay: 0.25, ease: EASE_CINEMATIC }}
              className="pt-4 font-serif text-[clamp(1.75rem,3.6vw,2.35rem)] italic text-[#F2D9AD] champagne-glow"
            >
              I loveee youuu Nawartiii :)
            </motion.p>
          </div>

          {/* Glowing heart animation & signature */}
          <div className="mt-14 flex flex-col items-center border-t border-[#E3C088]/16 pt-12 text-center">
            <motion.div
              animate={{
                scale: [1, 1.09, 1, 1.05, 1],
              }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              aria-hidden="true"
              className="blush-heart-glow"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-10 w-10 text-[#E5A9B4]"
                fill="currentColor"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.0, delay: 0.2 }}
              className="mt-6 font-serif text-[clamp(1.3rem,2.6vw,1.65rem)] italic text-[#FAF3EB]"
            >
              Your abdouchaa ... 
            </motion.p>

            <p className="mt-3 text-xs tracking-[0.22em] text-[#CBB8B2]/80">
              April 20, 2026 — Always
            </p>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
