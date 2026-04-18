"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { useInsomniacMode } from "@/hooks/useInsomniacMode";
import { Volume2, VolumeX } from "lucide-react";

interface Star {
  id: number;
  left: number;
  top: number;
  duration: number;
  delay: number;
}

function generateStars(count: number): Star[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 2,
  }));
}

export default function Hero() {
  const { isInsomniac } = useInsomniacMode();
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPrompt, setShowPrompt] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stars = useMemo(() => generateStars(50), []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      audioRef.current = new Audio("/ambient.mp3");
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
    }
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
    setShowPrompt(false);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className={`absolute inset-0 ${isInsomniac ? "animate-pulse" : ""}`}>
        <div className="absolute inset-0 bg-gradient-to-b from-void-black via-deep-grey/50 to-void-black" />
        
        <div className="absolute inset-0 opacity-20">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-blood-red/30 rounded-full blur-[150px]"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-crimson/20 rounded-full blur-[120px]"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="absolute inset-0">
          {stars.map((star) => (
            <motion.div
              key={star.id}
              className="absolute w-[2px] h-[2px] bg-stark-white/30"
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                y: [0, -100],
              }}
              transition={{
                duration: star.duration,
                repeat: Infinity,
                delay: star.delay,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="text-[12vw] md:text-[10vw] leading-none font-bold tracking-tighter glitch-text" data-text="BLURRY">
            BLURRY
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-xl md:text-2xl text-muted-zinc tracking-widest mt-4"
        >
          THE 2026 ERA
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-12"
        >
          {showPrompt && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-muted-zinc mb-4 font-mono"
            >
              [ click to enter ]
            </motion.p>
          )}

          <button
            onClick={toggleAudio}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-blood-red text-stark-white font-bold tracking-wider uppercase hover:bg-crimson transition-colors"
          >
            <span className={`w-3 h-3 rounded-full ${isPlaying ? "bg-stark-white animate-pulse" : "bg-stark-white/50"}`} />
            {isPlaying ? "Now Playing" : "Enter The Void"}
          </button>

          {isPlaying && (
            <button
              onClick={toggleMute}
              className="absolute ml-4 text-muted-zinc hover:text-blood-red transition-colors"
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
          )}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-xs text-muted-zinc font-mono tracking-widest"
        >
          SCROLL TO EXPLORE
        </motion.div>
      </motion.div>
    </section>
  );
}