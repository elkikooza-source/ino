import { motion } from 'framer-motion';

interface FloatingHeartSpec {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  drift: number;
  color: string;
}

const HEARTS: FloatingHeartSpec[] = [
  { id: 1, left: '8%', size: 12, duration: 22, delay: 0, opacity: 0.22, drift: 18, color: '#E3C088' },
  { id: 2, left: '21%', size: 9, duration: 26, delay: 5, opacity: 0.16, drift: -14, color: '#E5A9B4' },
  { id: 3, left: '38%', size: 11, duration: 24, delay: 11, opacity: 0.18, drift: 22, color: '#E3C088' },
  { id: 4, left: '64%', size: 10, duration: 28, delay: 3, opacity: 0.15, drift: -20, color: '#E5A9B4' },
  { id: 5, left: '79%', size: 13, duration: 25, delay: 8, opacity: 0.2, drift: 16, color: '#E3C088' },
  { id: 6, left: '91%', size: 9, duration: 23, delay: 14, opacity: 0.16, drift: -12, color: '#E5A9B4' },
];

export function FloatingHeartsLayer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      {HEARTS.map((heart) => (
        <motion.svg
          key={heart.id}
          viewBox="0 0 24 24"
          fill="none"
          style={{
            left: heart.left,
            bottom: '-24px',
            width: heart.size,
            height: heart.size,
            opacity: heart.opacity,
          }}
          className="absolute"
          animate={{
            y: ['0vh', '-112vh'],
            x: [0, heart.drift, -heart.drift * 0.5, 0],
            opacity: [0, heart.opacity, heart.opacity, 0],
            rotate: [-8, 8, -6],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <path
            d="M12 20.6s-7.4-4.7-9.6-9.1C.8 8.3 2.7 4.7 6.3 4.3c2-.2 3.8.9 4.9 2.5.4.6 1.2.6 1.6 0 1.1-1.6 2.9-2.7 4.9-2.5 3.6.4 5.5 4 3.9 7.2-2.2 4.4-9.6 9.1-9.6 9.1z"
            stroke={heart.color}
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      ))}
    </div>
  );
}
