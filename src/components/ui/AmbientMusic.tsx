"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music, Music2 } from "lucide-react";
import { useWeddingData } from "@/lib/wedding-context";

export default function AmbientMusic() {
  const data = useWeddingData();
  const settings = data.settings;
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  if (!settings.enableMusic && !settings.musicUrl) return null;

  return (
    <div className="fixed bottom-8 right-8 z-40">
      <audio
        ref={audioRef}
        src={settings.musicUrl || ""}
        loop
        preload="none"
      />
      <motion.button
        onClick={toggleMusic}
        aria-label={isPlaying ? "Mute background music" : "Play background music"}
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 2 }}
        whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 255, 255, 0.6)" }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-white/40 backdrop-blur-xl border border-luxury-gold/20 flex items-center justify-center text-luxury-gold shadow-2xl shadow-luxury-gold/5 hover:bg-white/60 transition-colors duration-500"
      >
        <AnimatePresence mode="wait">
          {isPlaying ? (
            <motion.div
              key="playing"
              initial={{ rotate: 0, opacity: 0 }}
              animate={{ rotate: 360, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ rotate: { repeat: Infinity, duration: 10, ease: "linear" }, opacity: { duration: 0.4 } }}
            >
              <Music size={22} />
            </motion.div>
          ) : (
            <motion.div
              key="paused"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Music2 size={22} className="opacity-40" />
            </motion.div>
          )}
        </AnimatePresence>

        {isPlaying && (
          <div className="absolute -top-1 -right-1 flex gap-[3px]">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                animate={{
                  height: [6, 14, 6],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 0.6 + i * 0.15,
                  ease: "easeInOut",
                }}
                className="w-[2.5px] bg-luxury-gold rounded-full"
              />
            ))}
          </div>
        )}
      </motion.button>
    </div>
  );
}
