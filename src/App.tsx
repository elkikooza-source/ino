import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { FloatingHeartsLayer } from './components/FloatingHeartsLayer';
import { InvitationScreen } from './components/InvitationScreen';
import { AprilRevealSection } from './components/AprilRevealSection';
import { YearMessageSection } from './components/YearMessageSection';
import { TimelineSection } from './components/TimelineSection';
import { CountdownSection } from './components/CountdownSection';
import { FinalLetterSection } from './components/FinalLetterSection';
import { AmbientAudioEngine } from './utils/ambientAudio';

function readInitialFlags() {
  if (typeof window === 'undefined') {
    return { autostart: false, celebrate: false };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    autostart: params.get('autostart') === '1',
    celebrate: params.get('celebrate') === '1',
  };
}

export default function App() {
  const initialFlags = useMemo(() => readInitialFlags(), []);
  const [opened, setOpened] = useState(initialFlags.autostart || initialFlags.celebrate);
  const [isMusicOn, setIsMusicOn] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const audioRef = useRef<AmbientAudioEngine | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  // Live 1-second clock driving the Africa/Tunis countdown accurately
  useEffect(() => {
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  // Initialize & tear down ambient Web Audio engine cleanly
  useEffect(() => {
    audioRef.current = new AmbientAudioEngine();
    return () => {
      audioRef.current?.dispose();
      audioRef.current = null;
    };
  }, []);

  // Jump straight to countdown when `?celebrate=1` is used
  useEffect(() => {
    if (initialFlags.celebrate) {
      const timer = window.setTimeout(() => {
        document.getElementById('countdown')?.scrollIntoView({ behavior: 'auto' });
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [initialFlags.celebrate]);

  const handleOpenSurprise = async () => {
    setOpened(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (audioRef.current) {
      const started = await audioRef.current.start();
      setIsMusicOn(started);
    }
  };

  const handleToggleMusic = async () => {
    if (!audioRef.current) return;
    if (isMusicOn) {
      audioRef.current.stop();
      setIsMusicOn(false);
    } else {
      const started = await audioRef.current.start();
      setIsMusicOn(started);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative min-h-[100svh] w-full overflow-x-clip bg-[#090609] text-[#FAF3EB]"
        data-state={opened ? 'story' : 'invitation'}
      >
        {/* Fixed background ambient sky & delicate drifting hearts */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,#1f0b14_0%,#0c060c_52%,#090609_100%)]"
        />
        <StarfieldCanvas />
        <FloatingHeartsLayer />

        {/* Subtle fixed header after opening (keeps well under 15% mobile height) */}
        <AnimatePresence>
          {opened && (
            <motion.header
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 left-0 z-40 bg-gradient-to-b from-[#090609]/92 via-[#090609]/76 to-transparent pb-3 backdrop-blur-[6px]"
            >
              {/* Reading progress hairline */}
              <motion.div
                aria-hidden="true"
                style={{ scaleX: smoothProgress }}
                className="h-[1.5px] w-full origin-left bg-gradient-to-r from-[#E3C088]/50 via-[#E3C088] to-[#E5A9B4]"
              />

              <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 py-4 sm:px-8">
                {/* Zone 1: Single wordmark */}
                <a
                  href="#april-20"
                  className="font-serif text-lg tracking-[0.04em] text-[#FAF3EB] whitespace-nowrap shrink-0"
                >
                  April 20
                </a>

                {/* Zone 2: Minimal chapter links (desktop) */}
                <nav
                  aria-label="Story chapters"
                  className="hidden items-center gap-7 text-xs tracking-[0.14em] text-[#CBB8B2] md:flex"
                >
                  <a
                    href="#april-20"
                    className="transition-colors hover:text-[#FAF3EB] whitespace-nowrap shrink-0"
                  >
                    Beginning
                  </a>
                  <a
                    href="#my-year"
                    className="transition-colors hover:text-[#FAF3EB] whitespace-nowrap shrink-0"
                  >
                    My Year
                  </a>
                  <a
                    href="#moments"
                    className="transition-colors hover:text-[#FAF3EB] whitespace-nowrap shrink-0"
                  >
                    Moments
                  </a>
                  <a
                    href="#countdown"
                    className="transition-colors hover:text-[#FAF3EB] whitespace-nowrap shrink-0"
                  >
                    Midnight
                  </a>
                  <a
                    href="#letter"
                    className="transition-colors hover:text-[#FAF3EB] whitespace-nowrap shrink-0"
                  >
                    Letter
                  </a>
                </nav>

                {/* Zone 3: Visible music mute / unmute control */}
                <button
                  type="button"
                  onClick={handleToggleMusic}
                  aria-label={isMusicOn ? 'Mute ambient music' : 'Play ambient music'}
                  aria-pressed={isMusicOn}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#E3C088]/25 bg-[#160B11]/65 px-4 py-2 text-xs text-[#F2E7DC] backdrop-blur-md transition-colors hover:border-[#E3C088]/60 hover:text-[#FAF3EB] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isMusicOn ? (
                    <Volume2 className="h-3.5 w-3.5 text-[#E3C088]" strokeWidth={1.7} />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5 text-[#CBB8B2]" strokeWidth={1.7} />
                  )}
                  <span>{isMusicOn ? 'Sound on' : 'Sound off'}</span>
                </button>
              </div>
            </motion.header>
          )}
        </AnimatePresence>

        {/* Quiet audio button on the opening screen as well so she can toggle before entering */}
        {!opened && (
          <div className="fixed top-5 right-5 z-40">
            <button
              type="button"
              onClick={handleToggleMusic}
              aria-label={isMusicOn ? 'Mute ambient music' : 'Play ambient music'}
              aria-pressed={isMusicOn}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#E3C088]/22 bg-[#160B11]/55 px-4 py-2 text-xs text-[#D7C4BD] backdrop-blur-md transition-colors hover:border-[#E3C088]/55 hover:text-[#FAF3EB] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isMusicOn ? (
                <Volume2 className="h-3.5 w-3.5 text-[#E3C088]" strokeWidth={1.7} />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-[#CBB8B2]" strokeWidth={1.7} />
              )}
              <span>{isMusicOn ? 'Sound on' : 'Sound off'}</span>
            </button>
          </div>
        )}

        <main>
          <AnimatePresence mode="wait">
            {!opened ? (
              <InvitationScreen key="invitation" onOpen={handleOpenSurprise} />
            ) : (
              <motion.div
                key="story-experience"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <AprilRevealSection nowMs={nowMs} />
                <YearMessageSection />
                <TimelineSection />
                <CountdownSection nowMs={nowMs} forceCelebrate={initialFlags.celebrate} />
                <FinalLetterSection />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {opened && (
          <footer className="relative z-10 border-t border-[#E3C088]/10 px-6 py-10 text-center">
            <p className="text-xs tracking-[0.18em] text-[#CBB8B2]/70">
              made by love
            </p>
          </footer>
        )}
      </div>
    </MotionConfig>
  );
}
