import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Maximize, Minimize } from 'lucide-react';
import FlowerBurst from './FlowerBurst';
import { playGiftOpenChime, startBackgroundMusic } from '../utils/audio';

interface GiftScreenProps {
  onOpenComplete: () => void;
}

export default function GiftScreen({ onOpenComplete }: GiftScreenProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [triggerBurst, setTriggerBurst] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Track fullscreen state change
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.warn('Fullscreen request blocked or unsupported in this iframe context.', err);
    }
  };

  const handleOpen = () => {
    if (isOpened) return;

    // 1. Shake the box first
    setIsShaking(true);

    setTimeout(() => {
      // 2. Open the box
      setIsOpened(true);
      setIsShaking(false);

      // 3. Play open chime sound & start the background music automatically!
      playGiftOpenChime();
      startBackgroundMusic();

      // 4. Trigger flower burst particles
      setTriggerBurst(true);

      // 5. Complete after 2.5 seconds (allowing the burst to showcase)
      setTimeout(() => {
        onOpenComplete();
      }, 2500);
    }, 600);
  };

  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-tr from-[#ffe4e1] to-[#e0f7fa] px-4">
      {/* Decorative floating clouds/blobs */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-[#ffd1dc] rounded-full blur-3xl opacity-60 animate-pulse" />
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-[#b2ebf2] rounded-full blur-3xl opacity-60 animate-pulse delay-1000" />

      {/* Floating Fullscreen Button */}
      <div className="absolute top-4 right-4 z-50">
        <button
          onClick={toggleFullscreen}
          className="px-4 py-2 bg-white/70 backdrop-blur-md hover:bg-white text-[#5c6bc0] font-sans font-semibold text-xs rounded-full shadow-md border border-white/80 flex items-center gap-1.5 cursor-pointer transform hover:scale-105 transition-all"
        >
          {isFullscreen ? (
            <>
              <Minimize className="w-3.5 h-3.5" />
              <span>Layar Normal</span>
            </>
          ) : (
            <>
              <Maximize className="w-3.5 h-3.5 animate-pulse" />
              <span>Layar Penuh ✨</span>
            </>
          )}
        </button>
      </div>

      {/* Title greeting */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-10 z-10"
      >
        <span className="font-sans text-xs uppercase tracking-[0.3em] text-[#e085a5] font-semibold bg-[#ffeef2] px-3 py-1.5 rounded-full border border-[#ffcad4]">
          Special Message For You 🎁
        </span>
        <h1 className="font-sans text-3xl md:text-4xl font-bold text-[#5c6bc0] tracking-tight mt-4">
          Ada Kado Buat Kamu!
        </h1>
        <p className="font-sans text-sm text-[#78909c] mt-2 max-w-xs mx-auto">
          Klik kadonya untuk membuka pesan spesial yang ada di dalamnya ✨
        </p>
      </motion.div>

      {/* Gift Box Container */}
      <div className="relative w-64 h-64 flex items-center justify-center z-10">
        <motion.div
          animate={
            isShaking
              ? {
                  rotate: [-3, 3, -3, 3, -3, 3, 0],
                  scale: [1, 1.05, 0.95, 1.05, 0.95, 1.02, 1],
                  transition: { duration: 0.6 }
                }
              : isOpened
              ? { scale: [1, 1.1, 0.9, 1], y: [0, -10, 5, 0] }
              : { y: [0, -8, 0], transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" } }
          }
          onClick={handleOpen}
          className="cursor-pointer relative flex flex-col items-center"
        >
          {/* Gift Box Lid (Moves up when opened) */}
          <motion.div
            animate={
              isOpened
                ? { y: -100, rotate: -15, opacity: 0, transition: { duration: 0.8, ease: "easeOut" } }
                : { y: 0 }
            }
            className="w-48 h-12 bg-[#ff80ab] rounded-t-lg shadow-md z-20 flex justify-center relative"
          >
            {/* Ribbon Ribbon Knot */}
            <div className="absolute -top-7 w-12 h-8 bg-[#82b1ff] rounded-t-full border-2 border-white flex justify-between px-1 shadow-sm">
              <div className="w-4 h-4 bg-[#82b1ff] rounded-full border border-white transform -rotate-45" />
              <div className="w-4 h-4 bg-[#82b1ff] rounded-full border border-white transform rotate-45" />
            </div>
            {/* Vertical Lid Ribbon Ribbon */}
            <div className="w-8 h-full bg-[#82b1ff] border-x border-white" />
          </motion.div>

          {/* Gift Box Body */}
          <div className="w-44 h-40 bg-[#ffb74d] rounded-b-lg shadow-lg relative flex justify-center overflow-hidden border border-[#ffa726]">
            {/* Vertical Body Ribbon */}
            <div className="w-8 h-full bg-[#82b1ff] border-x border-white z-10" />
            {/* Horizontal Body Ribbon */}
            <div className="absolute top-14 w-full h-8 bg-[#82b1ff] border-y border-white" />

            {/* Shine highlight */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />

            {/* Sweet flower peeking out when opened */}
            {isOpened && (
              <motion.div
                initial={{ scale: 0, y: 50 }}
                animate={{ scale: 1, y: -20 }}
                className="absolute text-5xl z-0"
              >
                🌸
              </motion.div>
            )}
          </div>

          {/* Shadow beneath the box */}
          <div className="w-36 h-4 bg-black/10 rounded-full blur-sm mt-3 animate-pulse" />
        </motion.div>
      </div>

      {/* Flower explosion particles */}
      <FlowerBurst trigger={triggerBurst} />

      {/* Swipe up hint if opened */}
      {isOpened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute bottom-8 text-[#ff80ab] font-sans font-medium text-xs tracking-wider z-20"
        >
          Membuka pesan... 🌸✨
        </motion.div>
      )}
    </div>
  );
}
