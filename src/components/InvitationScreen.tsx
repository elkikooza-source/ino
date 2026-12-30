import { motion } from 'framer-motion';
import { STORY_IMAGES } from '../data/storyContent';

interface InvitationScreenProps {
  onOpen: () => void;
}

const EASE_CINEMATIC: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function InvitationScreen({ onOpen }: InvitationScreenProps) {
  return (
    <motion.section
      key="invitation-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
      transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
      className="relative z-10 flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-6 py-16 text-center"
    >
      {/* Subtle photographic midnight backdrop with protective scrim */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <img
          src={STORY_IMAGES.midnightSky}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full scale-105 object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090609]/70 via-[#160811]/55 to-[#090609]/92" />
      </div>

      {/* Delicate radial champagne aura behind headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(227,192,136,0.12)_0%,rgba(61,20,36,0.14)_45%,transparent_72%)] blur-2xl"
      />

      <div className="mx-auto flex max-w-2xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE_CINEMATIC }}
          className="mb-8 text-xs tracking-[0.28em] text-[#E3C088]/80 font-sans"
        >
          December 31, 2026
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.35, ease: EASE_CINEMATIC }}
          className="font-serif text-[clamp(2.55rem,7.2vw,5.1rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#FAF3EB] champagne-glow"
        >
          Helloo, my cutiee patootie ...
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.72, ease: EASE_CINEMATIC }}
          className="mt-7 max-w-md text-[15px] leading-[1.75] text-[#D7C4BD] sm:text-base"
        >
          I made something for you. Take your time and scroll slowly.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease: EASE_CINEMATIC }}
          className="mt-12"
        >
          <button
            type="button"
            onClick={onOpen}
            className="group relative inline-flex min-h-[48px] items-center justify-center overflow-hidden rounded-full border border-[#E3C088]/45 bg-[#1B0D14]/65 px-8 py-3.5 text-sm font-medium tracking-[0.04em] text-[#FAF3EB] shadow-[0_0_40px_rgba(227,192,136,0.16)] backdrop-blur-md transition-all duration-300 hover:border-[#E3C088]/80 hover:bg-[#2A111D]/80 hover:shadow-[0_0_52px_rgba(227,192,136,0.28)] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#E3C088]/16 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
            <span className="relative z-10">Open your little surprise ✨</span>
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
