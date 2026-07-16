import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import RainBackground from './RainBackground';
import { playTickSound } from '../utils/audio';

interface CountdownScreenProps {
  onCountdownComplete: () => void;
}

export default function CountdownScreen({ onCountdownComplete }: CountdownScreenProps) {
  const [count, setCount] = useState(3);

  useEffect(() => {
    // Play the first tick sound immediately
    playTickSound();

    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev === 1) {
          clearInterval(interval);
          setTimeout(() => {
            onCountdownComplete();
          }, 800); // short pause before transitioning
          return 0;
        }
        playTickSound();
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [onCountdownComplete]);

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Magical Pastel Rain Backdrop */}
      <RainBackground intensity={50} />

      {/* Centered Large Countdown Numbers */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#5c6bc0]/70 font-semibold mb-6 bg-white/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/60 shadow-sm animate-pulse">
          Starting Magic
        </span>

        <div className="w-48 h-48 flex items-center justify-center relative">
          <AnimatePresence>
            {count > 0 && (
              <motion.div
                key={count}
                initial={{ scale: 2, opacity: 0, rotate: -10 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 0.5, opacity: 0, rotate: 10 }}
                transition={{
                  duration: 0.4,
                  ease: 'easeOut',
                }}
                className="absolute text-9xl font-mono font-bold select-none text-transparent bg-clip-text bg-gradient-to-br from-[#ff80ab] to-[#5c6bc0] filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.06)]"
              >
                {count}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="font-sans text-sm text-[#5c6bc0]/60 mt-4 text-center max-w-xs font-medium bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full">
          Siapkan diri kamu ya... 🌧️✨
        </p>
      </div>
    </div>
  );
}
