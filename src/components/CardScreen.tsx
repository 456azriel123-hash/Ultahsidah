import { useState, useEffect, useRef, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  Volume2,
  VolumeX,
  RotateCcw,
  Sparkles,
  Camera,
  Music,
  Cake as CakeIcon,
  Smile,
  Gift
} from 'lucide-react';
import {
  playBlowCandleChime,
  muteAudio,
  startBackgroundMusic,
  stopBackgroundMusic
} from '../utils/audio';

// @ts-ignore
import friendsImg from '../assets/images/polaroid_friends_1784197570876.jpg';
// @ts-ignore
import btsImg from '../assets/images/polaroid_bts_1784197588325.jpg';
// @ts-ignore
import wishImg from '../assets/images/polaroid_wish_1784197602211.jpg';

interface CardScreenProps {
  onRestart: () => void;
}

export default function CardScreen({ onRestart }: CardScreenProps) {
  const [muted, setMuted] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(true);

  // States for interactive photo uploads
  const [photo1, setPhoto1] = useState<string | null>('https://i.postimg.cc/GpCCMtYd/IMG-20260716-WA0001.jpg');
  const [photo2, setPhoto2] = useState<string | null>('https://i.postimg.cc/G231CfXp/IMG-20260716-WA0000.jpg');
  const [photo3, setPhoto3] = useState<string | null>('https://i.postimg.cc/mDpKGgcM/IMG-20250425-WA0002.jpg');

  // File input refs
  const fileInputRef1 = useRef<HTMLInputElement>(null);
  const fileInputRef2 = useRef<HTMLInputElement>(null);
  const fileInputRef3 = useRef<HTMLInputElement>(null);

  // Candle status: 5 candles on the cake, all start lit (true)
  const [candles, setCandles] = useState<boolean[]>([true, true, true, true, true]);
  const [cakeBlown, setCakeBlown] = useState(false);
  const [showCelebrationMessage, setShowCelebrationMessage] = useState(false);

  // Trigger sound & music when component mounts
  useEffect(() => {
    // Start background chord progression loop
    startBackgroundMusic();
    setIsPlayingMusic(true);

    // Clean up on unmount
    return () => {
      stopBackgroundMusic();
    };
  }, []);

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    muteAudio(nextMuted);
    if (nextMuted) {
      setIsPlayingMusic(false);
    } else {
      startBackgroundMusic();
      setIsPlayingMusic(true);
    }
  };

  const handlePlayMelody = () => {
    if (muted) {
      // Unmute first
      setMuted(false);
      muteAudio(false);
    }
    startBackgroundMusic();
  };

  // Upload helpers
  const handlePhotoUpload = (
    e: ChangeEvent<HTMLInputElement>,
    setPhotoState: (val: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setPhotoState(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Blow single candle
  const blowCandle = (index: number) => {
    if (!candles[index]) return;
    const newCandles = [...candles];
    newCandles[index] = false;
    setCandles(newCandles);

    // If this was the last candle blown out, trigger cakeBlown
    if (newCandles.every((c) => !c)) {
      triggerCakeCelebration();
    } else {
      // Play a short wind puff or chimes
      playBlowCandleChime();
    }
  };

  // Blow all candles
  const blowAllCandles = () => {
    setCandles([false, false, false, false, false]);
    triggerCakeCelebration();
  };

  const triggerCakeCelebration = () => {
    setCakeBlown(true);
    setShowCelebrationMessage(true);
    playBlowCandleChime();
  };

  const resetCandles = () => {
    setCandles([true, true, true, true, true]);
    setCakeBlown(false);
    setShowCelebrationMessage(false);
  };

  // Handle restarting app
  const handleRestartFull = () => {
    stopBackgroundMusic();
    onRestart();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#ffe4e1] via-[#f0f4c3]/30 to-[#e0f7fa] py-12 px-4 md:px-8 relative overflow-hidden select-none">
      {/* Tiny floating magical sparkles in the background */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-[#ff80ab]/10 rounded-full blur-xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-32 h-32 bg-[#82b1ff]/10 rounded-full blur-xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-5 w-28 h-28 bg-[#b388ff]/10 rounded-full blur-xl pointer-events-none" />

      {/* Persistent floating controls */}
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        {/* Play Birthday Song Button */}
        <button
          onClick={handlePlayMelody}
          title="Putar Lagu Selamat Ulang Tahun"
          className="p-3 bg-white/70 backdrop-blur-md hover:bg-white text-[#ff80ab] rounded-full shadow-md border border-white/80 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
        >
          <Music className="w-5 h-5 animate-bounce" />
        </button>

        {/* Mute/Unmute Background Chimes */}
        <button
          onClick={handleToggleMute}
          title={muted ? 'Unmute' : 'Mute'}
          className="p-3 bg-white/70 backdrop-blur-md hover:bg-white text-[#5c6bc0] rounded-full shadow-md border border-white/80 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
        >
          {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>

        {/* Restart / Back to Gift Screen */}
        <button
          onClick={handleRestartFull}
          title="Ulangi Dari Awal"
          className="p-3 bg-white/70 backdrop-blur-md hover:bg-white text-gray-500 rounded-full shadow-md border border-white/80 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>

      {/* Main card viewport wrapper */}
      <div className="max-w-2xl mx-auto flex flex-col gap-12 z-10 relative">
        {/* Card Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center bg-white/45 backdrop-blur-md border border-white/80 rounded-3xl p-8 shadow-sm flex flex-col items-center"
        >
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#ff80ab] font-bold bg-white/80 px-4 py-1.5 rounded-full border border-pink-200 shadow-sm flex items-center gap-1.5 animate-pulse">
            <Sparkles className="w-3 h-3 fill-pink-300 stroke-pink-400" />
            My Special Gift For You
            <Sparkles className="w-3 h-3 fill-pink-300 stroke-pink-400" />
          </span>

          <h1 className="font-sans text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#ff80ab] via-[#7c4dff] to-[#82b1ff] tracking-tight filter drop-shadow-sm mt-4">
            Happy Birthday, Sidah!
          </h1>
          <p className="font-sans text-xs text-[#5c6bc0] uppercase tracking-widest font-semibold mt-1">
            Assidah 💜
          </p>

          <div className="w-16 h-1 bg-gradient-to-r from-pink-300 to-blue-300 rounded-full mt-4" />

          <p className="font-sans text-sm text-[#78909c] mt-4 leading-relaxed max-w-md">
            Scroll ke bawah perlahan-lahan ya, di bawah ada pesan-pesan spesial, galeri foto, sama kue ulang tahun interaktif khusus buat kamu! 🎂👇
          </p>
        </motion.div>

        {/* Scrollable Letter Cards Section */}
        <div className="flex flex-col gap-8">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="bg-white/80 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-sm border-l-4 border-[#ff80ab] hover:shadow-md transition-shadow relative overflow-hidden"
          >
            {/* Heart Background Graphic */}
            <div className="absolute right-4 bottom-4 text-[#ff80ab]/5 text-9xl pointer-events-none select-none">
              💖
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">🌸</span>
              <div>
                <h3 className="font-sans font-bold text-lg text-[#ec407a] mb-2">
                  Happy Birthday Bestie!
                </h3>
                <p className="font-sans text-gray-700 leading-relaxed text-sm whitespace-pre-wrap">
                  Maaf ga bisa kasih apa apa... Tapi aku bikinin aja ya ini... Semoga kamu suka ✨
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="bg-white/80 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-sm border-r-4 border-[#82b1ff] hover:shadow-md transition-shadow relative overflow-hidden"
          >
            <div className="absolute left-4 bottom-4 text-[#82b1ff]/5 text-9xl pointer-events-none select-none">
              🌟
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">✨</span>
              <div>
                <h3 className="font-sans font-bold text-lg text-[#0288d1] mb-2">
                  Doa Terbaik Dari Aku
                </h3>
                <p className="font-sans text-gray-700 leading-relaxed text-sm whitespace-pre-wrap">
                  Terus doa terbaik dari aku... Semoga kmau pajang umur sehat selalu dan selalu di berkahi, dan bahagia selalu ya.... Semoga apapun wishlist kamu terwujud semuanya tahun ini ya Love you so much, my forever bestie! ✨
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 3 - BTS & Movies */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="bg-[#faf5ff]/90 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-sm border-l-4 border-[#b388ff] hover:shadow-md transition-shadow relative overflow-hidden"
          >
            <div className="absolute right-4 bottom-4 text-[#b388ff]/8 text-9xl pointer-events-none select-none font-mono">
              💜
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">💜</span>
              <div>
                <h3 className="font-sans font-bold text-lg text-[#7c4dff] mb-2">
                  Kenangan Singkat yang Berharga
                </h3>
                <p className="font-sans text-gray-700 leading-relaxed text-sm whitespace-pre-wrap">
                  Aku ga akan lupa sama kamu.... Meskipun kita kenal sebentar wkwk... Awal nya gara gara kita suka nonton film yang sama dan karena bts 💜... Tapi kamu salah satu teman terbaik ku saat itu... Semoga nanti kita ketemu lagi ya.... Kangen pengen ketemu langsung 🥺
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 4 - Relationship Wishes */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="bg-white/80 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-sm border-r-4 border-[#ffb74d] hover:shadow-md transition-shadow relative overflow-hidden"
          >
            <div className="absolute left-4 bottom-4 text-[#ffb74d]/5 text-9xl pointer-events-none select-none">
              💍
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">💍</span>
              <div>
                <h3 className="font-sans font-bold text-lg text-[#f57c00] mb-2">
                  Semoga Dapet Jodoh Terbaik!
                </h3>
                <p className="font-sans text-gray-700 leading-relaxed text-sm whitespace-pre-wrap">
                  Oh ya.... Semoga kamu dapet jodoh yang maslahat dunia akhirat... Pokoknya yang ganteng, mapan , akhlaknya baik, yang royallll pokoknya yang bikin kamu bahagia dan mencintai kamu dengan tulusssss aminnnnnnnn 🤲😇
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3-Column Photo Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="bg-white/50 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-white/80 shadow-sm"
        >
          <div className="text-center mb-8">
            <span className="font-sans text-xs uppercase tracking-widest text-[#7c4dff] font-bold bg-[#f3e5f5] px-3 py-1 rounded-full border border-purple-200">
              Galeri Kenangan Kita 📸
            </span>
            <h2 className="font-sans text-2xl font-bold text-[#5c6bc0] mt-3">
              Memory Photo Board
            </h2>
            <p className="font-sans text-xs text-gray-500 mt-1">
              *Klik icon kamera di bawah foto untuk mengganti dengan fotomu sendiri!
            </p>
          </div>

          {/* 3 Columns of Polaroids */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Polaroid 1 */}
            <motion.div
              whileHover={{ rotate: -2, y: -5 }}
              className="bg-white p-4 pb-6 shadow-md rounded-lg border border-gray-100 flex flex-col items-center rotate-[-1.5deg] relative group"
            >
              <div className="w-full aspect-square bg-gray-50 overflow-hidden rounded relative">
                <img
                  src={photo1 || friendsImg}
                  alt="Kenangan 1"
                  className="w-full h-full object-cover select-none pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => fileInputRef1.current?.click()}
                  title="Ganti Foto"
                  className="absolute bottom-2 right-2 p-1.5 bg-white/80 hover:bg-white text-gray-700 rounded-full shadow-md backdrop-blur-sm cursor-pointer hover:scale-105 transition-all"
                >
                  <Camera className="w-4 h-4" />
                </button>
                <input
                  type="file"
                  ref={fileInputRef1}
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handlePhotoUpload(e, setPhoto1)}
                />
              </div>
              <span className="font-sans text-xs text-gray-600 mt-4 italic font-medium">
                Besties Forever 🌸
              </span>
            </motion.div>

            {/* Polaroid 2 */}
            <motion.div
              whileHover={{ rotate: 1, y: -5 }}
              className="bg-white p-4 pb-6 shadow-md rounded-lg border border-gray-100 flex flex-col items-center rotate-[1deg] relative group"
            >
              <div className="w-full aspect-square bg-gray-50 overflow-hidden rounded relative">
                <img
                  src={photo2 || btsImg}
                  alt="Kenangan 2"
                  className="w-full h-full object-cover select-none pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => fileInputRef2.current?.click()}
                  title="Ganti Foto"
                  className="absolute bottom-2 right-2 p-1.5 bg-white/80 hover:bg-white text-gray-700 rounded-full shadow-md backdrop-blur-sm cursor-pointer hover:scale-105 transition-all"
                >
                  <Camera className="w-4 h-4" />
                </button>
                <input
                  type="file"
                  ref={fileInputRef2}
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handlePhotoUpload(e, setPhoto2)}
                />
              </div>
              <span className="font-sans text-xs text-gray-600 mt-4 italic font-medium">
                Suka BTS 💜
              </span>
            </motion.div>

            {/* Polaroid 3 */}
            <motion.div
              whileHover={{ rotate: -1, y: -5 }}
              className="bg-white p-4 pb-6 shadow-md rounded-lg border border-gray-100 flex flex-col items-center rotate-[-1deg] relative group"
            >
              <div className="w-full aspect-square bg-gray-50 overflow-hidden rounded relative">
                <img
                  src={photo3 || wishImg}
                  alt="Kenangan 3"
                  className="w-full h-full object-cover select-none pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => fileInputRef3.current?.click()}
                  title="Ganti Foto"
                  className="absolute bottom-2 right-2 p-1.5 bg-white/80 hover:bg-white text-gray-700 rounded-full shadow-md backdrop-blur-sm cursor-pointer hover:scale-105 transition-all"
                >
                  <Camera className="w-4 h-4" />
                </button>
                <input
                  type="file"
                  ref={fileInputRef3}
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handlePhotoUpload(e, setPhoto3)}
                />
              </div>
              <span className="font-sans text-xs text-gray-600 mt-4 italic font-medium">
                Make A Wish ✨
              </span>
            </motion.div>
          </div>
        </motion.div>

        {/* Interactive Birthday Cake */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="bg-white/60 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-white/85 shadow-sm flex flex-col items-center"
        >
          <span className="font-sans text-xs uppercase tracking-widest text-[#e65100] font-bold bg-[#fff3e0] px-3 py-1 rounded-full border border-orange-200">
            Tiup Lilinnya Yuk! 🎂✨
          </span>

          <h2 className="font-sans text-2xl font-bold text-[#5c6bc0] mt-3">
            Interactive Birthday Cake
          </h2>
          <p className="font-sans text-xs text-gray-500 mt-1 text-center">
            {cakeBlown
              ? 'Yaaay! Lilin berhasil ditiup! 🥳🎉'
              : 'Klik pada api lilin atau pencet tombol di bawah untuk meniup lilin kue!'}
          </p>

          {/* Interactive Cake SVG drawing */}
          <div className="relative w-72 h-72 flex items-center justify-center mt-6">
            <svg viewBox="0 0 200 200" className="w-full h-full select-none">
              {/* Cake Stand / Plate */}
              <ellipse cx="100" cy="170" rx="75" ry="12" fill="#cfd8dc" stroke="#b0bec5" strokeWidth="2" />
              <rect x="90" y="170" width="20" height="15" fill="#b0bec5" />
              <ellipse cx="100" cy="182" rx="35" ry="8" fill="#90a4ae" />

              {/* Lower Cake Layer */}
              <rect x="40" y="115" width="120" height="50" fill="#e3f2fd" rx="4" />
              <ellipse cx="100" cy="115" rx="60" ry="10" fill="#bbdefb" />
              <ellipse cx="100" cy="165" rx="60" ry="10" fill="#e3f2fd" />

              {/* Lower Layer Frosting Drops */}
              <path d="M 40 115 Q 50 125 60 115 Q 70 125 80 115 Q 90 125 100 115 Q 110 125 120 115 Q 130 125 140 115 Q 150 125 160 115" fill="none" stroke="#ff80ab" strokeWidth="4" strokeLinecap="round" />

              {/* Upper Cake Layer */}
              <rect x="55" y="75" width="90" height="40" fill="#fce4ec" rx="4" />
              <ellipse cx="100" cy="75" rx="45" ry="8" fill="#f8bbd0" />
              <ellipse cx="100" cy="115" rx="45" ry="8" fill="#fce4ec" />

              {/* Upper Layer Frosting Drops */}
              <path d="M 55 75 Q 65 82 75 75 Q 85 82 95 75 Q 105 82 115 75 Q 125 82 135 75 Q 145 82 145 75" fill="none" stroke="#82b1ff" strokeWidth="3.5" strokeLinecap="round" />

              {/* Cream Topping blobs on upper cake */}
              <circle cx="65" cy="73" r="5" fill="#ffffff" />
              <circle cx="82" cy="75" r="5" fill="#ffffff" />
              <circle cx="100" cy="76" r="6" fill="#ffffff" />
              <circle cx="118" cy="75" r="5" fill="#ffffff" />
              <circle cx="135" cy="73" r="5" fill="#ffffff" />

              {/* 5 Candles */}
              {[
                { x: 70, y: 62 },
                { x: 85, y: 63 },
                { x: 100, y: 64 },
                { x: 115, y: 63 },
                { x: 130, y: 62 },
              ].map((candle, idx) => (
                <g key={idx} className="cursor-pointer" onClick={() => blowCandle(idx)}>
                  {/* Candle Stick */}
                  <rect
                    x={candle.x - 2}
                    y={candle.y - 18}
                    width="4"
                    height="18"
                    fill={idx % 2 === 0 ? '#ff80ab' : '#82b1ff'}
                    rx="1"
                  />
                  {/* Wick */}
                  <line x1={candle.x} y1={candle.y - 18} x2={candle.x} y2={candle.y - 21} stroke="#37474f" strokeWidth="1" />

                  {/* Flame (Only render if lit) */}
                  {candles[idx] && (
                    <motion.g
                      animate={{
                        scale: [1, 1.15, 0.9, 1.1, 1],
                        y: [0, -1, 0.5, -0.5, 0],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 0.8 + idx * 0.1,
                        ease: 'easeInOut',
                      }}
                    >
                      {/* Outer Flame (Orange) */}
                      <path
                        d={`M ${candle.x} ${candle.y - 30} Q ${candle.x - 4} ${candle.y - 24} ${candle.x} ${candle.y - 21} Q ${candle.x + 4} ${candle.y - 24} ${candle.x} ${candle.y - 30} Z`}
                        fill="#ff9100"
                        opacity="0.8"
                      />
                      {/* Inner Flame (Yellow/White) */}
                      <path
                        d={`M ${candle.x} ${candle.y - 28} Q ${candle.x - 2} ${candle.y - 24} ${candle.x} ${candle.y - 22} Q ${candle.x + 2} ${candle.y - 24} ${candle.x} ${candle.y - 28} Z`}
                        fill="#ffeb3b"
                      />
                    </motion.g>
                  )}
                </g>
              ))}
            </svg>

            {/* Glowing sparkle dots when blown */}
            {cakeBlown && (
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: [1, 1.2, 1], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-4xl absolute -top-4"
                >
                  ✨🎉🥳
                </motion.div>
              </div>
            )}
          </div>

          {/* Blow Candles Action Controls */}
          <div className="flex flex-wrap gap-3 mt-6 justify-center">
            {!cakeBlown ? (
              <button
                onClick={blowAllCandles}
                className="px-6 py-2.5 bg-gradient-to-r from-[#ff80ab] to-[#82b1ff] hover:from-[#ff6090] hover:to-[#70a0f0] text-white font-sans font-semibold text-sm rounded-full shadow-md flex items-center gap-2 cursor-pointer transition-all hover:scale-105"
              >
                <CakeIcon className="w-4 h-4" />
                <span>Tiup Semua Lilin 🕯️💨</span>
              </button>
            ) : (
              <div className="flex flex-col items-center gap-4">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-[#e8f5e9] text-[#2e7d32] border border-[#a5d6a7] font-sans font-bold text-xs px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm"
                >
                  <span>Sempurna! Lilin berhasil ditiup! 🎂🎉💜</span>
                </motion.div>
                <button
                  onClick={resetCandles}
                  className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-600 font-sans font-semibold text-xs rounded-full shadow-sm flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Nyalakan Lilin Lagi</span>
                </button>
              </div>
            )}
          </div>

          {/* Special Congratulations Board */}
          <AnimatePresence>
            {showCelebrationMessage && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                className="mt-6 p-4 bg-gradient-to-r from-pink-50 to-blue-50 border border-pink-100 rounded-2xl text-center shadow-sm w-full max-w-sm"
              >
                <h4 className="font-sans font-extrabold text-sm text-[#d81b60] tracking-wide uppercase">
                  Selamat Ulang Tahun, Sidah! 🎉
                </h4>
                <p className="font-sans text-xs text-gray-600 mt-2 leading-relaxed">
                  Semoga hari-harimu selalu seindah namamu, diberkahi kebahagiaan, kesehatan, dan dilancarkan semua wishlist-mu tahun ini! Amin! 💜✨
                </p>
                <button
                  onClick={() => setShowCelebrationMessage(false)}
                  className="text-[11px] font-sans text-blue-500 hover:underline mt-2 inline-block font-semibold cursor-pointer"
                >
                  Tutup Notif
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Closing Signature Footer */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-[#ffeef2] to-[#e8f5e9]/50 border border-pink-100 rounded-3xl p-8 shadow-sm flex flex-col items-center"
        >
          <div className="text-3xl animate-bounce mb-3">😭😝</div>
          <h2 className="font-sans text-xl font-black text-[#ec407a] tracking-tight">
            Only for you dede... Semoga sukak ya!
          </h2>
          <p className="font-sans text-xs text-gray-500 mt-2 max-w-xs leading-relaxed">
            Dibuat penuh dengan kasih sayang oleh sahabat terbaikmu. Stay happy, stay awesome, and let&apos;s meet up soon! 💜✨
          </p>

          <div className="flex gap-1 mt-6 text-pink-400">
            <Heart className="w-4 h-4 fill-pink-300 stroke-pink-400 animate-pulse" />
            <Heart className="w-4 h-4 fill-pink-300 stroke-pink-400 animate-pulse delay-75" />
            <Heart className="w-4 h-4 fill-pink-300 stroke-pink-400 animate-pulse delay-150" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
