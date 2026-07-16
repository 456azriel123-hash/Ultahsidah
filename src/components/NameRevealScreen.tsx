import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import RainBackground from './RainBackground';

interface NameRevealScreenProps {
  onNameRevealComplete: () => void;
}

type PhraseStep = 'happy_birthday' | 'my_friend' | 'assidah' | 'show_button';

export default function NameRevealScreen({ onNameRevealComplete }: NameRevealScreenProps) {
  const [currentStep, setCurrentStep] = useState<PhraseStep>('happy_birthday');

  useEffect(() => {
    // 1. Happy Birthday (0s to 1.8s)
    // 2. my friend (1.8s to 3.6s)
    // 3. Assidah (3.6s to 5.4s)
    // 4. show_button (5.4s onwards)

    const t1 = setTimeout(() => {
      setCurrentStep('my_friend');
    }, 2000);

    const t2 = setTimeout(() => {
      setCurrentStep('assidah');
    }, 4000);

    const t3 = setTimeout(() => {
      setCurrentStep('show_button');
    }, 6500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Rain background continues */}
      <RainBackground intensity={45} />

      <div className="relative z-10 text-center px-6 max-w-lg">
        <AnimatePresence mode="wait">
          {currentStep === 'happy_birthday' && (
            <motion.div
              key="hb"
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.1, y: -30 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="flex flex-col items-center"
            >
              <div className="text-5xl font-sans font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ff80ab] to-[#82b1ff] tracking-tight filter drop-shadow-sm leading-tight">
                HAPPY BIRTHDAY
              </div>
              <motion.div
                animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="text-4xl mt-6"
              >
                🎉🎂🎈
              </motion.div>
            </motion.div>
          )}

          {currentStep === 'my_friend' && (
            <motion.div
              key="mf"
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.1, y: -30 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="flex flex-col items-center"
            >
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-[#ff80ab] font-medium mb-2">
                Dear...
              </span>
              <div className="text-4xl md:text-5xl font-sans font-semibold text-[#5c6bc0] italic tracking-wide">
                my forever friend...
              </div>
              <div className="text-3xl mt-6">
                🫂💜✨
              </div>
            </motion.div>
          )}

          {(currentStep === 'assidah' || currentStep === 'show_button') && (
            <motion.div
              key="sidah"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: 'spring',
                stiffness: 80,
                damping: 10,
              }}
              className="flex flex-col items-center"
            >
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-[#82b1ff] font-bold mb-3 bg-[#e8eaf6] px-4 py-1.5 rounded-full border border-[#c5cae9]">
                ✨ THE BIRTHDAY GIRL ✨
              </span>
              <div className="text-5xl md:text-6xl font-sans font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#ff80ab] via-[#7c4dff] to-[#82b1ff] tracking-tight filter drop-shadow-md py-2 leading-none">
                Assidah
              </div>
              <div className="text-lg font-sans text-[#78909c] mt-2 font-medium">
                (Sidah 💖)
              </div>

              {/* Floating cute hearts around name */}
              <div className="flex gap-2 mt-4 text-2xl">
                <motion.span animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0 }}>💜</motion.span>
                <motion.span animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.2 }}>💖</motion.span>
                <motion.span animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.4 }}>💜</motion.span>
              </div>

              {/* Fade in button when reached show_button step */}
              {currentStep === 'show_button' && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="mt-12"
                >
                  <button
                    onClick={onNameRevealComplete}
                    className="group relative inline-flex items-center justify-center p-0.5 mb-2 overflow-hidden text-sm font-semibold text-gray-900 rounded-full group bg-gradient-to-br from-[#ff80ab] via-[#7c4dff] to-[#82b1ff] group-hover:from-[#ff80ab] group-hover:to-[#82b1ff] hover:text-white focus:ring-4 focus:outline-none focus:ring-[#82b1ff]/50 shadow-lg cursor-pointer transform hover:scale-105 transition-all duration-300"
                  >
                    <span className="relative px-8 py-3.5 transition-all ease-in duration-75 bg-white rounded-full group-hover:bg-opacity-0 text-[#5c6bc0] group-hover:text-white flex items-center gap-2">
                      <span>Buka Surat Dari Aku 💌</span>
                    </span>
                  </button>
                  <p className="text-[11px] font-sans text-gray-400 mt-2 italic animate-pulse">
                    *Klik untuk memutar lagu & melihat ucapan spesial
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
