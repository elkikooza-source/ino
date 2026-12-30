import { motion } from 'framer-motion';
import { REFLECTION_PARAGRAPHS } from '../data/storyContent';

const EASE_CINEMATIC: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function YearMessageSection() {
  return (
    <section
      id="my-year"
      aria-labelledby="my-year-heading"
      className="relative z-10 w-full scroll-mt-20 px-6 py-28 sm:px-10 md:py-36"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
          className="mb-20 text-center"
        >
          <p className="text-xs tracking-[0.26em] text-[#CBB8B2]">Chapter II</p>
          <h2
            id="my-year-heading"
            className="mt-5 font-serif text-[clamp(2.15rem,5vw,3.5rem)] font-normal leading-[1.15] text-[#FAF3EB]"
          >
            A little note about my year
          </h2>
          <div className="hairline-gold mx-auto mt-8 h-px w-28" aria-hidden="true" />
        </motion.div>

        <div className="space-y-16 sm:space-y-24">
          {REFLECTION_PARAGRAPHS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.95, ease: EASE_CINEMATIC }}
              className="relative flex flex-col items-center text-center"
            >
              <span
                aria-hidden="true"
                className="mb-5 font-serif text-sm tracking-[0.28em] text-[#E3C088]/75"
              >
                {item.chapter}
              </span>

              <p className="max-w-2xl font-serif text-[clamp(1.38rem,2.9vw,1.95rem)] font-normal leading-[1.58] text-[#F5EAE0]">
                {item.text}
              </p>

              {idx < REFLECTION_PARAGRAPHS.length - 1 && (
                <div className="mt-16 flex flex-col items-center gap-2 sm:mt-20" aria-hidden="true">
                  <div className="h-10 w-px bg-gradient-to-b from-transparent via-[#E3C088]/35 to-transparent" />
                  <svg
                    viewBox="0 0 16 16"
                    className="h-2.5 w-2.5 text-[#E5A9B4]/55"
                    fill="currentColor"
                  >
                    <path d="M8 0l1.6 6.4L16 8l-6.4 1.6L8 16l-1.6-6.4L0 8l6.4-1.6L8 0z" />
                  </svg>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
