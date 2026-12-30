import { AnimatePresence, motion } from 'framer-motion';
import { STORY_IMAGES } from '../data/storyContent';
import {
  computeCountdown,
  formatTunisDate,
  formatTunisTime,
  padUnit,
} from '../utils/countdown';
import { FireworksCanvas } from './FireworksCanvas';

interface CountdownSectionProps {
  nowMs: number;
  forceCelebrate?: boolean;
}

const EASE_CINEMATIC: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CountdownSection({ nowMs, forceCelebrate = false }: CountdownSectionProps) {
  const snapshot = computeCountdown(nowMs);
  const isCelebrating = forceCelebrate || snapshot.isMidnightReached;

  const units = [
    { key: 'days', label: 'Days', value: padUnit(snapshot.days) },
    { key: 'hours', label: 'Hours', value: padUnit(snapshot.hours) },
    { key: 'minutes', label: 'Minutes', value: padUnit(snapshot.minutes) },
    { key: 'seconds', label: 'Seconds', value: padUnit(snapshot.seconds) },
  ];

  return (
    <section
      id="countdown"
      data-testid="countdown-section"
      data-celebrating={isCelebrating ? 'true' : 'false'}
      aria-labelledby="countdown-heading"
      className="relative z-10 isolate flex min-h-[100svh] w-full scroll-mt-16 flex-col items-center justify-center overflow-hidden px-6 py-28 text-center sm:px-10"
    >
      {/* Poetic champagne gold bokeh backdrop (scaled slightly to blend vignette edges) */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <img
          src={STORY_IMAGES.champagneLights}
          alt=""
          referrerPolicy="no-referrer"
          className={`h-full w-full scale-115 object-cover transition-opacity duration-1000 ${
            isCelebrating ? 'opacity-55' : 'opacity-28'
          }`}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(36,12,24,0.48)_0%,rgba(9,6,9,0.88)_70%,#090609_100%)]" />
      </div>

      {/* Live Golden Fireworks when midnight hits */}
      <FireworksCanvas active={isCelebrating} />

      <div className="relative z-20 mx-auto w-full max-w-4xl">
        <AnimatePresence mode="wait">
          {!isCelebrating ? (
            <motion.div
              key="countdown-live"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, filter: 'blur(6px)' }}
              transition={{ duration: 0.85, ease: EASE_CINEMATIC }}
              className="flex flex-col items-center"
            >
              <p className="text-xs tracking-[0.26em] text-[#CBB8B2]">Chapter IV</p>

              <h2
                id="countdown-heading"
                className="mt-6 max-w-2xl font-serif text-[clamp(1.75rem,3.8vw,2.65rem)] font-normal leading-[1.3] text-[#D7C4BD]"
              >
                While the world is getting ready to welcome a new year...
              </h2>

              <p className="mt-3 max-w-2xl font-serif text-[clamp(1.75rem,3.8vw,2.65rem)] italic leading-[1.3] text-[#FAF3EB]">
                I’m getting ready to welcome another year with you.
              </p>

              {/* Countdown glass surface */}
              <div className="glass-veil mt-12 w-full rounded-3xl px-4 py-9 sm:mt-14 sm:px-10 sm:py-12">
                <div
                  role="timer"
                  aria-live="off"
                  aria-label={`${snapshot.days} days, ${snapshot.hours} hours, ${snapshot.minutes} minutes, ${snapshot.seconds} seconds until 2027`}
                  className="grid grid-cols-4 items-center gap-2 sm:gap-4"
                >
                  {units.map((unit, idx) => (
                    <div key={unit.key} className="relative flex flex-col items-center">
                      {idx > 0 && (
                        <span
                          aria-hidden="true"
                          className="absolute top-[14%] -left-1.5 font-serif text-[clamp(1.6rem,4.5vw,3.5rem)] leading-none text-[#E3C088]/40 sm:-left-2.5"
                        >
                          :
                        </span>
                      )}

                      <span className="font-serif serif-lining text-[clamp(2.25rem,8vw,5.4rem)] font-normal leading-none tracking-[-0.02em] text-[#F2D9AD] champagne-glow">
                        {unit.value}
                      </span>

                      <span className="mt-3 text-[11px] tracking-[0.2em] text-[#CBB8B2] sm:mt-4 sm:text-xs">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="hairline-gold mx-auto mt-9 h-px w-40" aria-hidden="true" />

                <p className="mt-6 text-xs tracking-[0.16em] text-[#CBB8B2] tabular-nums">
                  {formatTunisDate(nowMs)}
                  <span aria-hidden="true" className="mx-2.5 text-[#E3C088]/50">
                    ·
                  </span>
                  {formatTunisTime(nowMs)} (Tunisia)
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="countdown-celebration"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.95, ease: EASE_CINEMATIC }}
              className="flex flex-col items-center py-8"
            >
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: EASE_CINEMATIC }}
                className="text-xs tracking-[0.28em] text-[#E3C088]"
              >
                Midnight · Tunisia
              </motion.p>

              <motion.h2
                id="countdown-heading"
                initial={{ opacity: 0, scale: 0.88, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.05, delay: 0.18, ease: EASE_CINEMATIC }}
                className="mt-6 font-serif serif-lining text-[clamp(5.2rem,22vw,13.5rem)] font-normal leading-[0.95] tracking-[-0.025em] text-[#F2D9AD] champagne-glow"
              >
                2027
              </motion.h2>

              <div className="hairline-gold my-9 h-px w-36 sm:w-52" aria-hidden="true" />

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.55, ease: EASE_CINEMATIC }}
                className="max-w-3xl font-serif text-[clamp(1.6rem,3.6vw,2.45rem)] font-medium leading-[1.3] text-[#FAF3EB]"
              >
                HAPPY NEW YEAR,
                <br className="hidden sm:inline" /> MY FAVORITE PERSON ❤️
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.82, ease: EASE_CINEMATIC }}
                className="mt-6 max-w-xl text-[15px] leading-[1.8] text-[#E6D5CE] sm:text-base"
              >
                Welcome to 2027. I hope this year brings us a thousand more beautiful moments
                together.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 1.1 }}
                className="mt-10 text-xs tracking-[0.16em] text-[#CBB8B2]/80"
              >
                Tap anywhere in the sky to launch more fireworks
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
